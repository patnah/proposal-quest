import { useEffect } from 'react'
import { motion } from 'framer-motion'
import DragonGlyph from '../components/DragonGlyph'
import FireballBarrage from './FireballBarrage'
import type { StageConfig } from '../types/question'

interface Props {
  stage: StageConfig
  neededReview: boolean
  onDone: () => void
}

const AUTO_ADVANCE_MS = 2400

export default function StageCompleteCutscene({ stage, neededReview, onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, AUTO_ADVANCE_MS)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <FireballBarrage />
      <div className="relative flex h-40 w-40 items-center justify-center">
        {stage.visualMetaphor === 'cave' && (
          <>
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1.4 }}
              className="absolute inset-0 rounded-full bg-black"
            />
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="h-16 w-12 rounded-full bg-gradient-to-b from-ember-gold to-[#8B2E2E] shadow-ember"
            />
          </>
        )}

        {stage.visualMetaphor === 'pedestal' && (
          <>
            <motion.div
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute h-16 w-12 origin-bottom rounded-full bg-gradient-to-b from-ember-gold to-[#8B2E2E]"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8, type: 'spring' }}
            >
              <DragonGlyph size={90} />
            </motion.div>
          </>
        )}

        {stage.visualMetaphor === 'feeding' && (
          <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1.3 }} transition={{ duration: 1.6, ease: 'easeOut' }}>
            <DragonGlyph size={90} />
          </motion.div>
        )}

        {stage.visualMetaphor === 'bond' && (
          <>
            <DragonGlyph size={80} />
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0.6, 1], scale: 1 }}
              transition={{ duration: 1.6 }}
              className="absolute inset-0 rounded-full border-4 border-ember-gold/60 shadow-ember"
            />
          </>
        )}

        {stage.visualMetaphor === 'liftoff' && (
          <motion.div initial={{ y: 0, rotate: 0 }} animate={{ y: -20, rotate: -6 }} transition={{ duration: 1.6, ease: 'easeOut' }}>
            <DragonGlyph size={100} />
          </motion.div>
        )}
      </div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 font-display text-2xl font-bold text-ember-gold"
      >
        {stage.title} — Complete!
      </motion.h3>

      {neededReview && (
        <p className="mt-2 max-w-sm font-read text-xs text-white/60">
          You pressed on through extra trials to get here — this stage is flagged for a quick review.
        </p>
      )}
    </div>
  )
}
