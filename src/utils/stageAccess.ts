import type { StageProgressMap } from '../types/game'
import { stageKey } from '../types/game'

/** Returns the id of the first stage (1-5) not yet marked complete, or null if all 5 are done. */
export function earliestIncompleteStage(stageProgress: StageProgressMap): number | null {
  for (let id = 1; id <= 5; id++) {
    if (!stageProgress[stageKey(id)].complete) return id
  }
  return null
}
