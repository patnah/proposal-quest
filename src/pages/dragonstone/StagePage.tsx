import { useParams, Navigate } from 'react-router-dom'
import { STAGES } from '../../data/questions'
import StageEngine from '../../engine/StageEngine'

export default function StagePage() {
  const { stageId } = useParams()
  const stage = STAGES.find((s) => s.id === Number(stageId))

  if (!stage) return <Navigate to="/stage/1" replace />

  return <StageEngine key={stage.id} stage={stage} />
}
