import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import QuestBackground from '../../components/QuestBackground'
import { startAmbientAudio } from '../../lib/audioManager'

export default function Landing() {
  const navigate = useNavigate()

  const handleBegin = () => {
    startAmbientAudio()
    navigate('/onboarding/name')
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <QuestBackground />

      <motion.h1
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-3xl font-display text-4xl font-bold tracking-wide text-ember-gold drop-shadow-[0_0_25px_rgba(212,162,76,0.35)] sm:text-6xl"
      >
        The Quest of Proposal Presentation
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        className="mt-5 font-rune text-xl text-white/85 sm:text-2xl"
      >
        Find, Hatch, Tame, and Ride Your Dragon!
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        onClick={handleBegin}
        className="quest-btn mt-12 text-base"
      >
        Begin Your Quest
      </motion.button>

      <a
        href="/dragonpit"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-white/30 hover:text-white/60"
      >
        Teacher access · Dragonpit
      </a>
    </div>
  )
}
