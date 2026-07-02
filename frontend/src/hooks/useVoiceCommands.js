import { useState, useRef, useCallback, useEffect } from 'react'
import { dummyMenuData } from '../assets/OmDD'
import { cardData, additionalData } from '../assets/dummydata'
import {
  loadWhisperModel,
  isModelReady,
  transcribeAudio,
  requestMicAccess,
  startSilenceDetection,
} from './whisperTranscriber'

const numberWords = {
  'um': 1, 'uma': 1,
  'dois': 2, 'duas': 2,
  'três': 3, 'tres': 3,
  'quatro': 4,
  'cinco': 5,
  'seis': 6,
  'sete': 7,
  'oito': 8,
  'nove': 9,
  'dez': 10,
}

const pageRoutes = {
  'início': '/', 'inicio': '/',
  'menu': '/menu', 'cardápio': '/menu', 'cardapio': '/menu',
  'carrinho': '/cart',
  'sobre': '/about', 'sobre nós': '/about', 'sobre nos': '/about',
  'contato': '/contact',
  'reservar': '/reserve', 'reserva': '/reserve',
}

function buildItemIndex() {
  const map = {}
  const all = [
    ...cardData,
    ...additionalData,
    ...Object.values(dummyMenuData).flat(),
  ]
  for (const item of all) {
    const title = item.title || item.name || ''
    const key = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    if (key) map[key] = { ...item, title }
  }
  return map
}

function normalize(str) {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
}

function findItem(fragment, itemIndex) {
  const search = normalize(fragment)
  const keys = Object.keys(itemIndex)
  const matches = keys
    .filter((k) => k.includes(search) || search.includes(k))
    .sort((a, b) => a.length - b.length)
  return matches.length > 0 ? itemIndex[matches[0]] : null
}

function parseQuantity(words) {
  for (const w of words) {
    const n = Number(w)
    if (!Number.isNaN(n) && n > 0 && n <= 20) return Math.round(n)
    if (numberWords[w] !== undefined) return numberWords[w]
  }
  return 1
}

function speak(text) {
  if (!window.speechSynthesis || !text) return
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'pt-BR'
    u.rate = 1.1
    window.speechSynthesis.speak(u)
  } catch {
    // fallback silencioso se a síntese de voz falhar
  }
}

const itemIndex = buildItemIndex()

