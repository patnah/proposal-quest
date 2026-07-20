import { motion } from 'framer-motion'
import DragonGlyph from './DragonGlyph'
import RiderAvatar from './RiderAvatar'
import type { Avatar } from '../types/game'

/** A dragon with its rider flying across the full width of the screen — plays once on the finale screen. */
export default function DragonFlyover({ avatar }: { avatar: Avatar }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      <motion.div
        className="absolute"
        style={{ top: '18%' }}
        initial={{ x: '-35vw', y: 40, opacity: 0, rotate: -4 }}
        animate={{
          x: ['-35vw', '20vw', '70vw', '130vw'],
          y: [40, -20, -10, 10],
          opacity: [0, 1, 1, 0],
          rotate: [-4, 4, 0, -4],
        }}
        transition={{ duration: 3.2, ease: 'easeInOut', times: [0, 0.35, 0.7, 1] }}
      >
        <div className="relative">
          <DragonGlyph size={220} />
          <div className="absolute left-1/2 top-[38%] -translate-x-1/2 scale-90">
            <RiderAvatar avatar={avatar} size={130} />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
