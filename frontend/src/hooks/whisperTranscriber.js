let transcriber = null
let audioContext = null

export async function loadWhisperModel(onProgress) {
  const { pipeline } = await import('@xenova/transformers')

  transcriber = await pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny', {
    progress_callback: (p) => {
      if (p.status === 'progress' && onProgress && p.progress != null) {
        const val = p.progress <= 1 ? Math.round(p.progress * 100) : Math.round(p.progress)
        onProgress(Math.min(100, val))
      }
    },
  })
}

export function isModelReady() {
  return transcriber !== null
}

export async function transcribeAudio(blob) {
  if (!transcriber) throw new Error('Modelo não carregado')

  if (!audioContext) {
    audioContext = new AudioContext()
  }

  const arrayBuffer = await blob.arrayBuffer()
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer)
  if (!audioBuffer || audioBuffer.length === 0) return ''
  if (audioBuffer.numberOfChannels === 0) return ''

  const audioData = audioBuffer.getChannelData(0)

  const result = await transcriber(audioData, {
    language: 'pt',
    task: 'transcribe',
  })

  return (result && result.text) || ''
}

export async function requestMicAccess() {
  return navigator.mediaDevices.getUserMedia({ audio: true })
}

export function startSilenceDetection(stream, onSilence, { threshold = 10, silenceMs = 1500, interval = 200 } = {}) {
  const ctx = new AudioContext()
  const source = ctx.createMediaStreamSource(stream)
  const analyser = ctx.createAnalyser()
  analyser.fftSize = 256
  source.connect(analyser)

  const bufferLength = analyser.frequencyBinCount
  const dataArray = new Uint8Array(bufferLength)
  let silentMsAccum = 0

  const id = setInterval(() => {
    analyser.getByteTimeDomainData(dataArray)
    const max = Math.max(...dataArray)
    const isSilent = Math.abs(max - 128) < threshold

    if (isSilent) {
      silentMsAccum += interval
      if (silentMsAccum >= silenceMs) {
        clearInterval(id)
        ctx.close()
        onSilence()
      }
    } else {
      silentMsAccum = 0
    }
  }, interval)

  return {
    stop: () => {
      clearInterval(id)
      ctx.close()
    },
  }
}
