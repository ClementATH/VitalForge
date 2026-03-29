import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Dumbbell, Play, Clock, Flame, Trophy, TrendingUp, ChevronRight, BarChart3, Calendar, Eye, Check, X } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { useNavigate } from 'react-router-dom'
import { programs, getExercise } from '../data/exercises'
import { staggerContainer, staggerItem, SPRING_SMOOTH, getExerciseImage } from '../lib/animations'
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from 'recharts'
import ActiveWorkout from './ActiveWorkout'
import ExerciseDemo from '../components/ExerciseDemo'

// ── Workout Summary Modal ──
function WorkoutSummary({ entry, onClose }) {
  if (!entry) return null

  const duration = Math.round(entry.duration / 60000)
  const exerciseList = entry.exercises?.map(ex => {
    const details = getExercise(ex.exerciseId)
    const completedSets = ex.sets.filter(s => s.completed).length
    const volume = ex.sets.filter(s => s.completed).reduce((sum, s) => sum + (s.weight || 0) * (parseInt(s.reps) || 0), 0)
    return { name: details?.name || ex.exerciseId, sets: completedSets, volume }
  }) || []

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-end justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={SPRING_SMOOTH}
        className="w-full max-h-[85vh] bg-vf-bg rounded-t-3xl border-t border-white/[0.06] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 space-y-4">
          <div className="w-10 h-1 rounded-full bg-vf-surface3 mx-auto" />

          {/* Header */}
          <div className="text-center py-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2, stiffness: 300 }}
            >
              <Check size={48} className="text-vf-success mx-auto mb-2" />
            </motion.div>
            <h2 className="text-xl font-display font-black text-vf-text uppercase">Workout Complete!</h2>
            <p className="text-sm text-vf-dim mt-1">{entry.dayName} - {entry.programName}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="crystal-card p-3 text-center">
              <div className="text-lg font-display font-black text-vf-text">{duration}m</div>
              <div className="text-[9px] font-bold text-vf-muted uppercase tracking-wider mt-0.5">Duration</div>
            </div>
            <div className="crystal-card p-3 text-center">
              <div className="text-lg font-display font-black text-vf-text">{entry.totalVolume?.toLocaleString()}</div>
              <div className="text-[9px] font-bold text-vf-muted uppercase tracking-wider mt-0.5">Volume (lb)</div>
            </div>
            <div className="crystal-card p-3 text-center">
              <div className="text-lg font-display font-black text-vf-accent">{entry.prsHit || 0}</div>
              <div className="text-[9px] font-bold text-vf-muted uppercase tracking-wider mt-0.5">PRs</div>
            </div>
          </div>

          {/* Exercise Breakdown */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-vf-dim uppercase tracking-wider">Exercise Breakdown</h3>
            {exerciseList.map((ex, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-vf-surface1/50 border border-white/[0.03]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-vf-workout/10 flex items-center justify-center">
                    <Dumbbell size={14} className="text-vf-workout" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-vf-text">{ex.name}</p>
                    <p className="text-[10px] text-vf-dim font-mono">{ex.sets} sets</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-vf-accent">{ex.volume.toLocaleString()} lb</span>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg font-display font-black text-sm uppercase tracking-[0.15em]"
          >
            Done
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function WorkoutScreen() {
  const navigate = useNavigate()
  const { currentWorkout, startWorkout, completeWorkout, addToast, workoutHistory, personalRecords, activeProgram } = useStore()
  const [showActive, setShowActive] = useState(false)
  const [showDemo, setShowDemo] = useState(null)
  const [workoutSummary, setWorkoutSummary] = useState(null)

  // Resume existing workout
  React.useEffect(() => {
    if (currentWorkout) setShowActive(true)
  }, [currentWorkout])

  // Today's program
  const todayProgram = activeProgram || useMemo(() => {
    const all = []
    Object.entries(programs).forEach(([, progs]) => {
      const list = Array.isArray(progs) ? progs : [progs]
      list.forEach(p => all.push(p))
    })
    return all.find(p => p.days?.length === 4) || all[0]
  }, [])

  const todayDayIndex = new Date().getDay()
  const todayDay = todayProgram?.days?.[todayDayIndex % (todayProgram?.days?.length || 1)]

  // Estimate duration
  const estimateDuration = (day) => {
    if (!day?.exercises) return 55
    const mins = day.exercises.reduce((sum, ex) => {
      const details = getExercise(ex.exerciseId)
      const sets = typeof ex.sets === 'number' ? ex.sets : 3
      const restTime = details?.type === 'compound' ? 90 : 60
      return sum + sets * (40 + restTime) / 60
    }, 0)
    return Math.round(mins)
  }

  const handleStartWorkout = () => {
    if (currentWorkout) {
      setShowActive(true)
      return
    }
    if (todayDay) {
      startWorkout(todayProgram.name, todayDay)
      setShowActive(true)
    }
  }

  const handleFinishWorkout = () => {
    const entry = completeWorkout()
    if (entry) {
      setWorkoutSummary(entry)
      addToast(`Workout complete! ${entry.totalVolume.toLocaleString()} lbs total volume`, 'success')
    }
    setShowActive(false)
  }

  const handleCancelWorkout = () => {
    setShowActive(false)
  }

  // Weekly volume chart data
  const volumeData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const now = new Date()
    const startOfWeek = new Date(now)
    startOfWeek.setDate(now.getDate() - now.getDay() + 1)
    startOfWeek.setHours(0, 0, 0, 0)

    return days.map((day, i) => {
      const dayStart = new Date(startOfWeek)
      dayStart.setDate(startOfWeek.getDate() + i)
      const dayEnd = new Date(dayStart)
      dayEnd.setDate(dayStart.getDate() + 1)

      const dayVolume = workoutHistory
        .filter(w => w.date >= dayStart.getTime() && w.date < dayEnd.getTime())
        .reduce((sum, w) => sum + (w.totalVolume || 0), 0)

      return { day, volume: dayVolume }
    })
  }, [workoutHistory])

  // Top PRs
  const topPRs = useMemo(() => {
    return Object.entries(personalRecords)
      .map(([id, pr]) => ({ id, ...pr, name: getExercise(id)?.name || id }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 5)
  }, [personalRecords])

  // Active workout takes over
  if (showActive && currentWorkout) {
    return (
      <ActiveWorkout
        workout={currentWorkout}
        onFinish={handleFinishWorkout}
        onCancel={handleCancelWorkout}
      />
    )
  }

  return (
    <motion.div
      className="space-y-4 pb-24"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-black text-vf-text">Workout</h1>
        <button onClick={() => navigate('/planner')} className="text-[11px] font-bold text-vf-accent flex items-center gap-0.5">
          Programs <ChevronRight size={14} />
        </button>
      </motion.div>

      {/* Today's Workout CTA */}
      <motion.div variants={staggerItem} className="crystal-card p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[50px]" style={{ background: 'rgba(224,122,95,0.08)' }} />
        <div className="relative z-10">
          <p className="text-[10px] font-bold text-vf-workout uppercase tracking-wider">{todayProgram?.name}</p>
          <h2 className="text-xl font-display font-bold text-vf-text mt-1">{todayDay?.name || 'Rest Day'}</h2>
          <div className="flex items-center gap-3 mt-2 text-[11px] text-vf-dim font-mono">
            <span className="flex items-center gap-1"><Dumbbell size={12} /> {todayDay?.exercises?.length || 0} exercises</span>
            <span className="flex items-center gap-1"><Clock size={12} /> ~{estimateDuration(todayDay)}m</span>
          </div>

          {/* Exercise preview with tap-to-demo */}
          {todayDay?.exercises?.slice(0, 3).map((ex, i) => {
            const exercise = getExercise(ex.exerciseId)
            if (!exercise) return null
            return (
              <button
                key={i}
                onClick={() => setShowDemo(exercise)}
                className="w-full flex items-center gap-3 mt-3 pt-3 border-t border-white/[0.04] text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-vf-surface2 border border-white/[0.04] overflow-hidden flex items-center justify-center shrink-0 relative group">
                  {exercise.imageId ? (
                    <>
                      <img
                        src={getExerciseImage(exercise.imageId, 0)}
                        alt={exercise.name}
                        className="w-full h-full object-cover"
                        onError={e => { e.target.style.display = 'none' }}
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-active:opacity-100 transition-opacity">
                        <Eye size={12} className="text-white" />
                      </div>
                    </>
                  ) : (
                    <Dumbbell size={14} className="text-vf-workout" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-vf-text truncate">{exercise.name}</p>
                  <p className="text-[10px] text-vf-dim font-mono">{ex.sets} x {ex.reps}</p>
                </div>
                <Eye size={14} className="text-vf-muted shrink-0" />
              </button>
            )
          })}

          {todayDay && (
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleStartWorkout}
              className="w-full mt-4 py-3.5 rounded-2xl bg-gradient-to-r from-vf-workout to-[#E8967E] text-white font-display font-black text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(224,122,95,0.25)]"
            >
              <Play size={16} fill="currentColor" /> {currentWorkout ? 'Resume Workout' : 'Start Workout'}
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Weekly Volume Chart */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={14} className="text-vf-accent" />
          <span className="text-xs font-bold text-vf-text">Weekly Volume</span>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={volumeData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#78716C', fontSize: 10 }} />
            <Tooltip
              cursor={{ fill: 'rgba(232,184,109,0.06)' }}
              contentStyle={{ backgroundColor: '#1C1917', border: '1px solid rgba(250,250,249,0.08)', borderRadius: '8px', fontSize: '10px' }}
            />
            <Bar dataKey="volume" fill="#E8B86D" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Personal Records */}
      <motion.div variants={staggerItem}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy size={14} className="text-vf-accent" />
            <span className="text-sm font-display font-bold text-vf-secondary">Personal Records</span>
          </div>
        </div>
        <div className="space-y-2">
          {topPRs.map(pr => (
            <button
              key={pr.id}
              onClick={() => {
                const ex = getExercise(pr.id)
                if (ex) setShowDemo(ex)
              }}
              className="w-full crystal-card p-3 flex items-center gap-3 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-vf-accent/10 flex items-center justify-center overflow-hidden shrink-0">
                {getExercise(pr.id)?.imageId ? (
                  <img
                    src={getExerciseImage(getExercise(pr.id).imageId, 0)}
                    alt={pr.name}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.style.display = 'none' }}
                  />
                ) : (
                  <Trophy size={14} className="text-vf-accent" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-vf-text truncate">{pr.name}</p>
                <p className="text-[10px] text-vf-dim">
                  {new Date(pr.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-mono font-bold text-vf-accent">{pr.weight} lbs</span>
                <span className="text-[10px] text-vf-dim block">x {pr.reps}</span>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Recent Sessions */}
      <motion.div variants={staggerItem}>
        <h3 className="text-sm font-display font-bold text-vf-secondary mb-3">Recent Sessions</h3>
        <div className="space-y-2">
          {workoutHistory.slice(0, 4).map(w => (
            <div key={w.id} className="crystal-card p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-vf-workout/10 flex items-center justify-center">
                <Dumbbell size={14} className="text-vf-workout" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-vf-text truncate">{w.dayName}</p>
                <p className="text-[10px] text-vf-dim">
                  {new Date(w.date).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}
                  {' · '}{Math.round(w.duration / 60000)}m · {w.totalVolume?.toLocaleString()} lbs
                </p>
              </div>
              {w.prsHit > 0 && (
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-vf-accent/15 text-vf-accent font-bold">
                  {w.prsHit} PR{w.prsHit > 1 ? 's' : ''}
                </span>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Exercise Demo Modal */}
      <AnimatePresence>
        {showDemo && (
          <ExerciseDemo exercise={showDemo} onClose={() => setShowDemo(null)} />
        )}
      </AnimatePresence>

      {/* Workout Summary Modal */}
      <AnimatePresence>
        {workoutSummary && (
          <WorkoutSummary entry={workoutSummary} onClose={() => setWorkoutSummary(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
