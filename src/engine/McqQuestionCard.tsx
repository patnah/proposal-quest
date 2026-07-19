import { useState } from 'react'
import { motion } from 'framer-motion'
import type { McqQuestion } from '../types/question'

interface Props {
  question: McqQuestion
  onResult: (correct: boolean) => void
}

export default function McqQuestionCard({ question, onResult }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const answered = selected !== null

  const choose = (i: number) => {
    if (answered) return
    setSelected(i)
    onResult(i === question.correctIndex)
  }

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <p className="font-read text-lg leading-relaxed text-white">{question.prompt}</p>

      <div className="mt-6 grid grid-cols-1 gap-3">
        {question.choices.map((choice, i) => {
          const isCorrectChoice = i === question.correctIndex
          const isSelected = i === selected

          let style = 'border-white/15 bg-white/5 hover:border-ember-gold/50 hover:bg-white/10'
          if (answered) {
            if (isCorrectChoice) style = 'border-ember-gold bg-ember-gold/15 shadow-ember'
            else if (isSelected) style = 'border-ember-red bg-ember-red/15 shadow-damage'
            else style = 'border-white/10 bg-white/5 opacity-50'
          }

          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => choose(i)}
              className={`rounded-lg border px-4 py-3 text-left font-read text-sm text-white transition-colors ${style} disabled:cursor-default`}
            >
              {choice}
            </button>
          )
        })}
      </div>

      {answered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-lg border border-ember-gold/25 bg-void-deep/60 p-4 text-sm text-white/80"
        >
          <p className={`mb-1 font-display text-xs uppercase tracking-wide ${selected === question.correctIndex ? 'text-ember-gold' : 'text-red-300'}`}>
            {selected === question.correctIndex ? 'Correct' : 'Not quite'}
          </p>
          <p className="font-read">{question.explanation}</p>
        </motion.div>
      )}
    </motion.div>
  )
}
