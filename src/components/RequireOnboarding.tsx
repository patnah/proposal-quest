import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'

interface Props {
  require: 'name' | 'house' | 'avatar'
  children: ReactNode
}

export default function RequireOnboarding({ require, children }: Props) {
  const riderName = useGameStore((s) => s.riderName)
  const house = useGameStore((s) => s.house)
  const avatar = useGameStore((s) => s.avatar)

  const satisfied = require === 'name' ? Boolean(riderName) : require === 'house' ? Boolean(house) : Boolean(avatar)

  if (!satisfied) {
    return <Navigate to="/onboarding/name" replace />
  }

  return <>{children}</>
}
