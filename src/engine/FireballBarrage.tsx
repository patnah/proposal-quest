import { motion } from 'framer-motion'

interface Fireball {
  id: number
  top: string
  fromX: string
  toX: string
  size: number
  duration: number
  delay: number
  reverse: boolean
}

function buildFireballs(count: number): Fireball[] {
  return Array.from({ length: count }).map((_, i) => {
    const reverse = i % 2 === 0
    return {
      id: i,
      top: `${6 + ((i * 37) % 88)}%`,
      fromX: reverse ? '110vw' : '-15vw',
      toX: reverse ? '-15vw' : '110vw',
      size: 14 + ((i * 13) % 22),
      duration: 1.1 + ((i * 7) % 10) / 10,
      delay: ((i * 17) % 12) / 10,
      reverse,
    }
  })
}

const FIREBALLS = buildFireballs(16)

/** Fireballs flying across the screen — plays during a stage-complete cutscene. */
export default function FireballBarrage() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FIREBALLS.map((fb) => (
        <motion.div
          key={fb.id}
          className="absolute"
          style={{ top: fb.top, left: 0 }}
          initial={{ x: fb.fromX, opacity: 0 }}
          animate={{ x: [fb.fromX, fb.toX], opacity: [0, 1, 1, 0] }}
          transition={{ duration: fb.duration, delay: fb.delay, ease: 'easeIn' }}
        >
          <div
            style={{
              width: fb.size,
              height: fb.size,
              borderRadius: '9999px',
              background: 'radial-gradient(circle at 35% 35%, #FFE8B0 0%, #D4A24C 35%, #8B2E2E 75%, transparent 100%)',
              boxShadow: `0 0 ${fb.size}px ${fb.size * 0.6}px rgba(212,162,76,0.55), 0 0 ${fb.size * 2}px rgba(139,46,46,0.35)`,
              transform: fb.reverse ? 'scaleX(-1)' : undefined,
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}
