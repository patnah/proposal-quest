import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import QuestBackground from '../../components/QuestBackground'
import HouseSeal from '../../components/HouseSeal'
import { HOUSES, type HouseId } from '../../data/houses'
import { useGameStore } from '../../store/gameStore'

export default function HouseSelect() {
  const navigate = useNavigate()
  const riderName = useGameStore((s) => s.riderName)
  const setHouse = useGameStore((s) => s.setHouse)
  const [pending, setPending] = useState<HouseId | null>(null)

  const pendingHouse = HOUSES.find((h) => h.id === pending)

  const confirm = () => {
    if (!pending) return
    setHouse(pending)
    navigate('/onboarding/avatar')
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <QuestBackground />

      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <h2 className="font-display text-3xl font-bold text-ember-gold">Choose Your House, {riderName}</h2>
        <p className="mt-2 font-read text-white/70">Your house seal will mark you for the rest of the quest.</p>
      </motion.div>

      <div className="grid w-full max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HOUSES.map((house, i) => (
          <motion.button
            key={house.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setPending(house.id)}
            className="quest-panel flex flex-col items-center gap-4 p-6 text-center transition-shadow hover:shadow-ember"
            style={{ borderColor: `${house.color}66` }}
          >
            <HouseSeal house={house.id} size={72} />
            <div>
              <p className="font-display text-lg font-bold" style={{ color: house.color }}>
                {house.name}
              </p>
              <p className="mt-1 font-read text-xs text-white/60">{house.tagline}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {pendingHouse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="quest-panel w-full max-w-sm p-8 text-center"
            >
              <HouseSeal house={pendingHouse.id} size={80} className="mx-auto" />
              <h3 className="mt-4 font-display text-xl font-bold" style={{ color: pendingHouse.color }}>
                {pendingHouse.name}
              </h3>
              <p className="mt-2 font-read text-sm text-white/70">
                {riderName}, do you swear yourself to {pendingHouse.name}?
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => setPending(null)} className="quest-btn-ghost flex-1">
                  Choose Again
                </button>
                <button onClick={confirm} className="quest-btn flex-1">
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
