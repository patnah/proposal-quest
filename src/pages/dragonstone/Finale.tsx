import { useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import QuestBackground from '../../components/QuestBackground'
import HouseSeal from '../../components/HouseSeal'
import DragonFlyover from '../../components/DragonFlyover'
import { useGameStore } from '../../store/gameStore'
import { getHouse } from '../../data/houses'
import { STAGES } from '../../data/questions'
import { stageKey } from '../../types/game'
import { playTransitionSfx } from '../../lib/audioManager'
import { formatDuration } from '../../utils/format'

export default function Finale() {
  const riderName = useGameStore((s) => s.riderName)
  const house = useGameStore((s) => s.house)
  const avatar = useGameStore((s) => s.avatar)
  const totalScore = useGameStore((s) => s.totalScore)
  const startedAt = useGameStore((s) => s.startedAt)
  const finishedAt = useGameStore((s) => s.finishedAt)
  const stageProgress = useGameStore((s) => s.stageProgress)
  const finishQuest = useGameStore((s) => s.finishQuest)

  useEffect(() => {
    playTransitionSfx()
    if (!finishedAt) finishQuest()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const houseData = house ? getHouse(house) : undefined
  const duration = useMemo(() => {
    if (!startedAt) return null
    return formatDuration((finishedAt ?? Date.now()) - startedAt)
  }, [startedAt, finishedAt])

  const reviewFlags = STAGES.filter((s) => stageProgress[stageKey(s.id)].neededReserve)

  if (!riderName || !house || !avatar) return null

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <QuestBackground />
      <DragonFlyover avatar={avatar} />

      <motion.h1
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 font-display text-4xl font-bold tracking-wide text-ember-gold drop-shadow-[0_0_30px_rgba(212,162,76,0.6)] sm:text-6xl"
      >
        CONGRATULATIONS!
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.9, duration: 0.6 }}
        className="relative z-10 mt-3 font-rune text-lg text-white/80 sm:text-xl"
      >
        The Sky Is Yours!
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.3, duration: 0.6 }}
        className="quest-panel relative z-10 mt-8 w-full max-w-md p-8"
      >
        <div className="flex items-center justify-center gap-3">
          {houseData && <HouseSeal house={houseData.id} size={48} />}
          <div className="text-left">
            <p className="font-display text-lg font-bold text-white">{riderName}</p>
            {houseData && <p className="text-xs" style={{ color: houseData.color }}>{houseData.name}</p>}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-white/50">Final Score</p>
            <p className="font-display text-2xl font-bold text-ember-gold">{totalScore}</p>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-white/50">Time to Ride</p>
            <p className="font-display text-2xl font-bold text-ember-gold">{duration ?? '—'}</p>
          </div>
        </div>

        <div className="mt-5 space-y-1.5 text-left text-xs text-white/70">
          {STAGES.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded bg-white/5 px-3 py-1.5">
              <span>{s.title}</span>
              <span className="flex items-center gap-2">
                {stageProgress[stageKey(s.id)].score} pts
                {stageProgress[stageKey(s.id)].neededReserve && (
                  <span className="rounded bg-ember-red/30 px-1.5 py-0.5 text-[10px] text-red-200">review</span>
                )}
              </span>
            </div>
          ))}
        </div>

        {reviewFlags.length > 0 && (
          <p className="mt-4 text-[11px] text-white/50">
            {reviewFlags.length} stage{reviewFlags.length > 1 ? 's' : ''} flagged for a quick review with your teacher.
          </p>
        )}

        <p className="mt-6 font-rune text-sm text-white/60">Quest Certificate — EN30203 Effective Presentation</p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="relative z-10 mt-6 text-xs text-white/40"
      >
        Screenshot this page to save your quest certificate.
      </motion.p>
    </div>
  )
}
