import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import QuestBackground from '../../components/QuestBackground'
import { useGameStore } from '../../store/gameStore'
import { sanitizeNameInput, validateRiderName } from '../../utils/nameValidation'

export default function NameEntry() {
  const navigate = useNavigate()
  const setRiderName = useGameStore((s) => s.setRiderName)
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [touched, setTouched] = useState(false)

  const handleChange = (raw: string) => {
    const sanitized = sanitizeNameInput(raw)
    setValue(sanitized)
    if (touched) {
      const result = validateRiderName(sanitized)
      setError(result.valid ? null : result.error ?? null)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const result = validateRiderName(value)
    if (!result.valid) {
      setError(result.error ?? 'Please enter a valid name.')
      return
    }
    setRiderName(value.trim())
    navigate('/onboarding/house')
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6">
      <QuestBackground />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="quest-panel w-full max-w-md p-8 text-center"
      >
        <h2 className="font-display text-2xl font-bold text-ember-gold">Enter Your Rider Name</h2>
        <p className="mt-2 font-read text-sm text-white/70">
          Every legend begins with a name. Choose the one you'll carry into the sky.
        </p>

        <form onSubmit={handleSubmit} className="mt-6">
          <label htmlFor="rider-name" className="sr-only">
            Enter your rider name
          </label>
          <input
            id="rider-name"
            type="text"
            value={value}
            autoFocus
            autoComplete="off"
            placeholder="Enter your rider name"
            onChange={(e) => handleChange(e.target.value)}
            onBlur={() => setTouched(true)}
            className="w-full rounded-lg border border-ember-gold/40 bg-void-deep/70 px-4 py-3 text-center font-read text-lg text-white
              placeholder:text-white/30 focus:border-ember-gold focus:outline-none focus:ring-2 focus:ring-ember-gold/40"
          />

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded-md bg-ember-red/20 px-3 py-2 text-sm text-red-200"
            >
              {error}
            </motion.p>
          )}

          <button type="submit" className="quest-btn mt-6 w-full">
            Continue
          </button>
        </form>
      </motion.div>
    </div>
  )
}
