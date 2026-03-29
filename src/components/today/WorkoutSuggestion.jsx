import React from 'react'
import { motion } from 'framer-motion'
import { Dumbbell, Play, Check, ChevronRight } from 'lucide-react'
import { staggerItem } from '../../lib/animations'

export default function WorkoutSuggestion({ todayDay, todayProgram, workoutCompleted, navigate }) {
  if (workoutCompleted) {
    return (
      <motion.div variants={staggerItem} className="crystal-card p-4 overflow-hidden relative">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-vf-accent/20 border border-vf-accent/30 flex items-center justify-center shrink-0">
            <Check size={24} className="text-vf-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-[15px] font-display font-black text-vf-text">Workout Completed!</h3>
            <p className="text-[11px] text-vf-dim mt-0.5">Great job crushing today's session.</p>
          </div>
          <button onClick={() => navigate('/planner')} className="text-vf-muted">
            <ChevronRight size={20} />
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={staggerItem}
      className="crystal-card p-4 overflow-hidden relative tap-bounce"
      onClick={() => navigate('/planner')}
    >
      <div className="absolute top-0 right-0 p-3">
        <div className="w-10 h-10 rounded-full bg-vf-workout/15 flex items-center justify-center">
          <Dumbbell size={20} className="text-vf-workout" />
        </div>
      </div>

      <div className="relative z-10">
        <span className="text-[9px] font-black uppercase tracking-wider text-vf-workout bg-vf-workout/10 px-2 py-0.5 rounded-full border border-vf-workout/20">
          Suggested for Today
        </span>
        <h3 className="text-[17px] font-display font-black text-vf-text mt-1.5">{todayDay?.name || 'Workout Session'}</h3>
        <p className="text-[11px] text-vf-dim mt-0.5">{todayProgram?.name || 'Strength Program'} · {todayDay?.exercises?.length || 0} exercises</p>

        <div className="mt-4 flex items-center gap-3">
          <button className="px-5 py-2 rounded-xl bg-vf-workout text-vf-bg text-xs font-bold flex items-center gap-2">
            <Play size={12} fill="currentColor" /> Start Workout
          </button>
          <div className="flex -space-x-1.5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-vf-surface1 bg-vf-surface2" />
            ))}
            <div className="w-6 h-6 rounded-full border-2 border-vf-surface1 bg-vf-surface2 flex items-center justify-center text-[8px] font-bold text-vf-muted">+5</div>
          </div>
          <span className="text-[10px] text-vf-muted font-bold">friends active</span>
        </div>
      </div>
    </motion.div>
  )
}
