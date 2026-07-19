import { useGameStore } from '../store/gameStore'
import { getHouse } from '../data/houses'
import HouseSeal from './HouseSeal'

export default function HUDChip() {
  const riderName = useGameStore((s) => s.riderName)
  const house = useGameStore((s) => s.house)
  const totalScore = useGameStore((s) => s.totalScore)

  if (!riderName || !house) return null
  const houseData = getHouse(house)
  if (!houseData) return null

  return (
    <div className="fixed left-4 top-4 z-40 flex items-center gap-3 rounded-full border border-ember-gold/30 bg-void-deep/80 py-1.5 pl-1.5 pr-4 shadow-lg backdrop-blur-sm">
      <HouseSeal house={house} size={36} />
      <div className="leading-tight">
        <p className="font-display text-sm font-semibold text-ember-gold">{riderName}</p>
        <p className="text-[11px] text-white/60">
          {houseData.name} · {totalScore} pts
        </p>
      </div>
    </div>
  )
}
