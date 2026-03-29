import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarDays, ChevronRight, Play, Clock, Flame, Dumbbell, Settings, ChevronDown, Plus, Search, Filter, Eye, Target } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { programs, getExercise, getProgramMuscles, getProgramImages, getProgramHeroUrl } from '../data/exercises'
import { staggerContainer, staggerItem, SPRING_SMOOTH, GOAL_COLORS, getExerciseImage } from '../lib/animations'
import ExerciseDemo from '../components/ExerciseDemo'

const MUSCLE_COLORS = {
  Chest: '#E07A5F', Back: '#7EB8C9', Shoulders: '#C9A0DC', Biceps: '#E8B86D',
  Triceps: '#E8B86D', Quads: '#81B29A', Hamstrings: '#81B29A', Glutes: '#E07A5F',
  Calves: '#F0B060', Core: '#7EB8C9', Forearms: '#A8A29E',
}

// ── Weekly Calendar Strip ──
function WeekCalendar({ workoutHistory }) {
  const today = new Date()
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - today.getDay() + i)
    return d
  })

  const workoutDates = new Set(
    workoutHistory.map(w => new Date(w.date).toDateString())
  )

  return (
    <div className="flex gap-1.5 justify-between">
      {days.map((d, i) => {
        const isToday = d.toDateString() === today.toDateString()
        const hasWorkout = workoutDates.has(d.toDateString())
        const isFuture = d > today
        const dayName = d.toLocaleDateString('en', { weekday: 'short' }).slice(0, 2)

        return (
          <motion.div
            key={i}
            variants={staggerItem}
            className={`flex-1 flex flex-col items-center py-2.5 rounded-2xl transition-all ${
              isToday
                ? 'bg-vf-accent/15 border border-vf-accent/30'
                : 'bg-vf-surface1/50'
            }`}
          >
            <span className="text-[10px] font-medium text-vf-muted uppercase">{dayName}</span>
            <span className={`text-sm font-bold mt-0.5 ${isToday ? 'text-vf-accent' : 'text-vf-text'}`}>
              {d.getDate()}
            </span>
            <div className={`w-1.5 h-1.5 rounded-full mt-1 ${
              hasWorkout ? 'bg-vf-success' : isToday ? 'bg-vf-accent' : isFuture ? 'bg-vf-muted/30' : 'bg-vf-warn/50'
            }`} />
          </motion.div>
        )
      })}
    </div>
  )
}

