import React from 'react'
import { HiMicrophone } from 'react-icons/hi'
import { FiVolume2, FiLoader } from 'react-icons/fi'

const VoiceControl = ({ isListening, feedback, transcript, toggleListening, supported, isModelLoading, modelProgress }) => {
  if (!supported && !isModelLoading) return null

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-2">
      <div
        aria-live="polite"
        aria-atomic="true"
        className={`
          max-w-[260px] px-4 py-2 rounded-lg text-sm shadow-lg transition-all duration-300
          ${feedback
            ? (feedback.includes('não') || feedback.includes('Erro') || feedback.includes('negada')
              ? 'bg-rose-900/80 text-rose-100 border border-rose-700/50'
              : feedback === 'Ouvindo...' || feedback.includes('Carregando')
                ? 'bg-amber-900/80 text-amber-100 border border-amber-600/50'
                : 'bg-emerald-900/80 text-emerald-100 border border-emerald-700/50')
            : 'opacity-0 pointer-events-none'
          }
        `}
      >
        {feedback === 'Ouvindo...' && transcript && (
          <p className="text-xs text-amber-300/70 italic mb-1">"{transcript}"</p>
        )}
        <p className="font-medium">{feedback}</p>
        {feedback.includes('Carregando') && modelProgress !== undefined && (
          <div className="mt-1 w-full bg-amber-800/50 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${modelProgress}%` }}
            />
          </div>
        )}
      </div>

      <button
        onClick={toggleListening}
        disabled={isModelLoading}
        aria-label={isListening ? 'Parar reconhecimento de voz' : 'Ativar reconhecimento de voz'}
        aria-pressed={isListening}
        className={`
          relative w-14 h-14 rounded-full flex items-center justify-center
          shadow-xl transition-all duration-300 border-2
          ${isModelLoading ? 'opacity-60 cursor-wait' : 'cursor-pointer'}
          ${isListening
            ? 'bg-amber-600 border-amber-400 shadow-amber-500/40 scale-110'
            : 'bg-[#2D1822] border-amber-700/50 hover:border-amber-500 hover:bg-[#3A1E2C]'
          }
        `}
      >
        {isListening && (
          <span className="absolute inset-0 rounded-full border-2 border-amber-400 animate-ping opacity-40" />
        )}
        {isModelLoading ? (
          <FiLoader className="text-amber-400 text-xl animate-spin" />
        ) : isListening ? (
          <>
            <span className="absolute inset-0 rounded-full bg-amber-500/20 animate-pulse" />
            <FiVolume2 className="relative text-white text-xl" />
          </>
        ) : (
          <HiMicrophone className="text-amber-400 text-xl" />
        )}
      </button>

      {isListening && (
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default VoiceControl
