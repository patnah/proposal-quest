import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../../store/gameStore'
import { playTransitionSfx } from '../../lib/audioManager'

type Phase = 'doors' | 'countdown' | 'go'

export default function IntroCutscene() {
  const navigate = useNavigate()
  const beginQuest = useGameStore((s) => s.beginQuest)
  const [phase, setPhase] = useState<Phase>('doors')
  const [count, setCount] = useState(3)

  useEffect(() => {
    playTransitionSfx()
    const t1 = setTimeout(() => setPhase('countdown'), 1200)
    return () => clearTimeout(t1)
  }, [])

  useEffect(() => {
    if (phase !== 'countdown') return
    if (count === 0) {
      setPhase('go')
      return
    }
    const t = setTimeout(() => setCount((c) => c - 1), 700)
    return () => clearTimeout(t)
  }, [phase, count])

  useEffect(() => {
    if (phase !== 'go') return
    beginQuest()
    const t = setTimeout(() => navigate('/stage/1'), 1000)
    return () => clearTimeout(t)
  }, [phase, beginQuest, navigate])

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-quest-gradient">
      <AnimatePresence mode="wait">
        {phase === 'doors' && (
          <motion.div key="doors" className="absolute inset-0 flex">
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: '-100%' }}
              transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.2 }}
              className="h-full w-1/2 border-r-4 border-ember-gold/40 bg-gradient-to-br from-void-purple to-void-deep"
            />
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.2 }}
              className="h-full w-1/2 border-l-4 border-ember-gold/40 bg-gradient-to-bl from-void-purple to-void-deep"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center font-display text-2xl text-ember-gold"
            >
              The Doors of Dragonstone Open...
            </motion.p>
          </motion.div>
        )}

        {phase === 'countdown' && (
          <motion.div
            key={`count-${count}`}
            initial={{ opacity: 0, scale: 1.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.5 }}
            className="font-display text-9xl font-bold text-ember-gold drop-shadow-[0_0_40px_rgba(212,162,76,0.6)]"
          >
            {count}
          </motion.div>
        )}

        {phase === 'go' && (
          <motion.div
            key="go"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="px-6 text-center font-display text-4xl font-bold text-ember-gold drop-shadow-[0_0_40px_rgba(212,162,76,0.7)] sm:text-6xl"
          >
            THE QUEST BEGINS NOW!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
