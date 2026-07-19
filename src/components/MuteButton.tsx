import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAudioStore } from '../store/audioStore'
import { applyMuted } from '../lib/audioManager'

export default function MuteButton() {
  const muted = useAudioStore((s) => s.muted)
  const toggleMuted = useAudioStore((s) => s.toggleMuted)

  useEffect(() => {
    applyMuted(muted)
  }, [muted])

  return (
    <motion.button
      type="button"
      onClick={toggleMuted}
      aria-label={muted ? 'Unmute sound' : 'Mute sound'}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full
        border border-ember-gold/40 bg-void-deep/80 text-ember-gold shadow-ember backdrop-blur-sm
        hover:bg-void-purple/80"
    >
      {muted ? (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={2}>
          <path d="M11 5 6 9H3v6h3l5 4V5Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m17 9 5 6M22 9l-5 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={2}>
          <path d="M11 5 6 9H3v6h3l5 4V5Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </motion.button>
  )
}
