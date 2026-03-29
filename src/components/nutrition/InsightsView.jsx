import React from 'react'
import { motion } from 'framer-motion'
import {
  Brain, Clock, PieChart, Target, BarChart3, TrendingUp, ArrowRight, Shield, Flame, Sparkles, Utensils, Zap, Activity, Droplets
} from 'lucide-react'
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import ProgressRing from '../ProgressRing'
import { staggerItem } from '../../lib/animations'

function NutritionModeSelector({ user, setNutritionMode }) {
  const modes = [
    { key: 'deficit', label: 'Cutting', desc: '-500 cal', color: '#7EB8C9' },
    { key: 'maintenance', label: 'Maintain', desc: '0 cal', color: '#E8B86D' },
    { key: 'surplus', label: 'Bulking', desc: '+400 cal', color: '#6ECB8B' },
  ]
  return (
    <motion.div variants={staggerItem} className="crystal-card p-4">
      <div className="text-[10px] font-bold text-vf-dim uppercase tracking-wider mb-3">Nutrition Goal</div>
      <div className="grid grid-cols-3 gap-2">
        {modes.map(m => (
          <button
            key={m.key}
            onClick={() => setNutritionMode(m.key)}
            className={`py-2.5 px-2 rounded-xl text-center transition-all border ${
              (user.nutritionMode || 'maintenance') === m.key
                ? 'border-opacity-30 bg-opacity-10'
                : 'border-white/[0.04] bg-vf-surface2'
            }`}
            style={(user.nutritionMode || 'maintenance') === m.key ? { borderColor: m.color, backgroundColor: `${m.color}15` } : {}}
          >
            <div className="text-xs font-bold" style={(user.nutritionMode || 'maintenance') === m.key ? { color: m.color } : { color: '#888' }}>{m.label}</div>
            <div className="text-[9px] text-vf-muted mt-0.5">{m.desc}</div>
          </button>
        ))}
      </div>
    </motion.div>
  )
}

function generateRecommendations(today, user, meals, weeklyProteinAvg) {
  const recs = []
  const calRemaining = user.calorieTarget - today.caloriesConsumed
  const proteinRemaining = user.proteinTarget - today.proteinConsumed
  const dinnerLogged = meals.find(m => m.id === 4)?.items.length > 0

  if (proteinRemaining > 40) {
    recs.push({
      icon: Target,
      color: 'text-vf-accent',
      bg: 'bg-vf-accent/10',
      title: 'Boost protein intake',
      text: `You need ${proteinRemaining}g more protein today. Consider a protein shake (48g) or grilled chicken breast (31g) to close the gap.`,
    })
  }

  if (!dinnerLogged && calRemaining > 200) {
    recs.push({
      icon: Utensils,
      color: 'text-vf-nutrition',
      bg: 'bg-vf-nutrition/10',
      title: 'Plan your dinner',
      text: `You have ${calRemaining} calories remaining. A balanced dinner with lean protein, complex carbs, and vegetables would be ideal.`,
    })
  }

  if (weeklyProteinAvg < user.proteinTarget * 0.85) {
    recs.push({
      icon: TrendingUp,
      color: 'text-vf-workout',
      bg: 'bg-vf-workout/10',
      title: 'Weekly protein trending low',
      text: `Your 7-day protein average is ${weeklyProteinAvg}g vs your ${user.proteinTarget}g target. Consistent protein intake supports muscle recovery and growth.`,
    })
  }

  if (today.carbsConsumed > user.carbTarget * 0.9 && today.proteinConsumed < user.proteinTarget * 0.7) {
    recs.push({
      icon: Activity,
      color: 'text-vf-habits',
      bg: 'bg-vf-habits/10',
      title: 'Rebalance macros',
      text: 'Carbs are nearly at target while protein is lagging. Swap carb-heavy snacks for protein-rich options like Greek yogurt or deli turkey.',
    })
  }

  if (today.fatConsumed < user.fatTarget * 0.5) {
    recs.push({
      icon: Droplets,
      color: 'text-vf-social',
      bg: 'bg-vf-social/10',
      title: 'Healthy fats needed',
      text: 'Fat intake is below 50% of target. Add nutrient-dense sources like avocado, nuts, or olive oil to support hormone production.',
    })
  }

  if (recs.length === 0) {
    recs.push({
      icon: Zap,
      color: 'text-vf-nutrition',
      bg: 'bg-vf-nutrition/10',
      title: 'Looking great today',
      text: 'Your nutrition is well-balanced and on track. Keep up the consistency and stay hydrated throughout the day.',
    })
  }

  return recs.slice(0, 4)
}