export default function useVoiceCommands({ addToCart, updateQuantity, removeItem, clearCart, cartItems, navigate }) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [feedback, setFeedback] = useState('')
  const [isModelLoading, setIsModelLoading] = useState(false)
  const [modelProgress, setModelProgress] = useState(0)
  const recognitionRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const stopListeningRef = useRef(false)

  const hasNative = !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  const hasWhisper = !!(navigator.mediaDevices?.getUserMedia && window.AudioContext && window.WebAssembly)
  const supported = hasNative || hasWhisper

  const stopListening = useCallback(() => {
    stopListeningRef.current = true
    if (hasNative) {
      try { recognitionRef.current?.stop() } catch {}
    } else {
      const recorder = mediaRecorderRef.current
      if (recorder && recorder.state === 'recording') {
        recorder.stop()
      }
    }
    setIsListening(false)
    setFeedback('')
  }, [hasNative])

  const processCommand = useCallback((text) => {
    const raw = text.trim()
    if (!raw) return
    setTranscript(raw)
    const lowered = raw.toLowerCase()

    if (/quantos\s*itens|mostrar\s*carrinho/.test(lowered)) {
      const count = cartItems.reduce((s, i) => s + i.quantity, 0)
      const msg = count === 0 ? 'Carrinho vazio' : `${count} ${count === 1 ? 'item' : 'itens'} no carrinho`
      speak(msg)
      setFeedback(msg)
      return
    }

    if (/^(ir|vou|navegar|abrir|mostrar)\s/.test(lowered) || (/^(vou\s+)?(para|ao|na)\s+/.test(lowered))) {
      for (const [name, path] of Object.entries(pageRoutes)) {
        if (lowered.includes(name)) {
          navigate(path)
          speak(`Abrindo ${name}`)
          setFeedback(`Abrindo ${name}`)
          return
        }
      }
    }

    if (/limpar\s*carrinho/.test(lowered)) {
      clearCart()
      speak('Carrinho limpo')
      setFeedback('Carrinho limpo!')
      return
    }

    const addMatch = lowered.match(/(?:adicionar|colocar|quero|pedir|adicione)\s+(.+?)(?:\s+ao?\s+carrinho)?$/)
    const removeMatch = lowered.match(/(?:remover|tirar|delete|remova|retirar)\s+(.+?)(?:\s+do?\s+carrinho)?$/)
    const increaseMatch = lowered.match(/(?:aumentar|mais)\s+(.+)/)
    const decreaseMatch = lowered.match(/(?:diminuir|menos|reduzir)\s+(.+)/)

    if (removeMatch) {
      const item = findItem(removeMatch[1], itemIndex)
      if (item) {
        const cartItem = cartItems.find((c) => c.id === item.id)
        if (cartItem) {
          removeItem(item.id)
          speak(`${item.title} removido`)
          setFeedback(`${item.title} removido!`)
        } else {
          speak(`${item.title} não está no carrinho`)
          setFeedback(`${item.title} não está no carrinho`)
        }
      } else {
        speak('Item não encontrado')
        setFeedback('Item não encontrado')
      }
      return
    }

    if (increaseMatch) {
      const item = findItem(increaseMatch[1], itemIndex)
      if (item && cartItems.find((c) => c.id === item.id)) {
        updateQuantity(item.id, 1)
        speak(`${item.title} aumentado`)
        setFeedback(`${item.title} +1`)
      } else if (item) {
        addToCart(item)
        speak(`${item.title} adicionado`)
        setFeedback(`${item.title} adicionado!`)
      } else {
        speak('Item não encontrado no cardápio')
        setFeedback('Item não encontrado')
      }
      return
    }

    if (decreaseMatch) {
      const item = findItem(decreaseMatch[1], itemIndex)
      if (item && cartItems.find((c) => c.id === item.id)) {
        updateQuantity(item.id, -1)
        speak(`${item.title} diminuído`)
        setFeedback(`${item.title} -1`)
      } else if (item) {
        speak(`${item.title} não está no carrinho`)
        setFeedback(`${item.title} não está no carrinho`)
      } else {
        speak('Item não encontrado')
        setFeedback('Item não encontrado')
      }
      return
    }

    if (addMatch) {
      const fragment = addMatch[1]
      const fragmentWords = fragment.split(/\s+/)
      const qty = parseQuantity(fragmentWords)
      const nameWords = fragmentWords.filter((w) => !numberWords[w] && !/^\d+$/.test(w)).join(' ')
      const item = findItem(nameWords, itemIndex)
      if (item) {
        for (let i = 0; i < qty; i++) addToCart(item)
        const msg = `${item.title}${qty > 1 ? ` (${qty}x)` : ''} adicionado${qty > 1 ? 's' : ''}`
        speak(msg)
        setFeedback(msg)
      } else {
        speak('Item não encontrado no cardápio')
        setFeedback('Item não encontrado')
      }
      return
    }

    speak('Comando não reconhecido')
    setFeedback('Comando não reconhecido')
  }, [addToCart, updateQuantity, removeItem, clearCart, cartItems, navigate])

  const startNativeListening = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      setFeedback('API de voz não disponível')
      return
    }

    let rec
    try {
      rec = new SR()
    } catch {
      setFeedback('Erro ao iniciar reconhecimento de voz')
      return
    }

    rec.lang = 'pt-BR'
    rec.continuous = false
    rec.interimResults = true

    rec.onresult = (e) => {
      const t = e.results[e.results.length - 1][0].transcript
      setTranscript(t)
      if (e.results[e.results.length - 1].isFinal) {
        processCommand(t)
      }
    }

    rec.onerror = (e) => {
      if (stopListeningRef.current) return
      if (e.error === 'no-speech') {
        setFeedback('Nenhum áudio detectado')
      } else if (e.error === 'aborted') {
        return
      } else if (e.error === 'not-allowed') {
        setFeedback('Permissão do microfone negada')
      } else if (e.error === 'language-not-supported') {
        setFeedback('Idioma não suportado')
      } else {
        setFeedback('Erro no reconhecimento de voz')
      }
      setIsListening(false)
    }

    rec.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current = rec

    try {
      rec.start()
      setIsListening(true)
      setFeedback('Ouvindo...')
    } catch {
      setFeedback('Erro ao acessar microfone')
      setIsListening(false)
    }
  }, [processCommand])

  const startFirefoxListening = useCallback(async () => {
    try {
      if (!isModelReady()) {
        setIsModelLoading(true)
        setModelProgress(0)
        setFeedback('Carregando modelo de voz...')
        await loadWhisperModel((progress) => {
          setModelProgress(progress)
          setFeedback(`Carregando modelo... ${progress}%`)
        })
        setIsModelLoading(false)
      }

      const stream = await requestMicAccess()
      const chunks = []

      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : ''

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream)

      let silenceDetector = null
      let timeoutId = null

      const cleanup = () => {
        stopListeningRef.current = true
        silenceDetector?.stop()
        clearTimeout(timeoutId)
        stream.getTracks().forEach(t => t.stop())
      }

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data)
      }

      recorder.onstop = async () => {
        if (stopListeningRef.current) return
        stopListeningRef.current = true
        cleanup()

        if (chunks.length === 0) {
          setFeedback('Nenhum áudio captado')
          setIsListening(false)
          return
        }

        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })
        setFeedback('Processando áudio...')

        try {
          const text = await transcribeAudio(blob)
          if (text.trim()) processCommand(text)
        } catch {
          setFeedback('Erro ao processar áudio')
        }

        setIsListening(false)
      }

      recorder.onerror = () => {
        if (stopListeningRef.current) return
        stopListeningRef.current = true
        cleanup()
        setFeedback('Erro na gravação')
        setIsListening(false)
      }

      mediaRecorderRef.current = recorder
      recorder.start()
      setIsListening(true)
      setFeedback('Ouvindo...')

      silenceDetector = startSilenceDetection(stream, () => {
        if (recorder.state === 'recording') recorder.stop()
      })

      timeoutId = setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop()
      }, 10000)
    } catch (err) {
      if (err.name === 'NotAllowedError') {
        setFeedback('Permissão do microfone negada')
      } else if (err.name === 'AbortError') {
        setFeedback('Carregamento cancelado')
      } else {
        setFeedback('Erro ao iniciar gravação')
      }
      setIsListening(false)
      setIsModelLoading(false)
    }
  }, [processCommand])

  const startListening = useCallback(() => {
    if (isListening) return
    if (!supported) {
      setFeedback('Navegador não suporta reconhecimento de voz')
      return
    }

    stopListeningRef.current = false

    if (hasNative) {
      startNativeListening()
    } else {
      startFirefoxListening()
    }
  }, [isListening, supported, hasNative, startNativeListening, startFirefoxListening])

  useEffect(() => {
    return () => {
      stopListeningRef.current = true
      if (hasNative) {
        try { recognitionRef.current?.stop() } catch {}
      } else {
        const recorder = mediaRecorderRef.current
        if (recorder && recorder.state === 'recording') {
          recorder.stop()
        }
      }
    }
  }, [hasNative])

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }, [isListening, startListening, stopListening])

  return { isListening, transcript, feedback, toggleListening, supported, speak, isModelLoading, modelProgress }
}
