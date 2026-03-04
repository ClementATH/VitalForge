import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useSpring } from 'framer-motion'
import { useStore } from '../hooks/useStore'
import { programs, exercises, getExercise, muscleGroups } from '../data/exercises'
import ProgressRing from '../components/ProgressRing'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import {
  Play, Pause, Trophy, Lightbulb, Check, ChevronRight, ChevronDown,
  Minus, Plus, Timer, Award, Dumbbell, Cable, Cog, PersonStanding,
  Search, X, Flame, Target, TrendingUp, RotateCcw, Sparkles,
} from 'lucide-react'
import {
  staggerContainer, staggerItem, SPRING_SMOOTH, SPRING_SNAPPY,
  fadeSlideUp, scaleIn, generateConfetti, EXERCISE_IMAGE_BASE,
} from '../lib/animations'

function getEquipmentIcon(equipment) {
  switch (equipment) {
    case 'barbell': return Dumbbell
    case 'dumbbell': return Dumbbell
    case 'cable': return Cable
    case 'machine': return Cog
    default: return PersonStanding
  }
}

// ── Animated Number ──
function AnimNum({ value }) {
  const spring = useSpring(0, { stiffness: 80, damping: 20 })
  const [display, setDisplay] = useState(0)
  useEffect(() => { spring.set(typeof value === 'number' ? value : 0) }, [value, spring])
  useEffect(() => {
    const unsub = spring.on('change', v => setDisplay(Math.round(v)))
    return unsub
  }, [spring])
  return <>{display.toLocaleString()}</>
}

// ── Exercise Thumbnail ──
function ExerciseThumb({ imageId, size = 'md' }) {
  const [failed, setFailed] = useState(false)
  const sizeClasses = {
    sm: 'w-10 h-10 rounded-lg',
    md: 'w-14 h-14 rounded-xl',
    lg: 'w-20 h-20 rounded-2xl',
  }
  if (failed || !imageId) {
    return (
      <div className={`${sizeClasses[size]} bg-vf-elevated border border-vf-border/50 flex items-center justify-center shrink-0`}>
        <Dumbbell size={size === 'sm' ? 14 : size === 'lg' ? 24 : 18} className="text-vf-muted" />
      </div>
    )
  }
  return (
    <div className={`${sizeClasses[size]} exercise-thumb shrink-0`}>
      <img
        src={`${EXERCISE_IMAGE_BASE}${imageId}/images/0.jpg`}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

// ── Muscle Pill ──
function MusclePill({ name, primary }) {
  return (
    <span className={`pill-tag ${
      primary
        ? 'bg-vf-accent/12 text-vf-accent border border-vf-accent/20'
        : 'bg-vf-elevated text-vf-muted border border-vf-border/30'
    }`}>
      {name}
    </span>
  )
}

// ── Workout Timer ──
function WorkoutTimer({ startedAt }) {
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setElapsed(Date.now() - startedAt), 1000)
    return () => clearInterval(id)
  }, [startedAt])
  const min = Math.floor(elapsed / 60000)
  const sec = Math.floor((elapsed % 60000) / 1000)
  return <>{min}:{sec.toString().padStart(2, '0')}</>
}

// ── Rest Timer ──
function RestTimer({ totalSeconds, onComplete, onSkip }) {
  const [remaining, setRemaining] = useState(totalSeconds)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || remaining <= 0) return
    const id = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(id)
          try { navigator.vibrate?.(200) } catch (e) { /* ignore */ }
          onComplete()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [paused, remaining, onComplete])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      className="glass-card-elevated p-4 border border-vf-accent/20 accent-glow"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ProgressRing value={remaining} max={totalSeconds} size={52} strokeWidth={4}>
            <span className="text-sm font-mono font-bold text-vf-accent">{remaining}s</span>
          </ProgressRing>
          <div>
            <div className="text-sm font-display font-bold text-vf-text">Rest Timer</div>
            <div className="text-xs text-vf-dim">Next set in {remaining}s</div>
          </div>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setPaused(!paused)}
            className="w-10 h-10 rounded-xl bg-vf-elevated border border-vf-border flex items-center justify-center text-vf-text"
            aria-label={paused ? 'Resume' : 'Pause'}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onSkip}
            className="px-4 h-10 rounded-xl bg-vf-accent/10 border border-vf-accent/20 text-xs font-bold text-vf-accent"
          >
            Skip
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

