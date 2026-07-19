import type { HouseId } from '../data/houses'

export type Avatar = 'male' | 'female'

export interface StageProgress {
  score: number
  complete: boolean
  timeSpentSec: number
  neededReserve: boolean
  questionsAnswered: number
}

export const EMPTY_STAGE_PROGRESS: StageProgress = {
  score: 0,
  complete: false,
  timeSpentSec: 0,
  neededReserve: false,
  questionsAnswered: 0,
}

export interface StageProgressMap {
  stage1: StageProgress
  stage2: StageProgress
  stage3: StageProgress
  stage4: StageProgress
  stage5: StageProgress
}

export type StageKey = keyof StageProgressMap

export function stageKey(stageId: number): StageKey {
  return `stage${stageId}` as StageKey
}

export interface StudentDoc {
  riderName: string
  house: HouseId
  avatar: Avatar
  startedAt: number
  stageProgress: StageProgressMap
  currentStage: number
  totalScore: number
  finishedAt: number | null
  lastActiveAt: number
}
