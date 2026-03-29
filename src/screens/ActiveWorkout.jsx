import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Play, Trophy, Dumbbell, ArrowRight, ChevronLeft, Eye, Minus, Plus } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import ProgressRing from '../components/ProgressRing'
import ExerciseDemo from '../components/ExerciseDemo'
import { getExercise } from '../data/exercises'
import { getExerciseImage, generateConfetti } from '../lib/animations'

// ── Rest Timer Overlay ──
function RestTimer({ totalSeconds, onComplete, onSkip }) {
  const [remaining, setRemaining] = useState(totalSeconds)

  useEffect(() => {
    if (remaining <= 0) return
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
  }, [remaining, onComplete])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onSkip}
    >
      <div className="text-center" onClick={(e) => e.stopPropagation()}>
        <div className="text-vf-muted text-xs font-bold uppercase tracking-widest mb-4">Tap anywhere to skip</div>
        <div className="relative inline-flex items-center justify-center" onClick={onSkip}>
          <ProgressRing
            value={remaining}
            max={totalSeconds}
            size={160}
            strokeWidth={8}
            color={remaining < 10 ? '#E07070' : remaining < 30 ? '#F0B060' : '#E8B86D'}
            bgColor="#292524"
          >
            <div className="text-5xl font-mono font-black text-white">
              {Math.floor(remaining / 60)}:{(remaining % 60).toString().padStart(2, '0')}
            </div>
          </ProgressRing>
        </div>
        <div className="mt-6 flex items-center justify-center gap-6">
          <button className="w-12 h-12 rounded-full bg-vf-surface3 text-vf-text font-bold text-sm" onClick={() => setRemaining(r => Math.max(0, r - 15))}>-15</button>
          <button className="w-12 h-12 rounded-full bg-vf-surface3 text-vf-text font-bold text-sm" onClick={() => setRemaining(r => r + 15)}>+15</button>
        </div>
      </div>
    </motion.div>
  )
}

