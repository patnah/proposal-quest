import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'
import { earliestIncompleteStage } from '../utils/stageAccess'

export default function RequireFinaleAccess({ children }: { children: ReactNode }) {
  const startedAt = useGameStore((s) => s.startedAt)
  const stageProgress = useGameStore((s) => s.stageProgress)

  if (!startedAt) {
    return <Navigate to="/onboarding/intro" replace />
  }

  const earliest = earliestIncompleteStage(stageProgress)
  if (earliest) {
    return <Navigate to={`/stage/${earliest}`} replace />
  }

  return <>{children}</>
}
