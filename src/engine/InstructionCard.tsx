import { motion } from 'framer-motion'
import type { StageConfig } from '../types/question'
import { maxPrimaryScore, passThreshold } from '../data/questions'

export default function InstructionCard({ stage, onEnter }: { stage: StageConfig; onEnter: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="quest-panel w-full max-w-xl p-8 text-center"
    >
      <p className="font-rune text-sm uppercase tracking-widest text-white/50">Stage {stage.id} of 5</p>
      <h2 className="mt-2 font-display text-3xl font-bold text-ember-gold">{stage.title}</h2>
      <p className="mt-1 font-read text-sm text-white/60">{stage.subtitle}</p>

      <p className="mt-6 font-read text-base leading-relaxed text-white/85">{stage.instructionFlavor}</p>

      <p className="mt-6 text-xs text-white/50">
        Score at least <span className="font-bold text-ember-gold">{passThreshold(stage)}</span> of{' '}
        {maxPrimaryScore(stage)} points to advance. Falling short unlocks a second chance.
      </p>

      <button onClick={onEnter} className="quest-btn mt-8">
        Enter the Trial
      </button>
    </motion.div>
  )
}