// ── PR Celebration Overlay ──
function PRCelebration({ pr, onDismiss }) {
  const confetti = generateConfetti(30)
  const exercise = getExercise(pr.exerciseId)

  useEffect(() => {
    try { navigator.vibrate?.([100, 50, 100, 50, 200]) } catch (e) { /* */ }
    const timer = setTimeout(onDismiss, 3500)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onDismiss}
    >
      {/* Confetti particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {confetti.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              top: '60%',
            }}
            initial={{ y: 0, opacity: 1, rotate: 0 }}
            animate={{
              y: -400 - Math.random() * 200,
              x: (Math.random() - 0.5) * 200,
              opacity: 0,
              rotate: p.rotation,
            }}
            transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
          />
        ))}
      </div>

      {/* PR Card */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
        className="crystal-card-elevated p-6 text-center max-w-[280px] mx-auto relative overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-vf-accent/10 to-transparent" />
        <div className="relative z-10">
          <motion.div
            initial={{ rotate: -20, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.4 }}
          >
            <Trophy size={48} className="text-vf-accent mx-auto mb-3" />
          </motion.div>
          <h3 className="text-xl font-display font-black text-vf-text uppercase tracking-wider">New PR!</h3>
          <p className="text-sm text-vf-secondary mt-2 font-medium">{exercise?.name || 'Exercise'}</p>
          <div className="flex items-center justify-center gap-3 mt-3">
            {pr.previousBest > 0 && (
              <span className="text-sm text-vf-dim line-through font-mono">{pr.previousBest} lb</span>
            )}
            <motion.span
              className="text-3xl font-mono font-black text-vf-accent"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.6 }}
            >
              {pr.weight} lb
            </motion.span>
          </div>
          <p className="text-xs text-vf-muted mt-2">
            {pr.previousBest > 0
              ? `+${pr.weight - pr.previousBest} lbs improvement!`
              : 'First recorded PR!'}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ── Live Workout Timer ──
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

// ── Editable Set Row ──
function SetRow({ set, index, previousWeight, isCompound, onComplete, onUpdate }) {
  const [editWeight, setEditWeight] = useState(set.weight)
  const [editReps, setEditReps] = useState(set.reps)

  useEffect(() => {
    setEditWeight(set.weight)
    setEditReps(set.reps)
  }, [set.weight, set.reps])

  const adjustWeight = (delta) => {
    const newW = Math.max(0, (Number(editWeight) || 0) + delta)
    setEditWeight(newW)
    onUpdate({ weight: newW, reps: Number(editReps) || 0 })
  }

  const adjustReps = (delta) => {
    const newR = Math.max(0, (Number(editReps) || 0) + delta)
    setEditReps(newR)
    onUpdate({ weight: Number(editWeight) || 0, reps: newR })
  }

  const isCompleted = set.completed

  return (
    <div className={`rounded-xl transition-all ${
      isCompleted
        ? 'bg-vf-setDoneBg border border-vf-setDoneBorder'
        : 'bg-vf-surface2 border border-white/[0.04]'
    }`}>
      <div className="flex items-center justify-between px-3 pt-2">
        <span className="text-[10px] font-bold text-vf-muted uppercase tracking-wider">Set {index + 1}</span>
        {previousWeight && !isCompleted && (
          <span className="text-[9px] text-vf-dim font-mono">prev: {previousWeight.weight}lb x{previousWeight.reps}</span>
        )}
      </div>

      <div className="grid grid-cols-[1fr_1fr_52px] gap-1 p-2 pt-1">
        {/* Weight */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => adjustWeight(isCompound ? -5 : -2.5)}
            className="w-7 h-7 rounded-lg bg-vf-surface3 flex items-center justify-center text-vf-dim shrink-0"
          >
            <Minus size={12} />
          </button>
          <div className="flex-1 text-center">
            <input
              type="number"
              inputMode="decimal"
              value={editWeight}
              onChange={e => {
                setEditWeight(e.target.value)
                onUpdate({ weight: Number(e.target.value) || 0, reps: Number(editReps) || 0 })
              }}
              className={`w-full text-center bg-transparent text-lg font-mono font-bold outline-none ${isCompleted ? 'text-vf-setDone' : 'text-vf-text'}`}
              style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
            />
            <span className="text-[9px] text-vf-muted block -mt-0.5">lb</span>
          </div>
          <button
            onClick={() => adjustWeight(isCompound ? 5 : 2.5)}
            className="w-7 h-7 rounded-lg bg-vf-surface3 flex items-center justify-center text-vf-dim shrink-0"
          >
            <Plus size={12} />
          </button>
        </div>

        {/* Reps */}
        <div className="flex items-center gap-1 border-l border-white/[0.04] pl-1">
          <button
            onClick={() => adjustReps(-1)}
            className="w-7 h-7 rounded-lg bg-vf-surface3 flex items-center justify-center text-vf-dim shrink-0"
          >
            <Minus size={12} />
          </button>
          <div className="flex-1 text-center">
            <input
              type="number"
              inputMode="numeric"
              value={editReps}
              onChange={e => {
                setEditReps(e.target.value)
                onUpdate({ weight: Number(editWeight) || 0, reps: Number(e.target.value) || 0 })
              }}
              className={`w-full text-center bg-transparent text-lg font-mono font-bold outline-none ${isCompleted ? 'text-vf-setDone' : 'text-vf-text'}`}
              style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
            />
            <span className="text-[9px] text-vf-muted block -mt-0.5">reps</span>
          </div>
          <button
            onClick={() => adjustReps(1)}
            className="w-7 h-7 rounded-lg bg-vf-surface3 flex items-center justify-center text-vf-dim shrink-0"
          >
            <Plus size={12} />
          </button>
        </div>

        {/* Complete button */}
        <div className="flex items-center justify-center">
          <button
            onClick={onComplete}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-vf-setDone text-vf-bg'
                : 'bg-vf-surface3 text-vf-dim'
            }`}
          >
            {isCompleted ? <Check size={18} /> : <Play size={16} className="ml-0.5" />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ActiveWorkout({ workout, onFinish, onCancel }) {
  const { logWorkoutSet, personalRecords, lastPR, clearLastPR, getPreviousWeight } = useStore()
  const [restTimer, setRestTimer] = useState(null)
  const [activeExIndex, setActiveExIndex] = useState(0)
  const [showDemo, setShowDemo] = useState(null)
  const [showPR, setShowPR] = useState(null)

  // Watch for new PRs
  useEffect(() => {
    if (lastPR) {
      setShowPR(lastPR)
    }
  }, [lastPR])

  const handleDismissPR = useCallback(() => {
    setShowPR(null)
    clearLastPR()
  }, [clearLastPR])

  const handleSetComplete = useCallback((exerciseIndex, setIndex, isCompound) => {
    const currentSet = workout.exercises[exerciseIndex].sets[setIndex]
    logWorkoutSet(exerciseIndex, setIndex, {
      ...currentSet,
      completed: !currentSet.completed,
    })
    if (!currentSet.completed) {
      try { navigator.vibrate?.(10) } catch (e) { /* */ }
      setRestTimer(isCompound ? 90 : 60)
    }
  }, [workout, logWorkoutSet])

  const handleUpdateSet = useCallback((exerciseIndex, setIndex, data) => {
    logWorkoutSet(exerciseIndex, setIndex, data)
  }, [logWorkoutSet])

  const activeExercise = workout.exercises[activeExIndex]
  const exDetails = getExercise(activeExercise?.exerciseId)
  const previousWeight = getPreviousWeight(activeExercise?.exerciseId)

  // Calculate running stats
  const totalVolume = workout.exercises.reduce((acc, ex) => {
    return acc + ex.sets.filter(s => s.completed).reduce((sAcc, s) => sAcc + ((s.weight || 0) * (parseInt(s.reps) || 0)), 0)
  }, 0)

  const completedSets = workout.exercises.reduce((acc, ex) => {
    return acc + ex.sets.filter(s => s.completed).length
  }, 0)

  const totalSets = workout.exercises.reduce((acc, ex) => acc + ex.sets.length, 0)

  const pr = personalRecords[activeExercise?.exerciseId]

  if (!activeExercise || !exDetails) return null

  return (
    <motion.div className="fixed inset-0 z-40 bg-vf-bg flex flex-col" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}>

      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-vf-surface1 border-b border-white/[0.04]">
        <button onClick={onCancel} className="text-vf-danger text-sm font-bold uppercase tracking-wider">Exit</button>
        <div className="text-xs font-bold text-vf-muted uppercase tracking-widest">
          {activeExIndex + 1} / {workout.exercises.length}
        </div>
        <button
          onClick={() => setShowDemo(exDetails)}
          className="text-vf-accent text-sm font-bold uppercase tracking-wider flex items-center gap-1"
        >
          <Eye size={14} /> Demo
        </button>
      </div>

      {/* Live Stats Row */}
      <div className="flex justify-between px-6 py-3 bg-vf-surface1/50 border-b border-white/[0.04]">
        <div className="text-center">
          <div className="text-sm font-mono font-bold text-vf-text"><WorkoutTimer startedAt={workout.startedAt} /></div>
          <div className="text-[9px] text-vf-muted uppercase font-bold mt-0.5">Time</div>
        </div>
        <div className="w-px h-6 bg-white/[0.06]" />
        <div className="text-center">
          <div className="text-sm font-mono font-bold text-vf-text">{totalVolume.toLocaleString()}</div>
          <div className="text-[9px] text-vf-muted uppercase font-bold mt-0.5">Volume</div>
        </div>
        <div className="w-px h-6 bg-white/[0.06]" />
        <div className="text-center">
          <div className="text-sm font-mono font-bold text-vf-text">{completedSets}/{totalSets}</div>
          <div className="text-[9px] text-vf-muted uppercase font-bold mt-0.5">Sets</div>
        </div>
      </div>

      {/* Exercise Nav Tabs */}
      <div className="flex gap-1 px-4 py-2 overflow-x-auto bg-vf-surface1/30">
        {workout.exercises.map((ex, i) => {
          const name = getExercise(ex.exerciseId)?.name || ''
          const done = ex.sets.every(s => s.completed)
          const partial = ex.sets.some(s => s.completed)
          return (
            <button
              key={i}
              onClick={() => setActiveExIndex(i)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                i === activeExIndex
                  ? 'bg-vf-accent/15 text-vf-accent border border-vf-accent/20'
                  : done
                    ? 'bg-vf-success/10 text-vf-success'
                    : partial
                      ? 'bg-vf-warn/10 text-vf-warn'
                      : 'bg-vf-surface2 text-vf-muted'
              }`}
            >
              {name.split(' ')[0]}
            </button>
          )
        })}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        {/* Exercise Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowDemo(exDetails)}
            className="w-16 h-16 rounded-2xl bg-vf-surface2 border border-white/[0.06] flex items-center justify-center overflow-hidden relative group"
          >
            {exDetails.imageId ? (
              <>
                <img
                  src={getExerciseImage(exDetails.imageId, 0)}
                  alt={exDetails.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                />
                <div className="hidden w-full h-full items-center justify-center">
                  <Dumbbell size={24} className="text-vf-workout" />
                </div>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-active:opacity-100 transition-opacity">
                  <Eye size={16} className="text-white" />
                </div>
              </>
            ) : (
              <Dumbbell size={24} className="text-vf-workout" />
            )}
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-display font-black text-vf-text leading-tight">{exDetails.name}</h2>
            <div className="mt-1.5 flex gap-2">
              <span className="px-2 py-0.5 rounded-md bg-vf-workout/10 text-vf-workout text-[10px] font-bold uppercase tracking-wider border border-vf-workout/20">
                {exDetails.muscle}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-vf-surface2 text-vf-dim text-[10px] font-bold uppercase tracking-wider">
                {exDetails.type}
              </span>
            </div>
          </div>
        </div>

        {/* PR Section */}
        {pr && (
          <div className="crystal-card p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy size={16} className="text-vf-accent" />
              <div>
                <div className="text-[9px] text-vf-muted font-bold uppercase tracking-wider">Personal Best</div>
                <div className="text-sm font-mono font-bold text-vf-text">{pr.weight} lb <span className="text-vf-dim">x {pr.reps}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* Form Tips */}
        {exDetails.tips?.length > 0 && (
          <div className="px-3 py-2 rounded-xl bg-vf-surface1 border border-white/[0.04]">
            <div className="text-[9px] font-bold text-vf-accent uppercase tracking-wider mb-1">Form Tip</div>
            <p className="text-[11px] text-vf-dim leading-relaxed">{exDetails.tips[0]}</p>
          </div>
        )}

        {/* Sets List */}
        <div className="space-y-2">
          <div className="text-[10px] text-vf-muted font-bold uppercase tracking-wider ml-1">Sets</div>
          {activeExercise.sets.map((set, i) => (
            <SetRow
              key={i}
              set={set}
              index={i}
              previousWeight={previousWeight}
              isCompound={exDetails.type === 'compound'}
              onComplete={() => handleSetComplete(activeExIndex, i, exDetails.type === 'compound')}
              onUpdate={(data) => handleUpdateSet(activeExIndex, i, data)}
            />
          ))}
        </div>

        {/* Next Exercise Preview */}
        {activeExIndex < workout.exercises.length - 1 && (
          <button
            onClick={() => setActiveExIndex(i => i + 1)}
            className="w-full p-4 rounded-2xl bg-vf-surface1 border border-white/[0.04] flex items-center justify-between"
          >
            <div className="text-left">
              <div className="text-[10px] text-vf-dim font-bold uppercase tracking-wider mb-1">Up Next</div>
              <div className="text-sm font-bold text-vf-text">{getExercise(workout.exercises[activeExIndex + 1].exerciseId)?.name}</div>
            </div>
            <ArrowRight size={18} className="text-vf-muted" />
          </button>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="p-4 bg-vf-surface1 border-t border-white/[0.04]">
        <div className="flex gap-3">
          {activeExIndex > 0 && (
            <button
              onClick={() => setActiveExIndex(i => i - 1)}
              className="w-12 h-12 rounded-2xl bg-vf-surface2 border border-white/[0.04] flex items-center justify-center"
            >
              <ChevronLeft size={20} className="text-vf-dim" />
            </button>
          )}
          {activeExIndex === workout.exercises.length - 1 ? (
            <button
              onClick={onFinish}
              className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg font-display font-black text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(232,184,109,0.25)]"
            >
              <Check size={18} /> Finish Workout
            </button>
          ) : (
            <button
              onClick={() => setActiveExIndex(i => i + 1)}
              className="flex-1 py-3.5 rounded-2xl bg-vf-surface3 text-vf-text font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
            >
              Next Exercise <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Rest Timer Overlay */}
      <AnimatePresence>
        {restTimer > 0 && (
          <RestTimer
            totalSeconds={restTimer}
            onComplete={() => setRestTimer(0)}
            onSkip={() => setRestTimer(0)}
          />
        )}
      </AnimatePresence>

      {/* PR Celebration Overlay */}
      <AnimatePresence>
        {showPR && (
          <PRCelebration pr={showPR} onDismiss={handleDismissPR} />
        )}
      </AnimatePresence>

      {/* Exercise Demo Modal */}
      <AnimatePresence>
        {showDemo && (
          <ExerciseDemo exercise={showDemo} onClose={() => setShowDemo(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
