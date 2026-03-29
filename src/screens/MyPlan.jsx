import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Calendar, Settings, Play, Dumbbell } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { staggerContainer, staggerItem } from '../lib/animations'
import { getExercise } from '../data/exercises'

export default function MyPlan({ onStartWorkout }) {
  const { currentWorkout, activeProgram, workoutHistory } = useStore()
  
  // Weekly Calendar Generation
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1

  return (
    <motion.div className="space-y-6" variants={staggerContainer} initial="initial" animate="animate">
      
      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-[26px] font-display font-black text-vf-text">My Plan</h1>
          <ChevronDown size={20} className="text-vf-dim" />
        </div>
        <div className="flex gap-3">
          <Calendar size={20} className="text-vf-dim" />
          <Settings size={20} className="text-vf-dim" />
        </div>
      </motion.div>

      {/* Weekly Calendar */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex justify-between items-center text-center">
          {days.map((d, i) => {
            const isToday = i === todayIndex
            const isPast = i < todayIndex
            // Mock logic: Mon/Wed/Fri are workout days
            const isWorkoutDay = i % 2 === 0
            
            return (
              <div key={d} className="flex flex-col items-center gap-2">
                <span className={`text-[10px] font-bold ${isToday ? 'text-vf-accent' : 'text-vf-muted'}`}>{d}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  isToday ? 'bg-vf-accent text-vf-bg shadow-[0_0_15px_rgba(0,221,166,0.3)]' : 'text-vf-text'
                }`}>
                  {15 + i}
                </div>
                <div className={`w-1.5 h-1.5 rounded-full ${
                  isToday && currentWorkout ? 'bg-vf-yellow shadow-[0_0_8px_rgba(234,179,8,0.5)]' :
                  isPast && isWorkoutDay ? 'bg-vf-accent shadow-[0_0_8px_rgba(0,221,166,0.5)]' :
                  !isPast && isWorkoutDay ? 'bg-vf-muted' :
                  'bg-transparent'
                }`} />
              </div>
            )
          })}
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="text-center">
        <span className="text-xs font-bold text-vf-gold uppercase tracking-widest">Week 2/5 - Load</span>
      </motion.div>

      {/* Workout Info */}
      <motion.div variants={staggerItem} className="space-y-4">
        <div>
          <h2 className="text-xl font-display font-black italic text-vf-text uppercase">
            {currentWorkout ? "PAUSED WORKOUT" : "TODAY'S WORKOUT"}
          </h2>
          <p className="text-sm font-semibold text-vf-dim mt-1">Lower Body Focus</p>
        </div>

        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-vf-muted">
            <span className="text-vf-yellow">⚡</span> 6 Exercises
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-vf-muted">
            <span className="text-vf-blue">🕐</span> 55 Min
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-vf-muted">
            <span className="text-vf-warn">🔥</span> 320 Cal
          </div>
        </div>

        {/* Exercise List */}
        <div className="space-y-3 pt-2">
          {['squat', 'rdl', 'leg_press', 'leg_curl', 'standing_calf_raise'].map(exId => {
            const ex = getExercise(exId)
            if (!ex) return null
            return (
              <div key={ex.id} className="flex items-center gap-4 bg-vf-surface1/50 p-2 rounded-2xl border border-vf-border/30">
                <div className="w-14 h-14 rounded-xl bg-vf-surface3 border border-vf-border flex items-center justify-center shrink-0 text-xl shadow-inner">
                  {ex.name.includes('Squat') ? '🏋️‍♂️' : ex.name.includes('Deadlift') ? '🏗️' : '🦵'}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-vf-text truncate">{ex.name}</h4>
                  <p className="text-xs text-vf-dim font-mono mt-0.5">3 × 10-12</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-vf-surface2 flex items-center justify-center">
                  <Dumbbell size={14} className="text-vf-accent" />
                </div>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.button
        variants={staggerItem}
        whileTap={{ scale: 0.96 }}
        onClick={onStartWorkout}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg font-display font-black text-[15px] uppercase tracking-[0.2em] shadow-[0_8px_32px_rgba(0,221,166,0.25)] flex items-center justify-center gap-2"
      >
        <Play size={18} fill="currentColor" />
        {currentWorkout ? 'Resume Workout' : 'Start Workout'}
      </motion.button>
      
      <div className="h-6" />
    </motion.div>
  )
}
