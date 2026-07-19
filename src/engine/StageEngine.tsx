import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import type { Question, StageConfig } from '../types/question'
import { maxPrimaryScore, passThreshold } from '../data/questions'
import { useGameStore } from '../store/gameStore'
import { playCorrectSfx, playIncorrectSfx } from '../lib/audioManager'
import QuestBackground from '../components/QuestBackground'
import HUDChip from '../components/HUDChip'
import InstructionCard from './InstructionCard'
import McqQuestionCard from './McqQuestionCard'
import GapFillQuestionCard from './GapFillQuestionCard'
import StageProgressBar from './StageProgressBar'
import ScoreDeltaFlyup from './ScoreDeltaFlyup'
import StageCompleteCutscene from './StageCompleteCutscene'
import { stageKey } from '../types/game'

type Phase = 'instruction' | 'question' | 'complete'

export default function StageEngine({ stage }: { stage: StageConfig }) {
  const navigate = useNavigate()
  const enterStage = useGameStore((s) => s.enterStage)
  const answerQuestion = useGameStore((s) => s.answerQuestion)
  const completeStage = useGameStore((s) => s.completeStage)
  const isStageThresholdMet = useGameStore((s) => s.isStageThresholdMet)
  const stageScore = useGameStore((s) => s.stageProgress[stageKey(stage.id)].score)

  const [phase, setPhase] = useState<Phase>('instruction')
  const [queue, setQueue] = useState<Question[]>(stage.primary)
  const [index, setIndex] = useState(0)
  const [neededReserve, setNeededReserve] = useState(false)
  const [lastDelta, setLastDelta] = useState<number | null>(null)
  const [awaitingNext, setAwaitingNext] = useState(false)

  useEffect(() => {
    enterStage(stage.id)
  }, [stage.id, enterStage])

  const currentQuestion = queue[index]
  const threshold = passThreshold(stage)
  const maxScore = maxPrimaryScore(stage)

  const handleResult = (correct: boolean) => {
    const delta = answerQuestion(stage.id, correct)
    setLastDelta(delta)
    if (correct) playCorrectSfx()
    else playIncorrectSfx()
    setAwaitingNext(true)
  }

  const finishStage = (usedReserve: boolean) => {
    completeStage(stage.id, usedReserve, queue.length)
    setPhase('complete')
  }

  const handleNext = () => {
    setAwaitingNext(false)
    setLastDelta(null)
    const nextIndex = index + 1

    if (nextIndex < queue.length) {
      setIndex(nextIndex)
      return
    }

    // Primary/current queue exhausted — check threshold before advancing.
    if (isStageThresholdMet(stage.id)) {
      finishStage(neededReserve)
      return
    }

    const reserveUsedSoFar = queue.length - stage.primary.length
    const nextReserveQuestion = stage.reserve[reserveUsedSoFar]
    if (nextReserveQuestion) {
      setQueue((q) => [...q, nextReserveQuestion])
      setNeededReserve(true)
      setIndex(nextIndex)
    } else {
      // Reserve pool exhausted — advance anyway, flagged for review (anti-softlock).
      finishStage(true)
    }
  }

  const handleCutsceneDone = () => {
    if (stage.id < 5) {
      navigate(`/stage/${stage.id + 1}`)
    } else {
      navigate('/finale')
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <QuestBackground />
      <HUDChip />

      {phase === 'instruction' && <InstructionCard stage={stage} onEnter={() => setPhase('question')} />}

      {phase === 'question' && currentQuestion && (
        <div className="relative w-full max-w-2xl">
          <div className="mb-6 flex justify-center">
            <StageProgressBar
              questionsCompleted={awaitingNext ? index + 1 : index}
              totalQuestions={queue.length}
              score={stageScore}
              threshold={threshold}
              maxScore={maxScore}
            />
          </div>

          <div className="quest-panel relative p-8">
            <ScoreDeltaFlyup delta={lastDelta} flyKey={currentQuestion.id} />
            <AnimatePresence>
              {currentQuestion.kind === 'mcq' ? (
                <McqQuestionCard key={currentQuestion.id} question={currentQuestion} onResult={handleResult} />
              ) : (
                <GapFillQuestionCard key={currentQuestion.id} question={currentQuestion} onResult={handleResult} />
              )}
            </AnimatePresence>

            {awaitingNext && (
              <div className="mt-6 flex justify-end">
                <button onClick={handleNext} className="quest-btn">
                  {index + 1 < queue.length ? 'Next' : 'Continue'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'complete' && <StageCompleteCutscene stage={stage} neededReview={neededReserve} onDone={handleCutsceneDone} />}
    </div>
  )
}
