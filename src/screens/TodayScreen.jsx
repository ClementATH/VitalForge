import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useSpring, AnimatePresence } from 'framer-motion'
import { useStore } from '../hooks/useStore'
import ProgressRing from '../components/ProgressRing'
import { programs } from '../data/exercises'
import {
  Camera, Mic, Flame, Droplets, Footprints, Moon,
  Sunrise, Sun, Apple, CloudMoon, Dumbbell, Sparkles, Plus,
  ChevronRight, TrendingUp, Zap, Heart,
} from 'lucide-react'
import { staggerContainer, staggerItem, SPRING_SMOOTH } from '../lib/animations'

function AnimNum({ value, suffix = '' }) {
  const spring = useSpring(0, { stiffness: 80, damping: 20 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    spring.set(typeof value === 'number' ? value : 0)
  }, [value, spring])

  useEffect(() => {
    const unsub = spring.on('change', v => setDisplay(Math.round(v)))
    return unsub
  }, [spring])

  return <>{display.toLocaleString()}{suffix}</>
}

function MacroBar({ label, current, target, color }) {
  const pct = Math.min((current / target) * 100, 100)
  return (
    <div className="flex-1">
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-[11px] font-semibold text-vf-dim">{label}</span>
        <span className="text-[10px] font-mono text-vf-text">
          <span style={{ color }}>{current}g</span>
          <span className="text-vf-muted"> / {target}g</span>
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-vf-elevated overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      </div>
    </div>
  )
}

const mealIcons = { Breakfast: Sunrise, Lunch: Sun, Snack: Apple, Dinner: CloudMoon }

function QuickStatPill({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-vf-card/60 border border-vf-border/30">
      <Icon size={14} style={{ color }} />
      <div>
        <div className="text-xs font-mono font-bold text-vf-text">{value}</div>
        <div className="text-[8px] text-vf-muted uppercase">{label}</div>
      </div>
    </div>
  )
}

