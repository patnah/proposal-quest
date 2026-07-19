import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { HouseId } from '../data/houses'
import { STAGES, SCORE_PENALTY_PER_INCORRECT, SCORE_PER_CORRECT, passThreshold } from '../data/questions'
import { writeStudentDoc } from '../lib/firestoreSync'
import {
  EMPTY_STAGE_PROGRESS,
  stageKey,
  type Avatar,
  type StageProgressMap,
  type StudentDoc,
} from '../types/game'

interface GameState {
  riderName: string
  house: HouseId | null
  avatar: Avatar | null
  startedAt: number | null
  currentStage: number
  stageProgress: StageProgressMap
  stageStartedAt: Partial<Record<number, number>>
  totalScore: number
  finishedAt: number | null

  setRiderName: (name: string) => void
  setHouse: (house: HouseId) => void
  setAvatar: (avatar: Avatar) => void
  beginQuest: () => void
  enterStage: (stageId: number) => void
  answerQuestion: (stageId: number, correct: boolean) => number
  completeStage: (stageId: number, neededReserve: boolean, questionsAnswered: number) => void
  finishQuest: () => void
  resetGame: () => void
  canAccessStage: (stageId: number) => boolean
  isStageThresholdMet: (stageId: number) => boolean
}

const initialStageProgress: StageProgressMap = {
  stage1: { ...EMPTY_STAGE_PROGRESS },
  stage2: { ...EMPTY_STAGE_PROGRESS },
  stage3: { ...EMPTY_STAGE_PROGRESS },
  stage4: { ...EMPTY_STAGE_PROGRESS },
  stage5: { ...EMPTY_STAGE_PROGRESS },
}

function sync(get: () => GameState) {
  const s = get()
  if (!s.riderName || !s.house || !s.avatar || !s.startedAt) return
  const doc: StudentDoc = {
    riderName: s.riderName,
    house: s.house,
    avatar: s.avatar,
    startedAt: s.startedAt,
    stageProgress: s.stageProgress,
    currentStage: s.currentStage,
    totalScore: s.totalScore,
    finishedAt: s.finishedAt,
    lastActiveAt: Date.now(),
  }
  void writeStudentDoc(doc)
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      riderName: '',
      house: null,
      avatar: null,
      startedAt: null,
      currentStage: 1,
      stageProgress: initialStageProgress,
      stageStartedAt: {},
      totalScore: 0,
      finishedAt: null,

      setRiderName: (name) => set({ riderName: name }),
      setHouse: (house) => set({ house }),
      setAvatar: (avatar) => set({ avatar }),

      beginQuest: () => {
        set({ startedAt: Date.now(), currentStage: 1 })
        sync(get)
      },

      enterStage: (stageId) => {
        const s = get()
        if (s.stageStartedAt[stageId]) return
        set({ stageStartedAt: { ...s.stageStartedAt, [stageId]: Date.now() } })
      },

      answerQuestion: (stageId, correct) => {
        const s = get()
        const key = stageKey(stageId)
        const current = s.stageProgress[key]
        const delta = correct ? SCORE_PER_CORRECT : -SCORE_PENALTY_PER_INCORRECT
        const newScore = Math.max(0, current.score + delta)
        const updated: StageProgressMap = {
          ...s.stageProgress,
          [key]: {
            ...current,
            score: newScore,
            questionsAnswered: current.questionsAnswered + 1,
          },
        }
        const newTotal = Object.values(updated).reduce((sum, sp) => sum + sp.score, 0)
        set({ stageProgress: updated, totalScore: newTotal })
        sync(get)
        return delta
      },

      completeStage: (stageId, neededReserve, questionsAnswered) => {
        const s = get()
        const key = stageKey(stageId)
        const startedAt = s.stageStartedAt[stageId] ?? Date.now()
        const timeSpentSec = Math.round((Date.now() - startedAt) / 1000)
        const updated: StageProgressMap = {
          ...s.stageProgress,
          [key]: {
            ...s.stageProgress[key],
            complete: true,
            neededReserve,
            timeSpentSec,
            questionsAnswered,
          },
        }
        const nextStage = Math.min(stageId + 1, 6)
        set({ stageProgress: updated, currentStage: nextStage })
        sync(get)
      },

      finishQuest: () => {
        set({ finishedAt: Date.now(), currentStage: 6 })
        sync(get)
      },

      resetGame: () =>
        set({
          riderName: '',
          house: null,
          avatar: null,
          startedAt: null,
          currentStage: 1,
          stageProgress: initialStageProgress,
          stageStartedAt: {},
          totalScore: 0,
          finishedAt: null,
        }),

      canAccessStage: (stageId) => {
        if (stageId <= 1) return true
        const s = get()
        const prevKey = stageKey(stageId - 1)
        return Boolean(s.stageProgress[prevKey]?.complete)
      },

      isStageThresholdMet: (stageId) => {
        const s = get()
        const stage = STAGES.find((st) => st.id === stageId)
        if (!stage) return false
        const key = stageKey(stageId)
        return s.stageProgress[key].score >= passThreshold(stage)
      },
    }),
    {
      name: 'dragon-quest-save',
    },
  ),
)
