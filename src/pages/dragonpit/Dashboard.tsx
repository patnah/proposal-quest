import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { subscribeToStudents } from '../../lib/firestoreSync'
import { isFirebaseConfigured } from '../../firebase'
import type { StudentDoc } from '../../types/game'
import { stageKey } from '../../types/game'
import { HOUSES, getHouse, type HouseId } from '../../data/houses'
import { STAGES } from '../../data/questions'
import HouseSeal from '../../components/HouseSeal'
import { formatDuration } from '../../utils/format'

type StudentRow = StudentDoc & { id: string }
type StatusFilter = 'all' | 'finished' | 'in-progress'
type SortKey = 'score' | 'name' | 'house' | 'stage' | 'active'
type ViewMode = 'table' | 'leaderboard'

function elapsedMs(s: StudentRow): number {
  return (s.finishedAt ?? s.lastActiveAt ?? Date.now()) - s.startedAt
}

export default function Dashboard() {
  const [students, setStudents] = useState<StudentRow[]>([])
  const [houseFilter, setHouseFilter] = useState<HouseId | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortKey, setSortKey] = useState<SortKey>('score')
  const [view, setView] = useState<ViewMode>('table')

  useEffect(() => {
    const unsub = subscribeToStudents((rows) => setStudents(rows as StudentRow[]))
    return () => unsub?.()
  }, [])

  const filtered = useMemo(() => {
    let rows = students
    if (houseFilter !== 'all') rows = rows.filter((s) => s.house === houseFilter)
    if (statusFilter === 'finished') rows = rows.filter((s) => Boolean(s.finishedAt))
    if (statusFilter === 'in-progress') rows = rows.filter((s) => !s.finishedAt)

    const sorted = [...rows].sort((a, b) => {
      switch (sortKey) {
        case 'name':
          return a.riderName.localeCompare(b.riderName)
        case 'house':
          return a.house.localeCompare(b.house)
        case 'stage':
          return b.currentStage - a.currentStage
        case 'active':
          return (b.lastActiveAt ?? 0) - (a.lastActiveAt ?? 0)
        case 'score':
        default:
          return b.totalScore - a.totalScore
      }
    })
    return sorted
  }, [students, houseFilter, statusFilter, sortKey])

  const finishedCount = students.filter((s) => s.finishedAt).length
  const inProgressCount = students.length - finishedCount
  const classAverage = students.length ? Math.round(students.reduce((sum, s) => sum + s.totalScore, 0) / students.length) : 0
  const finishedStudents = students.filter((s) => s.finishedAt)
  const avgCompletionMs = finishedStudents.length
    ? finishedStudents.reduce((sum, s) => sum + elapsedMs(s), 0) / finishedStudents.length
    : 0

  const leaderboard = useMemo(() => {
    return HOUSES.map((house) => {
      const members = students.filter((s) => s.house === house.id)
      const avgScore = members.length ? Math.round(members.reduce((sum, s) => sum + s.totalScore, 0) / members.length) : 0
      const avgStage = members.length ? members.reduce((sum, s) => sum + s.currentStage, 0) / members.length : 0
      return { house, members: members.length, avgScore, avgStage }
    }).sort((a, b) => b.avgScore - a.avgScore)
  }, [students])

  return (
    <div className="min-h-screen bg-quest-gradient px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-ember-gold">Dragonpit</h1>
            <p className="text-sm text-white/60">Live classroom progress — EN30203 Effective Presentation</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setView('table')}
              className={`quest-btn-ghost px-4 py-2 text-xs ${view === 'table' ? 'bg-ember-gold/15' : ''}`}
            >
              Table
            </button>
            <button
              onClick={() => setView('leaderboard')}
              className={`quest-btn-ghost px-4 py-2 text-xs ${view === 'leaderboard' ? 'bg-ember-gold/15' : ''}`}
            >
              Leaderboard
            </button>
          </div>
        </div>

        {!isFirebaseConfigured && (
          <div className="mt-6 rounded-lg border border-ember-red/40 bg-ember-red/10 p-4 text-sm text-red-200">
            Firebase is not configured (missing VITE_FIREBASE_* env vars). This dashboard has nothing to display until a real
            Firebase project is connected — see README.md.
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="Finished" value={finishedCount} />
          <StatCard label="In Progress" value={inProgressCount} />
          <StatCard label="Class Average" value={`${classAverage} pts`} />
          <StatCard label="Avg. Time to Finish" value={avgCompletionMs ? formatDuration(avgCompletionMs) : '—'} />
        </div>

        {view === 'table' ? (
          <>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <select
                value={houseFilter}
                onChange={(e) => setHouseFilter(e.target.value as HouseId | 'all')}
                className="rounded-md border border-white/15 bg-void-deep/70 px-3 py-1.5 text-white"
              >
                <option value="all">All Houses</option>
                {HOUSES.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                className="rounded-md border border-white/15 bg-void-deep/70 px-3 py-1.5 text-white"
              >
                <option value="all">All Statuses</option>
                <option value="finished">Finished</option>
                <option value="in-progress">In Progress</option>
              </select>
              <select
                value={sortKey}
                onChange={(e) => setSortKey(e.target.value as SortKey)}
                className="rounded-md border border-white/15 bg-void-deep/70 px-3 py-1.5 text-white"
              >
                <option value="score">Sort: Total Score</option>
                <option value="name">Sort: Name</option>
                <option value="house">Sort: House</option>
                <option value="stage">Sort: Current Stage</option>
                <option value="active">Sort: Last Active</option>
              </select>
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-white/5 text-xs uppercase tracking-wide text-white/50">
                  <tr>
                    <th className="px-4 py-3">Rider</th>
                    <th className="px-4 py-3">House</th>
                    <th className="px-4 py-3">Stage</th>
                    {STAGES.map((s) => (
                      <th key={s.id} className="px-3 py-3 text-center">
                        S{s.id}
                      </th>
                    ))}
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Elapsed</th>
                    <th className="px-4 py-3">Last Active</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => {
                    const house = getHouse(s.house)
                    const idleMs = Date.now() - (s.lastActiveAt ?? s.startedAt)
                    const isStalled = !s.finishedAt && idleMs > 5 * 60_000
                    return (
                      <motion.tr
                        key={s.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-t border-white/5 hover:bg-white/5"
                      >
                        <td className="px-4 py-3 font-medium text-white">{s.riderName}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {house && <HouseSeal house={house.id} size={22} />}
                            <span style={{ color: house?.color }}>{house?.name ?? s.house}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">{Math.min(s.currentStage, 5)} / 5</td>
                        {STAGES.map((stg) => {
                          const sp = s.stageProgress?.[stageKey(stg.id)]
                          return (
                            <td key={stg.id} className="px-3 py-3 text-center text-xs">
                              {sp ? (
                                <span className={sp.neededReserve ? 'text-red-300' : sp.complete ? 'text-ember-gold' : 'text-white/40'}>
                                  {sp.score}
                                </span>
                              ) : (
                                '—'
                              )}
                            </td>
                          )
                        })}
                        <td className="px-4 py-3 font-bold text-ember-gold">{s.totalScore}</td>
                        <td className="px-4 py-3 text-xs text-white/60">{formatDuration(elapsedMs(s))}</td>
                        <td className="px-4 py-3 text-xs text-white/50">
                          {isStalled ? <span className="text-red-300">idle {formatDuration(idleMs)}</span> : 'active'}
                        </td>
                        <td className="px-4 py-3">
                          {s.finishedAt ? (
                            <span className="rounded bg-ember-gold/20 px-2 py-0.5 text-xs text-ember-gold">Finished</span>
                          ) : (
                            <span className="rounded bg-white/10 px-2 py-0.5 text-xs text-white/60">In Progress</span>
                          )}
                        </td>
                      </motion.tr>
                    )
                  })}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={9 + STAGES.length} className="px-4 py-8 text-center text-white/40">
                        No students match this filter yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {leaderboard.map((entry, i) => (
              <motion.div
                key={entry.house.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="quest-panel p-6 text-center"
                style={{ borderColor: `${entry.house.color}66` }}
              >
                <p className="font-display text-xs uppercase tracking-widest text-white/40">#{i + 1}</p>
                <HouseSeal house={entry.house.id} size={64} className="mx-auto mt-2" />
                <p className="mt-3 font-display text-lg font-bold" style={{ color: entry.house.color }}>
                  {entry.house.name}
                </p>
                <p className="mt-2 text-2xl font-bold text-ember-gold">{entry.avgScore} pts</p>
                <p className="text-xs text-white/50">avg. stage {entry.avgStage.toFixed(1)} / 5</p>
                <p className="mt-1 text-xs text-white/40">{entry.members} rider{entry.members === 1 ? '' : 's'}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="quest-panel p-4 text-center">
      <p className="text-xs uppercase tracking-wide text-white/50">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-ember-gold">{value}</p>
    </div>
  )
}
