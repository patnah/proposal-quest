import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import QuestBackground from '../../components/QuestBackground'
import RiderAvatar from '../../components/RiderAvatar'
import { useGameStore } from '../../store/gameStore'
import type { Avatar } from '../../types/game'

const AVATAR_LABEL: Record<Avatar, string> = {
  female: 'Lady',
  male: 'Lad',
}

export default function AvatarSelect() {
  const navigate = useNavigate()
  const setAvatar = useGameStore((s) => s.setAvatar)

  const choose = (avatar: Avatar) => {
    setAvatar(avatar)
    navigate('/onboarding/intro')
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <QuestBackground />

      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
        <h2 className="font-display text-3xl font-bold text-ember-gold">Choose Your Rider</h2>
        <p className="mt-2 font-read text-white/70">Who will carry you into the sky?</p>
      </motion.div>

      <div className="flex flex-col items-center gap-8 sm:flex-row sm:gap-16">
        {(['female', 'male'] as Avatar[]).map((avatar, i) => (
          <motion.button
            key={avatar}
            type="button"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => choose(avatar)}
            className="quest-panel flex flex-col items-center gap-3 p-6"
          >
            <RiderAvatar avatar={avatar} size={180} />
            <p className="font-display text-lg font-bold text-ember-gold">{AVATAR_LABEL[avatar]} Rider</p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