export default function InsightsView({ today, user, meals, setNutritionMode }) {
  const proteinPct = Math.round((today.proteinConsumed / user.proteinTarget) * 100)
  const carbPct = Math.round((today.carbsConsumed / user.carbTarget) * 100)
  const fatPct = Math.round((today.fatConsumed / user.fatTarget) * 100)

  const macroBalanceScore = Math.round(
    (Math.max(0, 100 - Math.abs(100 - proteinPct)) +
     Math.max(0, 100 - Math.abs(100 - carbPct)) +
     Math.max(0, 100 - Math.abs(100 - fatPct))) / 3
  )

  const mealCalories = meals.map(m => ({
    name: m.name,
    calories: m.items.reduce((sum, item) => sum + (item.cal || 0), 0),
    protein: m.items.reduce((sum, item) => sum + (item.protein || 0), 0),
  }))
  const totalMealCal = mealCalories.reduce((sum, m) => sum + m.calories, 0)

  const weeklyData = [
    { day: 'Mon', calories: 2620, target: user.calorieTarget },
    { day: 'Tue', calories: 2780, target: user.calorieTarget },
    { day: 'Wed', calories: 2510, target: user.calorieTarget },
    { day: 'Thu', calories: 2890, target: user.calorieTarget },
    { day: 'Fri', calories: 3050, target: user.calorieTarget },
    { day: 'Sat', calories: 2730, target: user.calorieTarget },
    { day: 'Sun', calories: today.caloriesConsumed, target: user.calorieTarget },
  ]
  const weeklyAvg = Math.round(weeklyData.reduce((sum, d) => sum + d.calories, 0) / 7)

  const weeklyProtein = [168, 192, 155, 188, 205, 178, today.proteinConsumed]
  const weeklyProteinAvg = Math.round(weeklyProtein.reduce((a, b) => a + b, 0) / 7)

  const mealsWithTime = meals.filter(m => m.time && m.items.length > 0)
  const firstMealTime = mealsWithTime.length > 0 ? mealsWithTime[0].time : null
  const lastMealTime = mealsWithTime.length > 1 ? mealsWithTime[mealsWithTime.length - 1].time : firstMealTime

  const nutrientDensity = totalMealCal > 0
    ? Math.min(100, Math.round((mealCalories.reduce((sum, m) => sum + m.protein, 0) / totalMealCal) * 1000))
    : 0

  return (
    <div className="space-y-4">
      <NutritionModeSelector user={user} setNutritionMode={setNutritionMode} />

      <motion.div variants={staggerItem} className="crystal-card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Brain size={16} className="text-vf-social" />
          <h3 className="text-sm font-display font-bold text-vf-text">AI Daily Analysis</h3>
        </div>

        <div className="p-3 rounded-xl bg-vf-surface1 border border-white/[0.04]">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={12} className="text-vf-accent" />
            <span className="text-[10px] font-bold text-vf-accent uppercase tracking-wider">Protein Timing</span>
          </div>
          <p className="text-xs text-vf-dim leading-relaxed">
            {today.proteinConsumed < user.proteinTarget * 0.5
              ? `Only ${proteinPct}% of protein consumed so far. Front-load more protein at breakfast and lunch to support muscle protein synthesis throughout the day. Aim for 40-50g per meal.`
              : `Protein distribution is ${proteinPct >= 80 ? 'excellent' : 'decent'} at ${proteinPct}%. ${mealCalories[0]?.protein > 30 ? 'Strong breakfast protein start.' : 'Consider adding more protein to breakfast.'} Post-workout window is optimal for a 40g+ protein meal.`
            }
          </p>
        </div>

        <div className="p-3 rounded-xl bg-vf-surface1 border border-white/[0.04]">
          <div className="flex items-center gap-2 mb-2">
            <PieChart size={12} className="text-vf-nutrition" />
            <span className="text-[10px] font-bold text-vf-nutrition uppercase tracking-wider">Calorie Distribution</span>
          </div>
          <div className="space-y-2">
            {mealCalories.map((meal, i) => {
              const pct = totalMealCal > 0 ? Math.round((meal.calories / totalMealCal) * 100) : 0
              return (
                <div key={i}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-vf-dim font-bold">{meal.name}</span>
                    <span className="text-vf-secondary font-mono">{meal.calories} cal ({pct}%)</span>
                  </div>
                  <div className="h-1 rounded-full bg-vf-surface2 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-vf-nutrition"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-vf-surface1 border border-white/[0.04]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target size={12} className="text-vf-habits" />
              <span className="text-[10px] font-bold text-vf-habits uppercase tracking-wider">Macro Balance</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-lg font-display font-black font-mono ${macroBalanceScore >= 80 ? 'text-vf-nutrition' : macroBalanceScore >= 60 ? 'text-vf-accent' : 'text-vf-workout'}`}>
                {macroBalanceScore}
              </span>
              <span className="text-[9px] text-vf-muted">/100</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[
              { label: 'Protein', pct: proteinPct, color: '#E8B86D' },
              { label: 'Carbs', pct: carbPct, color: '#7EB8C9' },
              { label: 'Fat', pct: fatPct, color: '#E07A5F' },
            ].map((m, i) => (
              <div key={i} className="text-center">
                <div className="text-xs font-bold font-mono" style={{ color: m.color }}>{m.pct}%</div>
                <div className="text-[9px] text-vf-muted">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="crystal-card p-5">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <BarChart3 size={14} className="text-vf-nutrition" />
            <h3 className="text-sm font-display font-bold text-vf-text">Weekly Calorie Trend</h3>
          </div>
          <div className="text-right">
            <span className="text-xs text-vf-secondary font-mono">{weeklyAvg}</span>
            <span className="text-[9px] text-vf-muted"> avg/day</span>
          </div>
        </div>
        <div className="mt-4">
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={weeklyData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#78716C', fontSize: 10 }} />
              <Tooltip
                cursor={{ fill: 'rgba(129,178,154,0.06)' }}
                contentStyle={{ backgroundColor: '#1C1917', border: '1px solid rgba(250,250,249,0.08)', borderRadius: '8px', fontSize: '10px', color: '#FAFAF9' }}
                formatter={(value) => [`${value} cal`, '']}
                labelFormatter={(label) => label}
              />
              <Bar dataKey="calories" radius={[4, 4, 0, 0]}>
                {weeklyData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.calories > entry.target ? '#E07A5F' : '#81B29A'}
                    opacity={index === weeklyData.length - 1 ? 1 : 0.7}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-4 mt-2">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-nutrition" /><span className="text-[10px] text-vf-dim">Under target</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-workout" /><span className="text-[10px] text-vf-dim">Over target</span></div>
          <span className="text-[10px] text-vf-muted font-mono">Target: {user.calorieTarget}</span>
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="crystal-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Clock size={14} className="text-vf-accent" />
          <h3 className="text-sm font-display font-bold text-vf-text">Eating Window</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <div className="text-center">
                <span className="text-xs text-vf-dim font-bold">First Meal</span>
                <div className="text-sm font-display font-bold text-vf-text mt-0.5">{firstMealTime || '--'}</div>
              </div>
              <ArrowRight size={14} className="text-vf-muted" />
              <div className="text-center">
                <span className="text-xs text-vf-dim font-bold">Last Meal</span>
                <div className="text-sm font-display font-bold text-vf-text mt-0.5">{lastMealTime || '--'}</div>
              </div>
            </div>
            <div className="h-2 rounded-full bg-vf-surface2 overflow-hidden relative">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-vf-accent to-vf-nutrition"
                initial={{ width: 0 }}
                animate={{ width: mealsWithTime.length > 1 ? '65%' : mealsWithTime.length === 1 ? '20%' : '0%' }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </div>
        <p className="text-xs text-vf-dim mt-3 leading-relaxed">
          {mealsWithTime.length > 1
            ? `Your eating window spans from ${firstMealTime} to ${lastMealTime}. A tighter eating window (8-10 hours) can support metabolic health and recovery.`
            : 'Log more meals to see your eating window analysis.'
          }
        </p>
      </motion.div>

      <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
        <div className="crystal-card p-4 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5 mb-1">
            <Shield size={12} className="text-vf-nutrition" />
            <span className="text-[10px] font-bold text-vf-dim uppercase tracking-wider">Density</span>
          </div>
          <ProgressRing value={nutrientDensity} max={100} size={64} strokeWidth={5} color="#81B29A" bgColor="#292524">
            <span className="text-sm font-display font-black text-vf-text font-mono">{nutrientDensity}</span>
          </ProgressRing>
          <span className="text-[9px] text-vf-muted text-center">Nutrient Score</span>
        </div>

        <div className="crystal-card p-4 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5 mb-1">
            <Flame size={12} className="text-vf-accent" />
            <span className="text-[10px] font-bold text-vf-dim uppercase tracking-wider">Protein</span>
          </div>
          <ProgressRing value={weeklyProteinAvg} max={user.proteinTarget} size={64} strokeWidth={5} color="#E8B86D" bgColor="#292524">
            <span className="text-sm font-display font-black text-vf-text font-mono">{weeklyProteinAvg}g</span>
          </ProgressRing>
          <span className="text-[9px] text-vf-muted text-center">Weekly Avg vs {user.proteinTarget}g</span>
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="crystal-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} className="text-vf-social" />
          <h3 className="text-sm font-display font-bold text-vf-text">Recommendations</h3>
        </div>
        <div className="space-y-3">
          {generateRecommendations(today, user, meals, weeklyProteinAvg).map((rec, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-3 p-3 rounded-xl bg-vf-surface1 border border-white/[0.04]"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`w-7 h-7 rounded-lg ${rec.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                <rec.icon size={14} className={rec.color} />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-bold text-vf-text">{rec.title}</span>
                <p className="text-[10px] text-vf-dim mt-0.5 leading-relaxed">{rec.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="crystal-card p-5">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp size={14} className="text-vf-nutrition" />
          <h3 className="text-sm font-display font-bold text-vf-text">7-Day Macro Trend</h3>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={[
            { day: 'Mon', p: 168, c: 290, f: 65 },
            { day: 'Tue', p: 192, c: 310, f: 72 },
            { day: 'Wed', p: 155, c: 280, f: 60 },
            { day: 'Thu', p: 188, c: 300, f: 68 },
            { day: 'Fri', p: 205, c: 320, f: 75 },
            { day: 'Sat', p: 178, c: 280, f: 70 },
            { day: 'Sun', p: today.proteinConsumed, c: today.carbsConsumed, f: today.fatConsumed },
          ]} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#78716C', fontSize: 10 }} />
            <Tooltip
              cursor={{ fill: 'rgba(129,178,154,0.06)' }}
              contentStyle={{ backgroundColor: '#1C1917', border: '1px solid rgba(250,250,249,0.08)', borderRadius: '8px', fontSize: '10px', color: '#FAFAF9' }}
            />
            <Bar dataKey="p" stackId="a" fill="#E8B86D" />
            <Bar dataKey="c" stackId="a" fill="#7EB8C9" />
            <Bar dataKey="f" stackId="a" fill="#E07A5F" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-accent" /><span className="text-[10px] text-vf-dim">Protein</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-habits" /><span className="text-[10px] text-vf-dim">Carbs</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-workout" /><span className="text-[10px] text-vf-dim">Fat</span></div>
        </div>
      </motion.div>
    </div>
  )
}