// ── Hero image with fallback ──
function HeroImageSection({ program, height = 'h-[100px]', goalConfig }) {
  const [heroFailed, setHeroFailed] = useState(false)
  const images = useMemo(() => getProgramImages(program, 2), [program])
  const heroUrl = getProgramHeroUrl(program.id)

  return (
    <div className={`flex ${height} relative`}>
      {!heroFailed ? (
        <img
          src={heroUrl}
          alt={program.name}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={() => setHeroFailed(true)}
        />
      ) : images.length > 0 ? images.map((img, i) => (
        <div key={img.imageId} className="flex-1 relative overflow-hidden">
          <img
            src={getExerciseImage(img.imageId, 0)}
            alt={img.name}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={e => { e.target.style.display = 'none' }}
          />
          {i === 0 && images.length > 1 && <div className="absolute right-0 top-0 bottom-0 w-px bg-black/40" />}
        </div>
      )) : (
        <div className={`flex-1 ${goalConfig.pattern} opacity-30`} />
      )}
      {/* Gradient over images */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080E] via-[#08080E]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#08080E]/70 to-transparent" />
    </div>
  )
}

// ── Program Card (enhanced with body parts + exercise images) ──
function ProgramCard({ program, onSelect }) {
  const goalConfig = GOAL_COLORS[program.goal] || { color: '#E8B86D', pattern: 'pattern-dots' }
  const muscles = useMemo(() => getProgramMuscles(program), [program])
  const topMuscles = muscles.slice(0, 4)

  return (
    <motion.button
      variants={staggerItem}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(program)}
      className="w-full rounded-2xl overflow-hidden relative text-left border border-white/[0.04]"
      style={{ background: `linear-gradient(135deg, ${goalConfig.color}10 0%, ${goalConfig.color}04 100%)` }}
    >
      <HeroImageSection program={program} height="h-[100px]" goalConfig={goalConfig} />

      {/* Goal badge */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className="text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg backdrop-blur-sm"
          style={{ color: goalConfig.color, background: `${goalConfig.color}18`, border: `1px solid ${goalConfig.color}30` }}
        >
          {program.goal}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 pt-0 -mt-3 relative z-10">
        <h3 className="text-[15px] font-display font-bold text-vf-text leading-tight">{program.name}</h3>
        <p className="text-[11px] text-vf-dim mt-0.5">{program.type} · {program.days.length} days/week</p>

        {/* Muscle groups targeted */}
        <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
          <Target size={10} className="text-vf-muted shrink-0" />
          {topMuscles.map(m => (
            <span
              key={m.name}
              className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
              style={{ color: MUSCLE_COLORS[m.name] || '#888', background: `${MUSCLE_COLORS[m.name] || '#888'}15`, border: `1px solid ${MUSCLE_COLORS[m.name] || '#888'}25` }}
            >
              {m.name}
            </span>
          ))}
          {muscles.length > 4 && (
            <span className="text-[9px] text-vf-muted font-medium">+{muscles.length - 4}</span>
          )}
        </div>

        {/* Tags */}
        <div className="flex gap-1.5 mt-2">
          {program.tags?.slice(0, 3).map(tag => (
            <span key={tag} className="text-[9px] px-2 py-0.5 rounded-full bg-white/[0.05] text-vf-muted font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <ChevronRight size={16} className="absolute right-3 top-[110px] text-vf-muted" />
    </motion.button>
  )
}

// ── Program Detail Sheet ──
function ProgramDetailSheet({ program, onClose, onStart, onShowDemo }) {
  const goalColor = GOAL_COLORS[program.goal]?.color || '#E8B86D'
  const goalConfig = GOAL_COLORS[program.goal] || { color: '#E8B86D', pattern: 'pattern-dots' }
  const muscles = useMemo(() => getProgramMuscles(program), [program])
  const maxScore = muscles[0]?.score || 1

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={SPRING_SMOOTH}
        className="absolute bottom-0 left-0 right-0 max-h-[85vh] bg-vf-bg rounded-t-3xl border-t border-white/[0.06] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Hero image */}
        <div className="rounded-t-3xl overflow-hidden">
          <HeroImageSection program={program} height="h-[160px]" goalConfig={goalConfig} />
        </div>

        <div className="p-5 space-y-4 -mt-10 relative z-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: goalColor }}>
              {program.goal}
            </p>
            <h2 className="text-xl font-display font-bold text-vf-text mt-1">{program.name}</h2>
            <p className="text-sm text-vf-dim mt-1">{program.description}</p>
          </div>

          {/* Muscle Groups Targeted */}
          <div className="space-y-2.5">
            <h3 className="text-[10px] font-bold text-vf-dim uppercase tracking-wider flex items-center gap-1.5">
              <Target size={11} /> Muscles Targeted
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {muscles.slice(0, 8).map(m => {
                const color = MUSCLE_COLORS[m.name] || '#888'
                const pct = Math.round((m.score / maxScore) * 100)
                return (
                  <div key={m.name} className="flex items-center gap-2 p-2 rounded-xl bg-vf-surface1/50">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: color, boxShadow: `0 0 6px ${color}60` }} />
                    <span className="text-[11px] font-semibold text-vf-text flex-1 truncate">{m.name}</span>
                    <div className="w-12 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Days with exercise images */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-vf-dim uppercase tracking-wider">Workout Split</h3>
            {program.days.map((day, i) => {
              const dayMuscles = []
              const seen = new Set()
              day.exercises.forEach(ex => {
                const exercise = getExercise(ex.exerciseId)
                if (exercise && !seen.has(exercise.muscle)) {
                  seen.add(exercise.muscle)
                  dayMuscles.push(exercise.muscle)
                }
              })

              return (
                <div key={i} className="crystal-card p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-vf-text">{day.name}</p>
                    <div className="flex gap-1">
                      {dayMuscles.slice(0, 3).map(m => (
                        <span
                          key={m}
                          className="text-[8px] font-semibold px-1.5 py-0.5 rounded"
                          style={{ color: MUSCLE_COLORS[m] || '#888', background: `${MUSCLE_COLORS[m] || '#888'}15` }}
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    {day.exercises.map((ex, j) => {
                      const exercise = getExercise(ex.exerciseId)
                      if (!exercise) return null
                      return (
                        <button
                          key={j}
                          onClick={(e) => { e.stopPropagation(); onShowDemo(exercise) }}
                          className="w-full flex items-center gap-2.5 py-1.5 text-left group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-vf-surface2 overflow-hidden flex items-center justify-center shrink-0">
                            {exercise.imageId ? (
                              <img
                                src={getExerciseImage(exercise.imageId, 0)}
                                alt={exercise.name}
                                className="w-full h-full object-cover"
                                loading="lazy"
                                onError={e => { e.target.style.display = 'none' }}
                              />
                            ) : (
                              <Dumbbell size={12} className="text-vf-workout" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[12px] font-medium text-vf-text truncate group-hover:text-white">{exercise.name}</p>
                            <p className="text-[10px] text-vf-muted font-mono">{ex.sets} x {ex.reps}</p>
                          </div>
                          <span
                            className="text-[8px] font-semibold px-1.5 py-0.5 rounded shrink-0"
                            style={{ color: MUSCLE_COLORS[exercise.muscle] || '#888', background: `${MUSCLE_COLORS[exercise.muscle] || '#888'}12` }}
                          >
                            {exercise.muscle}
                          </span>
                          <Eye size={10} className="text-vf-muted/50 shrink-0" />
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => onStart(program)}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg font-display font-black text-sm uppercase tracking-[0.15em]"
          >
            Start This Program
          </motion.button>
          <div className="h-4" />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function PlannerScreen() {
  const { workoutHistory, activeProgram, setActiveProgram, startWorkout, addToast } = useStore()
  const [view, setView] = useState('plan') // plan | library
  const [selectedProgram, setSelectedProgram] = useState(null)
  const [showDemo, setShowDemo] = useState(null)
  const [libraryFilter, setLibraryFilter] = useState('All')

  const weeklyWorkouts = useMemo(() => {
    const now = Date.now()
    const weekAgo = now - 7 * 86400000
    return workoutHistory.filter(w => w.date >= weekAgo)
  }, [workoutHistory])

  const allPrograms = useMemo(() => {
    const result = []
    Object.entries(programs).forEach(([days, progs]) => {
      const list = Array.isArray(progs) ? progs : [progs]
      list.forEach(p => result.push({ ...p, daysPerWeek: parseInt(days) }))
    })
    return result
  }, [])

  const handleStartProgram = (program) => {
    setActiveProgram(program)
    addToast(`Started: ${program.name}`, 'success')
    setSelectedProgram(null)
    setView('plan')
  }

  const handleStartWorkout = (day) => {
    const prog = activeProgram || allPrograms[0]
    startWorkout(prog.name, day)
  }

  const todaySuggestion = useStore.getState().getTodayProgram()
  const todayProgram = todaySuggestion?.program
  const todayDay = todaySuggestion?.day

  return (
    <div className="pb-24 space-y-4">
      {/* Header */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="flex items-center justify-between"
      >
        <motion.div variants={staggerItem}>
          <h1 className="text-2xl font-display font-black text-vf-text">Planner</h1>
        </motion.div>
        <motion.div variants={staggerItem} className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.92 }}
            className="w-9 h-9 rounded-xl bg-vf-surface1 border border-white/[0.04] flex items-center justify-center"
            aria-label="Settings"
          >
            <Settings size={16} className="text-vf-dim" />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* View Toggle */}
      <div className="flex gap-1 p-1 rounded-2xl bg-vf-surface1/60 border border-white/[0.04]">
        {['plan', 'library'].map(v => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              view === v
                ? 'bg-vf-accent/15 text-vf-accent border border-vf-accent/20'
                : 'text-vf-muted'
            }`}
          >
            {v === 'plan' ? 'My Plan' : 'Library'}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {view === 'plan' ? (
          <motion.div
            key="plan"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Weekly Calendar */}
            <motion.div variants={staggerItem} className="crystal-card p-4">
              <WeekCalendar workoutHistory={workoutHistory} />
            </motion.div>

            {/* Periodization */}
            <motion.div variants={staggerItem} className="text-center">
              <span className="text-[11px] font-bold text-vf-accent uppercase tracking-wider">Week 2/5 · Load Phase</span>
            </motion.div>

            {/* Current Program */}
            {todayProgram && (
              <motion.div variants={staggerItem} className="crystal-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-vf-accent uppercase tracking-wider">Today's Workout</p>
                    <h3 className="text-lg font-display font-bold text-vf-text mt-0.5">{todayDay?.name || 'Rest Day'}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-vf-dim font-mono">
                    <span className="flex items-center gap-1"><Dumbbell size={12} /> {todayDay?.exercises?.length || 0}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> ~55m</span>
                  </div>
                </div>

                {/* Exercise preview — tap for demo */}
                {todayDay?.exercises?.slice(0, 4).map((ex, i) => {
                  const exercise = getExercise(ex.exerciseId)
                  if (!exercise) return null
                  return (
                    <button
                      key={i}
                      onClick={() => setShowDemo(exercise)}
                      className="w-full flex items-center gap-3 py-2 border-t border-white/[0.04] text-left"
                    >
                      <div className="w-8 h-8 rounded-lg bg-vf-surface2 overflow-hidden flex items-center justify-center shrink-0">
                        {exercise.imageId ? (
                          <img src={getExerciseImage(exercise.imageId, 0)} alt={exercise.name} className="w-full h-full object-cover" onError={e => { e.target.style.display = 'none' }} />
                        ) : (
                          <Dumbbell size={14} className="text-vf-workout" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-vf-text truncate">{exercise.name}</p>
                        <p className="text-[10px] text-vf-dim font-mono">{ex.sets} × {ex.reps}</p>
                      </div>
                      <Eye size={12} className="text-vf-muted shrink-0" />
                    </button>
                  )
                })}

                {todayDay && (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleStartWorkout(todayDay)}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg font-display font-black text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(232,184,109,0.2)]"
                  >
                    <Play size={16} fill="currentColor" /> Start Workout
                  </motion.button>
                )}
              </motion.div>
            )}

            {/* Recent Sessions */}
            <motion.div variants={staggerItem}>
              <h3 className="text-sm font-display font-bold text-vf-secondary mb-3">Recent Sessions</h3>
              <div className="space-y-2">
                {workoutHistory.slice(0, 3).map((w) => (
                  <div key={w.id} className="crystal-card p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-vf-workout/10 flex items-center justify-center">
                      <Dumbbell size={16} className="text-vf-workout" />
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
          </motion.div>
        ) : (
          <motion.div
            key="library"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Filter chips */}
            <motion.div variants={staggerItem} className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {['All', 'Strength', 'Hypertrophy', 'Mass Gain', 'Fat Loss', 'Beginner', 'Advanced'].map(chip => (
                <button
                  key={chip}
                  onClick={() => setLibraryFilter(chip)}
                  className={`text-[11px] px-3.5 py-2 rounded-full border font-semibold whitespace-nowrap transition-all ${
                    libraryFilter === chip
                      ? 'bg-vf-accent/15 border-vf-accent/30 text-vf-accent'
                      : 'bg-vf-surface1 border-white/[0.04] text-vf-dim'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </motion.div>

            {/* Programs grouped by days */}
            {[3, 4, 5, 6, 7].map(dayCount => {
              const dayPrograms = allPrograms.filter(p => {
                const matchesDay = p.daysPerWeek === dayCount
                if (!matchesDay) return false
                if (libraryFilter === 'All') return true
                
                // Enhanced matching logic for tags
                return p.tags?.some(t => {
                  const tag = t.toLowerCase()
                  const filter = libraryFilter.toLowerCase()
                  
                  // Specific mappings for filters
                  if (filter === 'strength') return tag.includes('strength') || tag.includes('powerlifting') || tag.includes('power builder')
                  if (filter === 'hypertrophy') return tag.includes('hypertrophy') || tag.includes('bodybuilding') || tag.includes('muscle')
                  if (filter === 'mass gain') return tag.includes('mass') || tag.includes('bulk') || tag.includes('size')
                  if (filter === 'fat loss') return tag.includes('fat loss') || tag.includes('cutting') || tag.includes('shred') || tag.includes('recomposition')
                  if (filter === 'beginner') return tag.includes('beginner') || tag.includes('starter') || tag.includes('simple')
                  if (filter === 'advanced') return tag.includes('advanced') || tag.includes('intense')
                  
                  return tag.includes(filter)
                })
              })
              if (dayPrograms.length === 0) return null

              return (
                <motion.div key={dayCount} variants={staggerItem}>
                  <h3 className="text-sm font-display font-bold text-vf-secondary mb-3">
                    {dayCount} Days a Week
                  </h3>
                  <div className="space-y-3">
                    {dayPrograms.map(program => (
                      <ProgramCard
                        key={program.id}
                        program={program}
                        onSelect={(p) => setSelectedProgram(p)}
                      />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Program Detail Sheet */}
      <AnimatePresence>
        {selectedProgram && (
          <ProgramDetailSheet
            program={selectedProgram}
            onClose={() => setSelectedProgram(null)}
            onStart={handleStartProgram}
            onShowDemo={setShowDemo}
          />
        )}
      </AnimatePresence>

      {/* Exercise Demo Modal */}
      <AnimatePresence>
        {showDemo && (
          <ExerciseDemo exercise={showDemo} onClose={() => setShowDemo(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