export default function TodayScreen() {
  const { user, today, meals, addWater, workoutHistory, startWorkout } = useStore()
  const navigate = useNavigate()
  const calRemaining = user.calorieTarget - today.caloriesConsumed

  const latestWorkout = workoutHistory[0]
  const exerciseCal = latestWorkout ? Math.round(latestWorkout.totalVolume * 0.04) : 0

  const proteinPct = Math.round((today.proteinConsumed / user.proteinTarget) * 100)
  const proteinRemaining = user.proteinTarget - today.proteinConsumed

  const getInsight = () => {
    if (today.workoutCompleted) {
      return `Great job completing your workout! You've consumed ${today.caloriesConsumed} of ${user.calorieTarget} calories. ${proteinPct >= 80 ? 'Protein on track — keep it up!' : `Add ~${proteinRemaining}g protein before bed for optimal recovery.`}`
    }
    if (proteinPct < 50) {
      return `Your protein is at ${proteinPct}% — you need ${proteinRemaining}g more today. Consider a high-protein meal like grilled salmon or chicken breast.`
    }
    return `Protein at ${proteinPct}% with dinner left. Aim for ~${proteinRemaining}g to hit your target. ${today.sleepQuality === 'good' ? 'Sleep was good — expect solid performance.' : 'Sleep was below average — consider lighter intensity.'}`
  }

  const handleStartWorkout = () => {
    const program = programs[4]?.[0]
    if (program) {
      startWorkout(program.name, program.days[0])
      navigate('/workout')
    }
  }

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {/* Greeting + Streak */}
      <motion.div variants={staggerItem} className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-display font-black text-vf-text">
            Hey, {user.name}
          </h1>
          <p className="text-sm text-vf-dim mt-0.5">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>
        <motion.div
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-xl px-3 py-2"
          whileTap={{ scale: 0.95 }}
        >
          <Flame size={18} className="text-orange-400" />
          <div className="text-right">
            <div className="text-lg font-display font-black text-orange-400">{user.streak}</div>
            <div className="text-[8px] font-semibold text-orange-400/60 tracking-wider uppercase">DAY STREAK</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Quick Stats Row */}
      <motion.div variants={staggerItem} className="flex gap-2 overflow-x-auto pb-0.5 -mx-1 px-1">
        <QuickStatPill icon={Zap} label="Energy" value={`${today.energyLevel}/10`} color="#F59E0B" />
        <QuickStatPill icon={Heart} label="Mood" value={`${today.moodScore}/10`} color="#EC4899" />
        <QuickStatPill icon={TrendingUp} label="Active" value={`${today.activeMinutes}m`} color="#00E5A0" />
        <QuickStatPill icon={Footprints} label="Steps" value={`${(today.steps / 1000).toFixed(1)}k`} color="#8B5CF6" />
      </motion.div>

      {/* Calorie Ring + Macros */}
      <motion.div variants={staggerItem} className="glass-card-elevated p-5">
        <div className="flex items-center gap-5">
          <ProgressRing value={today.caloriesConsumed} max={user.calorieTarget} size={110} strokeWidth={8}>
            <div className="text-center">
              <div className="text-2xl font-display font-black text-vf-text">
                <AnimNum value={calRemaining} />
              </div>
              <div className="text-[8px] font-bold text-vf-muted tracking-widest uppercase">REMAINING</div>
            </div>
          </ProgressRing>
          <div className="flex-1 space-y-3">
            <div className="flex justify-between text-xs">
              <div className="text-center">
                <div className="text-vf-dim font-medium text-[10px]">Goal</div>
                <div className="font-display font-bold text-vf-text">{user.calorieTarget.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-vf-dim font-medium text-[10px]">Food</div>
                <div className="font-display font-bold text-vf-accent">{today.caloriesConsumed.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-vf-dim font-medium text-[10px]">Exercise</div>
                <div className="font-display font-bold text-vf-blue">{exerciseCal > 0 ? `-${exerciseCal}` : '0'}</div>
              </div>
            </div>
            <MacroBar label="Protein" current={today.proteinConsumed} target={user.proteinTarget} color="#00E5A0" />
            <MacroBar label="Carbs" current={today.carbsConsumed} target={user.carbTarget} color="#3B82F6" />
            <MacroBar label="Fat" current={today.fatConsumed} target={user.fatTarget} color="#F59E0B" />
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="glass-card p-4 text-left group relative overflow-hidden"
          aria-label="Scan a meal with AI photo recognition"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-vf-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center gap-2.5 mb-2 relative">
            <div className="w-9 h-9 rounded-xl bg-vf-accent/10 flex items-center justify-center">
              <Camera size={16} className="text-vf-accent" />
            </div>
            <span className="text-xs font-bold text-vf-accent uppercase tracking-wider">Meal Scan</span>
          </div>
          <p className="text-[11px] text-vf-dim leading-snug relative">Snap a photo to log instantly with AI</p>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="glass-card p-4 text-left group relative overflow-hidden"
          aria-label="Log food by voice"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-vf-purple/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center gap-2.5 mb-2 relative">
            <div className="w-9 h-9 rounded-xl bg-vf-purple/10 flex items-center justify-center">
              <Mic size={16} className="text-vf-purple" />
            </div>
            <span className="text-xs font-bold text-vf-purple uppercase tracking-wider">Voice Log</span>
          </div>
          <p className="text-[11px] text-vf-dim leading-snug relative">Say what you ate and we'll log it</p>
        </motion.button>
      </motion.div>

      {/* Meals Diary */}
      <motion.div variants={staggerItem} className="glass-card overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h3 className="text-sm font-display font-bold text-vf-text">Today's Meals</h3>
          <span className="text-[10px] font-mono text-vf-accent font-bold">{today.caloriesConsumed} cal</span>
        </div>
        {meals.map((meal) => {
          const MealIcon = mealIcons[meal.name] || Sun
          return (
            <div key={meal.id} className="border-t border-vf-border/30">
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-vf-elevated/80 flex items-center justify-center">
                    <MealIcon size={15} className="text-vf-dim" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-vf-text">{meal.name}</div>
                    <div className="text-[10px] text-vf-muted">
                      {meal.items.length > 0
                        ? `${meal.items.reduce((s, i) => s + i.cal, 0)} cal \u2022 ${meal.items.length} item${meal.items.length > 1 ? 's' : ''}`
                        : meal.time ? meal.time : 'Not logged yet'}
                    </div>
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => navigate('/nutrition')}
                  className="w-8 h-8 rounded-full bg-vf-accent/8 border border-vf-accent/20 flex items-center justify-center text-vf-accent"
                  aria-label={`Add food to ${meal.name}`}
                >
                  <Plus size={14} />
                </motion.button>
              </div>
              {meal.items.length > 0 && (
                <div className="px-4 pb-3 space-y-1">
                  {meal.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-xs px-2 py-1 rounded-lg bg-vf-bg/40">
                      <span className="text-vf-dim">{item.name}</span>
                      <span className="text-vf-muted font-mono">{item.cal} cal</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </motion.div>

      {/* Healthy Habits Row */}
      <motion.div variants={staggerItem} className="glass-card p-4">
        <h3 className="text-sm font-display font-bold text-vf-text mb-3">Healthy Habits</h3>
        <div className="grid grid-cols-3 gap-3">
          <motion.button whileTap={{ scale: 0.92 }} onClick={addWater} className="text-center" aria-label={`Add water glass, ${today.waterGlasses} of ${today.waterTarget} consumed`}>
            <ProgressRing value={today.waterGlasses} max={today.waterTarget} size={56} strokeWidth={4} color="#06B6D4">
              <Droplets size={16} className="text-cyan-400" />
            </ProgressRing>
            <div className="text-xs font-semibold text-vf-text mt-1">{today.waterGlasses}/{today.waterTarget}</div>
            <div className="text-[8px] text-vf-muted">Glasses</div>
          </motion.button>
          <div className="text-center">
            <ProgressRing value={today.steps} max={today.stepsTarget} size={56} strokeWidth={4} color="#8B5CF6">
              <Footprints size={16} className="text-violet-400" />
            </ProgressRing>
            <div className="text-xs font-semibold text-vf-text mt-1">{(today.steps / 1000).toFixed(1)}k</div>
            <div className="text-[8px] text-vf-muted">Steps</div>
          </div>
          <div className="text-center">
            <ProgressRing value={today.sleepHours} max={8} size={56} strokeWidth={4} color="#3B82F6">
              <Moon size={16} className="text-blue-400" />
            </ProgressRing>
            <div className="text-xs font-semibold text-vf-text mt-1">{today.sleepHours}h</div>
            <div className="text-[8px] text-vf-muted">Sleep</div>
          </div>
        </div>
      </motion.div>

      {/* AI Insight Card */}
      <motion.div variants={staggerItem} className="glass-card p-4 border-l-2 border-l-vf-accent accent-glow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-vf-accent/[0.03] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="flex items-start gap-3 relative">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-vf-accent to-vf-purple flex items-center justify-center shrink-0">
            <Sparkles size={15} className="text-black" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-vf-accent mb-1 tracking-wider">AI INSIGHT</div>
            <p className="text-[13px] text-vf-dim leading-relaxed">{getInsight()}</p>
          </div>
        </div>
      </motion.div>

      {/* Today's Workout Preview */}
      <motion.div variants={staggerItem}>
        <motion.div
          whileTap={{ scale: 0.98 }}
          className="glass-card p-4 border border-vf-accent/10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-vf-accent to-vf-accentBr opacity-60" />
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-vf-accent/15 to-vf-accent/5 border border-vf-accent/10 flex items-center justify-center">
                <Dumbbell size={18} className="text-vf-accent" />
              </div>
              <div>
                <div className="text-sm font-display font-bold text-vf-text">Upper A — Strength</div>
                <div className="text-[10px] text-vf-muted">5 exercises \u2022 ~55 min</div>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={handleStartWorkout}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-vf-accent to-vf-accentBr text-vf-bg text-xs font-bold uppercase tracking-wider"
            >
              Start
              <ChevronRight size={14} />
            </motion.button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-0.5 -mx-1 px-1">
            {['Bench Press', 'BB Row', 'OHP', 'BB Curl', 'Pushdown'].map((name, i) => (
              <div key={i} className="shrink-0 px-3 py-1.5 rounded-lg bg-vf-bg/60 border border-vf-border/30 text-[10px] text-vf-dim font-medium">
                {name}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <div className="h-24" />
    </motion.div>
  )
}
