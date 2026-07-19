import { useState } from 'react'
import { motion } from 'framer-motion'
import Dashboard from './Dashboard'

// Classroom-only deterrent, NOT real security: this password is visible in the
// bundled client JS. Never use it to gate anything more sensitive than viewing
// classroom progress data.
const DRAGONPIT_PASSWORD = 'FLD@303'
const SESSION_KEY = 'dragonpit-unlocked'

export default function PasswordGate() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1')
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value === DRAGONPIT_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, '1')
      setUnlocked(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  if (unlocked) return <Dashboard />

  return (
    <div className="flex min-h-screen items-center justify-center bg-quest-gradient px-6">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="quest-panel w-full max-w-sm p-8 text-center"
      >
        <h1 className="font-display text-2xl font-bold text-ember-gold">Dragonpit</h1>
        <p className="mt-2 font-read text-sm text-white/60">Teacher access only. Enter the password to continue.</p>

        <input
          type="password"
          value={value}
          autoFocus
          onChange={(e) => {
            setValue(e.target.value)
            setError(false)
          }}
          placeholder="Password"
          className="mt-6 w-full rounded-lg border border-ember-gold/40 bg-void-deep/70 px-4 py-3 text-center text-white
            placeholder:text-white/30 focus:border-ember-gold focus:outline-none focus:ring-2 focus:ring-ember-gold/40"
        />

        {error && <p className="mt-3 text-sm text-red-300">Incorrect password.</p>}

        <button type="submit" className="quest-btn mt-6 w-full">
          Enter
        </button>
      </motion.form>
    </div>
  )
}
