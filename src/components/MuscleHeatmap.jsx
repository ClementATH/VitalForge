import React from 'react'
import { motion } from 'framer-motion'
import { exercises, muscleGroups } from '../data/exercises'

const muscleColors = {
  Chest: '#E07A5F',
  Back: '#7EB8C9',
  Shoulders: '#C9A0DC',
  Biceps: '#E8B86D',
  Triceps: '#E8B86D',
  Quads: '#81B29A',
  Hamstrings: '#81B29A',
  Glutes: '#E07A5F',
  Calves: '#F0B060',
  Core: '#7EB8C9',
  Forearms: '#A8A29E',
}

export default function MuscleHeatmap({ history }) {
  // Calculate muscle scores based on frequency in last 7 days or 10 workouts
  const calculateMuscleScores = () => {
    const scores = {}
    muscleGroups.forEach(m => scores[m] = 0)

    // Look at last 10 workouts
    const recentWorkouts = history.slice(0, 10)
    
    recentWorkouts.forEach(workout => {
      workout.exercises.forEach(exEntry => {
        const ex = exercises.find(e => e.id === exEntry.exerciseId)
        if (ex) {
          // Primary muscle gets 1 point per set
          const sets = exEntry.sets.filter(s => s.completed).length
          scores[ex.muscle] += sets
          
          // Secondary muscles get 0.5 points per set
          ex.secondary.forEach(sec => {
            if (scores[sec] !== undefined) {
              scores[sec] += sets * 0.5
            }
          })
        }
      })
    })

    return scores
  }

  const scores = calculateMuscleScores()
  const maxScore = Math.max(...Object.values(scores), 1)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-display font-bold text-vf-text">Training Frequency</h3>
        <span className="text-[10px] text-vf-muted uppercase tracking-wider font-bold">Last 10 Workouts</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {muscleGroups.map((muscle, i) => {
          const score = scores[muscle] || 0
          const intensity = score / maxScore
          const color = muscleColors[muscle] || '#55556A'
          
          return (
            <motion.div
              key={muscle}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="crystal-card p-3 flex items-center gap-3 relative overflow-hidden"
            >
              {/* Progress Background */}
              <motion.div
                className="absolute inset-0 opacity-10"
                style={{ background: color }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: intensity }}
                transition={{ duration: 1, delay: 0.5 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
              />

              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${color}15` }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-semibold text-vf-text truncate">{muscle}</span>
                  <span className="text-[10px] font-mono text-vf-muted">{Math.round(score)}</span>
                </div>
                <div className="h-1 rounded-full bg-vf-elevated mt-1.5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${intensity * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