// ── PR Celebration ──
function PRCelebration({ lastPR, onDismiss }) {
  const ex = getExercise(lastPR.exerciseId)
  const confetti = generateConfetti(20)
  useEffect(() => {
    const id = setTimeout(onDismiss, 3500)
    return () => clearTimeout(id)
  }, [onDismiss])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onDismiss}
    >
      {/* Confetti */}
      {confetti.map(p => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
            width: p.shape === 'circle' ? 8 : 6,
            height: p.shape === 'circle' ? 8 : 10,
            borderRadius: p.shape === 'circle' ? '50%' : 2,
            background: p.color,
          }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: p.y, scale: p.scale, opacity: 0, rotate: p.rotate }}
          transition={{ duration: 1.5, delay: p.delay, ease: 'easeOut' }}
        />
      ))}

      <motion.div
        className="text-center relative z-10"
        initial={{ scale: 0.5, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        <motion.div
          className="w-20 h-20 rounded-3xl bg-gradient-to-br from-vf-gold/30 to-orange-500/20 border border-vf-gold/30 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-vf-gold/20"
          animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
        >
          <Trophy size={40} className="text-vf-gold" />
        </motion.div>
        <div className="text-3xl font-display font-black gradient-text-gold mb-2">NEW PR!</div>
        <div className="text-lg font-display font-bold text-vf-text">{ex?.name}</div>
        <div className="text-3xl font-mono font-black text-vf-accent mt-2">{lastPR.weight} lbs</div>
        {lastPR.previousBest > 0 && (
          <div className="text-sm text-vf-dim mt-1 font-mono">
            Previous: {lastPR.previousBest} lbs <span className="text-vf-accent">(+{lastPR.weight - lastPR.previousBest})</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

// ── Workout Summary ──
function WorkoutSummary({ data, onClose }) {
  const min = Math.floor(data.duration / 60000)
  const stats = [
    { label: 'Duration', value: `${min} min`, color: 'text-vf-accent' },
    { label: 'Volume', value: data.totalVolume.toLocaleString(), color: 'text-vf-blue' },
    { label: 'Exercises', value: data.exercisesCompleted, color: 'text-vf-purple' },
    { label: 'PRs Hit', value: data.prsHit, color: 'text-vf-gold' },
  ]

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={staggerItem} className="glass-card-elevated p-6 accent-glow text-center">
        <motion.div
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-vf-accent/20 to-vf-accent/5 border border-vf-accent/20 flex items-center justify-center mx-auto mb-3"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10, delay: 0.2 }}
        >
          <Check size={32} className="text-vf-accent" />
        </motion.div>
        <h2 className="text-xl font-display font-black text-vf-text mb-1">Workout Complete!</h2>
        <p className="text-sm text-vf-dim">{data.dayName}</p>

        <div className="grid grid-cols-2 gap-3 mt-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="glass-card p-3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1, ...SPRING_SMOOTH }}
            >
              <div className={`text-2xl font-mono font-black ${s.color}`}>
                <AnimNum value={typeof s.value === 'number' ? s.value : parseInt(s.value)} />
                {typeof s.value === 'string' && s.value.replace(/[\d,]/g, '')}
              </div>
              <div className="text-[10px] text-vf-muted uppercase font-bold tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onClose}
          className="mt-5 w-full py-4 rounded-2xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg font-display font-black text-sm uppercase tracking-widest"
        >
          Done
        </motion.button>
      </motion.div>
      <div className="h-24" />
    </motion.div>
  )
}

// ── Active Exercise Row ──
function ActiveExerciseRow({ exercise, exerciseIndex, onSetComplete }) {
  const { logWorkoutSet, personalRecords } = useStore()
  const ex = getExercise(exercise.exerciseId)
  if (!ex) return null

  const pr = personalRecords[exercise.exerciseId]
  const isCompound = ex.type === 'compound'
  const completedSets = exercise.sets.filter(s => s.completed).length

  const handleToggle = (setIndex) => {
    const s = exercise.sets[setIndex]
    const newCompleted = !s.completed
    logWorkoutSet(exerciseIndex, setIndex, {
      weight: s.weight,
      reps: s.reps,
      completed: newCompleted,
    })
    if (newCompleted) onSetComplete(isCompound)
  }

  const handleWeightChange = (setIndex, delta) => {
    const s = exercise.sets[setIndex]
    logWorkoutSet(exerciseIndex, setIndex, { weight: Math.min(999, Math.max(0, s.weight + delta)) })
  }

  return (
    <motion.div
      variants={staggerItem}
      className="glass-card overflow-hidden"
    >
      {/* Exercise header with image */}
      <div className="p-4 flex items-start gap-3">
        <ExerciseThumb imageId={ex.imageId} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-display font-bold text-vf-text truncate">{ex.name}</h4>
          </div>
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            <MusclePill name={ex.muscle} primary />
            <span className={`pill-tag ${
              isCompound ? 'bg-vf-purple/10 text-vf-purple border border-vf-purple/20' : 'bg-vf-blue/10 text-vf-blue border border-vf-blue/20'
            }`}>
              {ex.type}
            </span>
            {pr && (
              <span className="pill-tag bg-vf-gold/10 text-vf-gold border border-vf-gold/20">
                PR: {pr.weight}lbs
              </span>
            )}
          </div>
          {/* Progress indicator */}
          <div className="flex gap-1 mt-2">
            {exercise.sets.map((s, i) => (
              <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${
                s.completed ? 'bg-vf-accent' : 'bg-vf-elevated'
              }`} />
            ))}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-sm font-mono font-bold text-vf-accent">{completedSets}/{exercise.sets.length}</div>
          <div className="text-[8px] text-vf-muted uppercase">Sets</div>
        </div>
      </div>

      {/* Set logging grid */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-[32px_1fr_1fr_40px] gap-2 text-[10px] font-semibold text-vf-muted uppercase tracking-wider px-1 mb-1">
          <span>Set</span>
          <span>Weight</span>
          <span>Reps</span>
          <span className="text-center"><Check size={10} /></span>
        </div>
        {exercise.sets.map((s, si) => (
          <motion.div
            key={si}
            className={`grid grid-cols-[32px_1fr_1fr_40px] gap-2 items-center py-2 px-1 rounded-lg transition-all ${
              s.completed ? 'bg-vf-accent/8' : ''
            }`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: si * 0.05, ...SPRING_SMOOTH }}
          >
            <span className={`text-xs font-mono font-bold text-center ${s.completed ? 'text-vf-accent' : 'text-vf-dim'}`}>
              {si + 1}
            </span>
            <div className="flex items-center gap-1">
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => handleWeightChange(si, -5)}
                className="w-6 h-6 rounded bg-vf-elevated text-vf-dim text-xs flex items-center justify-center" aria-label="Decrease weight">
                <Minus size={12} />
              </motion.button>
              <span className="text-xs text-vf-text font-mono font-semibold flex-1 text-center">{s.weight}</span>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => handleWeightChange(si, 5)}
                className="w-6 h-6 rounded bg-vf-elevated text-vf-dim text-xs flex items-center justify-center" aria-label="Increase weight">
                <Plus size={12} />
              </motion.button>
            </div>
            <span className="text-xs text-vf-text font-mono font-semibold text-center">{exercise.targetReps}</span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => handleToggle(si)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center mx-auto transition-all ${
                s.completed
                  ? 'bg-vf-accent text-vf-bg shadow-sm shadow-vf-accent/20'
                  : 'bg-vf-elevated border border-vf-border text-vf-muted'
              }`}
              aria-label={`${s.completed ? 'Unmark' : 'Mark'} set ${si + 1}`}
            >
              {s.completed && <Check size={14} />}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// ── Program Exercise Preview ──
function ExercisePreviewCard({ exerciseData, index, expanded, onToggle }) {
  const ex = getExercise(exerciseData.exerciseId)
  if (!ex) return null

  return (
    <motion.div
      variants={staggerItem}
      className="glass-card overflow-hidden card-hover"
    >
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={onToggle}
        className="w-full p-3 flex items-center gap-3 text-left"
      >
        <ExerciseThumb imageId={ex.imageId} size="md" />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-display font-bold text-vf-text truncate">{ex.name}</h4>
          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            <MusclePill name={ex.muscle} primary />
            {ex.secondary.slice(0, 2).map(m => (
              <MusclePill key={m} name={m} />
            ))}
          </div>
          <div className="text-xs text-vf-dim font-mono mt-1.5">
            {exerciseData.sets} sets × {exerciseData.reps} {exerciseData.weight > 0 ? `@ ${exerciseData.weight} lbs` : ''}
          </div>
        </div>
        <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={SPRING_SNAPPY}>
          <ChevronDown size={16} className="text-vf-dim" />
        </motion.div>
      </motion.button>

      {/* Expandable tip */}
      <AnimatePresence>
        {expanded && ex.tips[0] && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 space-y-2">
              {ex.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2 px-3 py-2 rounded-lg bg-vf-accent/5 border border-vf-accent/10">
                  <Lightbulb size={12} className="text-vf-accent mt-0.5 shrink-0" />
                  <span className="text-[11px] text-vf-dim leading-snug">{tip}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-2">
                <span className="text-[10px] text-vf-muted">Equipment:</span>
                <span className="pill-tag bg-vf-elevated text-vf-dim border border-vf-border/30 capitalize">{ex.equipment}</span>
                <span className="pill-tag bg-vf-elevated text-vf-dim border border-vf-border/30 capitalize">{ex.type}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Main WorkoutScreen ──
export default function WorkoutScreen() {
  const { currentWorkout, startWorkout, completeWorkout, lastPR, clearLastPR, addToast } = useStore()
  const [selectedDays, setSelectedDays] = useState(4)
  const [programIndex, setProgramIndex] = useState(0)
  const [activeDay, setActiveDay] = useState(0)
  const [view, setView] = useState('program')
  const [searchQuery, setSearchQuery] = useState('')
  const [muscleFilter, setMuscleFilter] = useState('All')
  const [restTimer, setRestTimer] = useState(null)
  const [summary, setSummary] = useState(null)
  const [expandedExercise, setExpandedExercise] = useState(null)

  const availablePrograms = programs[selectedDays] || []
  const program = availablePrograms[programIndex]

  useEffect(() => {
    if (currentWorkout && view === 'program') setView('active')
  }, [currentWorkout])

  // Reset program index when day count changes
  useEffect(() => {
    setProgramIndex(0)
    setActiveDay(0)
  }, [selectedDays])

  const handleStartWorkout = () => {
    if (!program) return
    const day = program.days[activeDay]
    startWorkout(program.name, day)
    setView('active')
  }

  const handleFinishWorkout = () => {
    const result = completeWorkout()
    if (result) {
      setSummary(result)
      addToast('Workout complete!')
    }
    setView('program')
  }

  const handleSetComplete = useCallback((isCompound) => {
    setRestTimer({ total: isCompound ? 90 : 60 })
  }, [])

  const clearRest = useCallback(() => setRestTimer(null), [])

  // Library filtering
  const filterGroups = ['All', 'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Quads', 'Hamstrings', 'Glutes', 'Core']

  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = searchQuery.length < 2 || ex.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesMuscle = muscleFilter === 'All' || ex.muscle === muscleFilter
    return matchesSearch && matchesMuscle
  })

  // Views
  const viewTabs = currentWorkout
    ? ['active', 'library']
    : ['program', 'library', 'progress']

  if (lastPR) {
    return <PRCelebration lastPR={lastPR} onDismiss={clearLastPR} />
  }

  if (summary) {
    return <WorkoutSummary data={summary} onClose={() => setSummary(null)} />
  }

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-xl font-display font-black text-vf-text">Workout</h1>
        <div className="flex gap-1.5">
          {viewTabs.map(v => (
            <motion.button
              key={v}
              whileTap={{ scale: 0.92 }}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                view === v
                  ? 'bg-vf-accent text-vf-bg'
                  : 'bg-vf-card border border-vf-border text-vf-dim'
              }`}
            >
              {v}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* ── Active Workout ── */}
        {view === 'active' && currentWorkout && (
          <motion.div
            key="active"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3"
          >
            {/* Active header */}
            <div className="glass-card-elevated p-4 flex items-center justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-vf-accent to-vf-accentBr" />
              <div>
                <div className="text-lg font-display font-bold text-vf-text">{currentWorkout.dayName}</div>
                <div className="text-xs text-vf-dim">{currentWorkout.programName}</div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1.5 justify-end">
                  <Timer size={14} className="text-vf-accent" />
                  <span className="text-2xl font-mono font-bold text-vf-accent">
                    <WorkoutTimer startedAt={currentWorkout.startedAt} />
                  </span>
                </div>
                <div className="text-[9px] text-vf-muted uppercase font-bold">Duration</div>
              </div>
            </div>

            {/* Overall progress */}
            {(() => {
              const totalSets = currentWorkout.exercises.reduce((s, e) => s + e.sets.length, 0)
              const completedSets = currentWorkout.exercises.reduce((s, e) => s + e.sets.filter(set => set.completed).length, 0)
              const pct = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0
              return (
                <div className="flex items-center gap-3 px-1">
                  <div className="flex-1 h-2 rounded-full bg-vf-elevated overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-vf-accent to-vf-accentBr"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <span className="text-xs font-mono text-vf-accent font-bold">{pct}%</span>
                </div>
              )
            })()}

            <AnimatePresence>
              {restTimer && (
                <RestTimer
                  totalSeconds={restTimer.total}
                  onComplete={clearRest}
                  onSkip={clearRest}
                />
              )}
            </AnimatePresence>

            <motion.div className="space-y-3" variants={staggerContainer} initial="initial" animate="animate">
              {currentWorkout.exercises.map((ex, ei) => (
                <ActiveExerciseRow
                  key={ei}
                  exercise={ex}
                  exerciseIndex={ei}
                  onSetComplete={handleSetComplete}
                />
              ))}
            </motion.div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleFinishWorkout}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-vf-warn to-vf-danger text-white font-display font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Check size={18} />
              Finish Workout
            </motion.button>
          </motion.div>
        )}

        {/* ── Program View ── */}
        {view === 'program' && (
          <motion.div
            key="program"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Day count selector */}
            <motion.div variants={staggerItem} className="glass-card-elevated p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-xs font-bold text-vf-dim uppercase tracking-wider">Training Split</span>
                  <p className="text-[10px] text-vf-muted mt-0.5">Select your weekly training frequency</p>
                </div>
                <div className="flex gap-1.5">
                  {[3, 4, 5, 6].map(d => (
                    <motion.button
                      key={d}
                      whileTap={{ scale: 0.88 }}
                      onClick={() => setSelectedDays(d)}
                      className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                        selectedDays === d
                          ? 'bg-gradient-to-br from-vf-accent to-vf-accentBr text-vf-bg shadow-md shadow-vf-accent/20'
                          : 'bg-vf-elevated text-vf-dim border border-vf-border'
                      }`}
                    >
                      {d}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Program selector (if multiple programs) */}
              {availablePrograms.length > 1 && (
                <div className="flex gap-2 pt-3 border-t border-vf-border/30">
                  {availablePrograms.map((p, i) => (
                    <motion.button
                      key={i}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => { setProgramIndex(i); setActiveDay(0) }}
                      className={`flex-1 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-center ${
                        programIndex === i
                          ? 'bg-vf-accent/10 border border-vf-accent/30 text-vf-accent'
                          : 'bg-vf-bg border border-vf-border/40 text-vf-dim'
                      }`}
                    >
                      {p.name}
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Program card */}
            {program && (
              <motion.div variants={staggerItem} className="glass-card p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-vf-accent via-vf-purple to-vf-blue opacity-50" />
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-display font-black text-vf-text">{program.name}</h3>
                    </div>
                    <p className="text-xs text-vf-dim leading-relaxed max-w-[280px]">{program.desc}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-vf-accent/10 to-vf-purple/10 border border-vf-accent/10 flex items-center justify-center shrink-0">
                    <Target size={20} className="text-vf-accent" />
                  </div>
                </div>
                <div className="flex gap-1.5 mt-3 flex-wrap">
                  {program.tags.map(tag => (
                    <span key={tag} className="pill-tag bg-vf-accent/10 text-vf-accent border border-vf-accent/20">
                      {tag}
                    </span>
                  ))}
                  <span className="pill-tag bg-vf-purple/10 text-vf-purple border border-vf-purple/20">
                    {program.type}
                  </span>
                </div>
              </motion.div>
            )}

            {/* Day tabs */}
            {program && (
              <motion.div variants={staggerItem} className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                {program.days.map((day, i) => (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => { setActiveDay(i); setExpandedExercise(null) }}
                    className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-bold transition-all relative ${
                      activeDay === i
                        ? 'bg-vf-accent text-vf-bg shadow-sm shadow-vf-accent/20'
                        : 'bg-vf-card border border-vf-border text-vf-dim'
                    }`}
                  >
                    <div className="text-[10px] opacity-60 mb-0.5">Day {i + 1}</div>
                    <div className="whitespace-nowrap">{day.name.split(' — ')[0]}</div>
                  </motion.button>
                ))}
              </motion.div>
            )}

            {/* Exercise list */}
            {program && (
              <motion.div className="space-y-2" variants={staggerContainer} initial="initial" animate="animate" key={`${selectedDays}-${programIndex}-${activeDay}`}>
                {/* Day header */}
                <motion.div variants={staggerItem} className="flex items-center justify-between px-1">
                  <div>
                    <h4 className="text-sm font-display font-bold text-vf-text">{program.days[activeDay].name}</h4>
                    <p className="text-[10px] text-vf-muted">{program.days[activeDay].exercises.length} exercises</p>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-vf-dim">
                    <Flame size={12} className="text-vf-warn" />
                    ~{program.days[activeDay].exercises.length * 10} min
                  </div>
                </motion.div>

                {program.days[activeDay].exercises.map((ex, i) => (
                  <ExercisePreviewCard
                    key={ex.exerciseId}
                    exerciseData={ex}
                    index={i}
                    expanded={expandedExercise === i}
                    onToggle={() => setExpandedExercise(expandedExercise === i ? null : i)}
                  />
                ))}

                <motion.button
                  variants={staggerItem}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleStartWorkout}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg font-display font-black text-sm uppercase tracking-widest accent-glow flex items-center justify-center gap-2"
                >
                  <Dumbbell size={18} />
                  Start {program.days[activeDay].name.split(' — ')[0]}
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ── Library View ── */}
        {view === 'library' && (
          <motion.div
            key="library"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3"
          >
            {/* Search */}
            <div className="glass-card p-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-vf-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 90+ exercises..."
                  className="w-full bg-vf-bg border border-vf-border rounded-xl pl-10 pr-4 py-3 text-sm text-vf-text placeholder-vf-muted focus:outline-none focus:border-vf-accent/50 transition-all"
                  aria-label="Search exercises"
                />
                {searchQuery && (
                  <motion.button
                    whileTap={{ scale: 0.85 }}
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-vf-muted"
                  >
                    <X size={16} />
                  </motion.button>
                )}
              </div>
            </div>

            {/* Muscle filter pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
              {filterGroups.map(g => (
                <motion.button
                  key={g}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setMuscleFilter(g)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-[10px] font-semibold transition-all ${
                    muscleFilter === g
                      ? 'bg-vf-accent text-vf-bg'
                      : 'bg-vf-card border border-vf-border text-vf-dim'
                  }`}
                >
                  {g}
                </motion.button>
              ))}
            </div>

            <div className="text-xs text-vf-muted px-1 flex items-center gap-2">
              <Dumbbell size={12} />
              {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''}
            </div>

            {/* Exercise grid */}
            <motion.div className="space-y-2" variants={staggerContainer} initial="initial" animate="animate" key={muscleFilter}>
              {filteredExercises.map(ex => (
                <motion.div key={ex.id} variants={staggerItem} className="glass-card p-3 flex items-center gap-3 card-hover press-feedback">
                  <ExerciseThumb imageId={ex.imageId} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-vf-text truncate">{ex.name}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <MusclePill name={ex.muscle} primary />
                      <span className="text-[10px] text-vf-muted capitalize">{ex.equipment}</span>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-vf-muted shrink-0" />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* ── Progress View ── */}
        {view === 'progress' && (
          <motion.div
            key="progress"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <ProgressView />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-24" />
    </motion.div>
  )
}

// ── Progress Charts ──
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card p-2 text-[10px] border border-vf-border">
      <div className="font-bold text-vf-text mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }} className="font-mono">{p.name}: {p.value}</div>
      ))}
    </div>
  )
}

function ProgressView() {
  const { workoutHistory, personalRecords } = useStore()

  const keyLifts = ['bench_press', 'squat', 'deadlift', 'ohp']
  const estimate1RM = (weight, reps) => Math.round(weight * (1 + reps / 30))

  const oneRMData = workoutHistory
    .slice()
    .reverse()
    .map(w => {
      const entry = { date: new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }
      w.exercises.forEach(ex => {
        if (keyLifts.includes(ex.exerciseId)) {
          const bestSet = ex.sets.filter(s => s.completed).reduce(
            (best, s) => (s.weight > (best?.weight || 0) ? s : best), null
          )
          if (bestSet) {
            entry[ex.exerciseId] = estimate1RM(bestSet.weight, bestSet.reps)
          }
        }
      })
      return entry
    })

  const volumeData = workoutHistory
    .slice(0, 10)
    .reverse()
    .map(w => ({
      date: new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      volume: Math.round(w.totalVolume / 1000),
    }))

  const liftColors = { bench_press: '#00E5A0', squat: '#3B82F6', deadlift: '#F59E0B', ohp: '#8B5CF6' }
  const liftNames = { bench_press: 'Bench', squat: 'Squat', deadlift: 'Deadlift', ohp: 'OHP' }

  return (
    <motion.div className="space-y-4" variants={staggerContainer} initial="initial" animate="animate">
      <motion.div variants={staggerItem} className="glass-card p-5">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp size={14} className="text-vf-accent" />
          <h3 className="text-sm font-display font-bold text-vf-text">Estimated 1RM Over Time</h3>
        </div>
        <p className="text-[10px] text-vf-muted mb-4">Epley formula: weight × (1 + reps/30)</p>
        {oneRMData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={oneRMData}>
                <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#55556A' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: '#55556A' }} axisLine={false} tickLine={false} width={35} />
                <Tooltip content={<ChartTooltip />} cursor={false} />
                {keyLifts.map(lift => (
                  <Line
                    key={lift}
                    type="monotone"
                    dataKey={lift}
                    name={liftNames[lift]}
                    stroke={liftColors[lift]}
                    strokeWidth={2}
                    dot={{ r: 4, fill: liftColors[lift] }}
                    connectNulls
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-3 mt-3 flex-wrap">
              {keyLifts.map(lift => (
                <div key={lift} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: liftColors[lift] }} />
                  <span className="text-[10px] text-vf-dim">{liftNames[lift]}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-vf-muted text-sm">Complete workouts to see progress charts</div>
        )}
      </motion.div>

      <motion.div variants={staggerItem} className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Flame size={14} className="text-vf-warn" />
          <h3 className="text-sm font-display font-bold text-vf-text">Training Volume (×1000 lbs)</h3>
        </div>
        {volumeData.length > 0 ? (
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={volumeData}>
              <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#55556A' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: '#55556A' }} axisLine={false} tickLine={false} width={30} />
              <Tooltip content={<ChartTooltip />} cursor={false} />
              <Bar dataKey="volume" name="Volume (K lbs)" fill="#00E5A0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-8 text-vf-muted text-sm">Complete workouts to see volume data</div>
        )}
      </motion.div>

      {/* Personal Records */}
      <motion.div variants={staggerItem} className="glass-card p-4">
        <div className="flex items-center gap-2 mb-3">
          <Award size={16} className="text-vf-gold" />
          <h3 className="text-sm font-display font-bold text-vf-text">Personal Records</h3>
        </div>
        <div className="space-y-2">
          {Object.entries(personalRecords).map(([exId, pr]) => {
            const ex = getExercise(exId)
            if (!ex) return null
            return (
              <div key={exId} className="flex items-center gap-3 py-2 border-b border-vf-border/30 last:border-0">
                <ExerciseThumb imageId={ex.imageId} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-vf-text truncate">{ex.name}</div>
                  <div className="text-[10px] text-vf-muted">
                    {new Date(pr.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono font-bold text-vf-gold">{pr.weight} lbs</div>
                  <div className="text-[10px] text-vf-muted">1RM: {estimate1RM(pr.weight, pr.reps)}</div>
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}
