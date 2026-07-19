interface Props {
  questionsCompleted: number
  totalQuestions: number
  score: number
  threshold: number
  maxScore: number
}

export default function StageProgressBar({ questionsCompleted, totalQuestions, score, threshold, maxScore }: Props) {
  const qPct = Math.min(100, (questionsCompleted / totalQuestions) * 100)
  const scorePct = Math.min(100, (score / maxScore) * 100)
  const thresholdPct = Math.min(100, (threshold / maxScore) * 100)

  return (
    <div className="w-full max-w-xl space-y-3 text-xs text-white/70">
      <div>
        <div className="mb-1 flex justify-between">
          <span>Questions</span>
          <span>
            {questionsCompleted} / {totalQuestions}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-white/40 transition-all duration-500" style={{ width: `${qPct}%` }} />
        </div>
      </div>
      <div>
        <div className="mb-1 flex justify-between">
          <span>Score</span>
          <span>
            {score} / {maxScore} <span className="text-ember-gold">(need {threshold})</span>
          </span>
        </div>
        <div className="relative h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-ember-gold to-[#f0c876] transition-all duration-500"
            style={{ width: `${scorePct}%` }}
          />
          <div className="absolute top-0 h-full w-0.5 bg-white/70" style={{ left: `${thresholdPct}%` }} />
        </div>
      </div>
    </div>
  )
}
