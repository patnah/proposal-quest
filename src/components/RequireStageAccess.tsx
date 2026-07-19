import type { ReactNode } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'
import { earliestIncompleteStage } from '../utils/stageAccess'

export default function RequireStageAccess({ children }: { children: ReactNode }) {
  const { stageId } = useParams()
  const id = Number(stageId)
  const startedAt = useGameStore((s) => s.startedAt)
  const canAccessStage = useGameStore((s) => s.canAccessStage)
  const stageProgress = useGameStore((s) => s.stageProgress)

  if (!startedAt) {
    return <Navigate to="/onboarding/intro" replace />
  }

  if (!Number.isInteger(id) || id < 1 || id > 5) {
    return <Navigate to="/stage/1" replace />
  }

  if (!canAccessStage(id)) {
    const earliest = earliestIncompleteStage(stageProgress)
    return <Navigate to={earliest ? `/stage/${earliest}` : '/finale'} replace />
  }

  return <>{children}</>
}
