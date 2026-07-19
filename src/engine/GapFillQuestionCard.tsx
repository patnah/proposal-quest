import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { GapFillQuestion } from '../types/question'
import { shuffle } from '../utils/shuffle'

interface Props {
  question: GapFillQuestion
  onResult: (correct: boolean) => void
}

interface BankTile {
  uid: number
  word: string
}

const PASS_RATIO = 0.75

export default function GapFillQuestionCard({ question, onResult }: Props) {
  const bank: BankTile[] = useMemo(
    () => shuffle(question.answers.map((word, uid) => ({ word, uid }))),
    [question.id],
  )
  const [placed, setPlaced] = useState<(number | null)[]>(() => Array(question.answers.length).fill(null))
  const [submitted, setSubmitted] = useState(false)

  const usedUids = new Set(placed.filter((p): p is number => p !== null))
  const allFilled = placed.every((p) => p !== null)

  const placeTile = (uid: number) => {
    if (submitted || usedUids.has(uid)) return
    const emptyIdx = placed.findIndex((p) => p === null)
    if (emptyIdx === -1) return
    const next = [...placed]
    next[emptyIdx] = uid
    setPlaced(next)
  }

  const clearBlank = (blankIdx: number) => {
    if (submitted) return
    const next = [...placed]
    next[blankIdx] = null
    setPlaced(next)
  }

  const submit = () => {
    if (!allFilled || submitted) return
    const words = placed.map((uid) => bank.find((b) => b.uid === uid)!.word)
    const correctCount = words.filter((w, i) => w === question.answers[i]).length
    const isCorrect = correctCount / question.answers.length >= PASS_RATIO
    setSubmitted(true)
    onResult(isCorrect)
  }

  return (
    <motion.div key={question.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
      <p className="font-read text-base leading-relaxed text-white/90">{question.prompt}</p>

      <div className="mt-6 rounded-lg border border-white/15 bg-void-deep/50 p-5 font-read text-base leading-loose text-white/90">
        {question.segments.map((segment, i) => (
          <span key={i}>
            {segment}
            {i < question.answers.length && (
              <button
                type="button"
                onClick={() => clearBlank(i)}
                disabled={submitted || placed[i] === null}
                className={`mx-1 inline-block min-w-[64px] rounded-md border px-2 py-0.5 text-center align-middle font-body text-sm transition-colors ${
                  submitted
                    ? placed[i] !== null && bank.find((b) => b.uid === placed[i])?.word === question.answers[i]
                      ? 'border-ember-gold bg-ember-gold/15 text-ember-gold'
                      : 'border-ember-red bg-ember-red/15 text-red-200'
                    : placed[i] !== null
                      ? 'border-ember-gold/50 bg-ember-gold/10 text-white'
                      : 'border-dashed border-white/30 text-white/40'
                }`}
              >
                {placed[i] !== null ? bank.find((b) => b.uid === placed[i])?.word : '_____'}
              </button>
            )}
          </span>
        ))}
      </div>

      {submitted && (
        <p className="mt-2 text-xs text-white/50">
          Correct answer, in order: <span className="text-ember-gold">{question.answers.join(', ')}</span>
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {bank.map((tile) => (
          <button
            key={tile.uid}
            type="button"
            disabled={submitted || usedUids.has(tile.uid)}
            onClick={() => placeTile(tile.uid)}
            className="rounded-md border border-ember-gold/40 bg-white/5 px-3 py-1.5 font-body text-sm text-white transition-opacity hover:bg-ember-gold/10 disabled:opacity-25"
          >
            {tile.word}
          </button>
        ))}
      </div>

      {!submitted ? (
        <button type="button" onClick={submit} disabled={!allFilled} className="quest-btn mt-6">
          Submit
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-lg border border-ember-gold/25 bg-void-deep/60 p-4 text-sm text-white/80"
        >
          <p className="font-read">{question.explanation}</p>
        </motion.div>
      )}
    </motion.div>
  )
}
