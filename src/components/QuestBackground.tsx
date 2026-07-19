import { motion } from 'framer-motion'

/** Lightweight animated parallax backdrop: mountains, clouds, drifting embers. Pure CSS/SVG, no image assets. */
export default function QuestBackground() {
  const embers = Array.from({ length: 18 })

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-quest-gradient">
      {/* distant mountains */}
      <svg className="absolute bottom-0 left-0 w-full opacity-40" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
          fill="#1A1025"
          d="M0,224 L120,192 L260,240 L400,160 L540,220 L680,140 L820,210 L960,150 L1100,230 L1260,170 L1440,220 L1440,320 L0,320 Z"
        />
      </svg>
      <svg className="absolute bottom-0 left-0 w-full opacity-60" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
          fill="#0F2E1F"
          d="M0,280 L140,240 L300,290 L460,220 L620,270 L780,210 L940,260 L1100,200 L1260,260 L1440,230 L1440,320 L0,320 Z"
        />
      </svg>

      {/* drifting clouds */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute h-16 w-40 rounded-full bg-white/5 blur-2xl"
          style={{ top: `${10 + i * 15}%` }}
          initial={{ x: '-20vw' }}
          animate={{ x: '120vw' }}
          transition={{ duration: 60 + i * 20, repeat: Infinity, ease: 'linear', delay: i * 8 }}
        />
      ))}

      {/* embers */}
      {embers.map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-ember-gold/70 shadow-ember"
          style={{ left: `${(i * 97) % 100}%`, bottom: '-5%' }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-110vh', opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 10 + (i % 6),
            repeat: Infinity,
            delay: (i % 10) * 1.3,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
