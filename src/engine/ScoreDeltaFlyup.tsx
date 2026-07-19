import { motion, AnimatePresence } from 'framer-motion'

export default function ScoreDeltaFlyup({ delta, flyKey }: { delta: number | null; flyKey: string | number }) {
  return (
    <div className="pointer-events-none absolute right-4 top-4 z-10">
      <AnimatePresence>
        {delta !== null && (
          <motion.span
            key={flyKey}
            initial={{ opacity: 1, y: 0, scale: 0.8 }}
            animate={{ opacity: 0, y: -40, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`font-display text-2xl font-bold ${delta >= 0 ? 'text-ember-gold' : 'text-ember-red'}`}
          >
            {delta >= 0 ? `+${delta}` : delta}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
