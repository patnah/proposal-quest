export type QuestionTier = 'primary' | 'reserve'

export interface McqQuestion {
  id: string
  kind: 'mcq'
  tier: QuestionTier
  prompt: string
  choices: string[]
  correctIndex: number
  explanation: string
}

export interface GapFillQuestion {
  id: string
  kind: 'gapfill'
  tier: QuestionTier
  prompt: string
  /** Text segments; segments.length === answers.length + 1 */
  segments: string[]
  /** Correct word for each blank, in order */
  answers: string[]
  explanation: string
}

export type Question = McqQuestion | GapFillQuestion

export interface StageConfig {
  id: number
  routeSlug: string
  title: string
  subtitle: string
  instructionFlavor: string
  visualMetaphor: string
  primary: Question[]
  reserve: Question[]
}
