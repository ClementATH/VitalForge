import React, { useState, useRef, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../hooks/useStore'
import {
  Wine, Ban, Moon, Droplets, Activity, Brain,
  Sparkles, Send, ArrowRight, TrendingUp, TrendingDown, AlertTriangle,
  Plus, Minus, Check, Target, Flame, Shield, Zap, Clock, BarChart3, ChevronRight, Pencil, Trash2
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts'
import { staggerContainer, staggerItem, SPRING_SMOOTH } from '../lib/animations'
import WellnessGauge from '../components/WellnessGauge'
import AddHabitModal, { ICON_MAP } from '../components/AddHabitModal'

const habitConfig = [
  { key: 'sleep', label: 'Sleep', icon: Moon, unit: 'hrs', color: '#7EB8C9', target: 8, step: 0.5, min: 0, max: 14 },
  { key: 'water', label: 'Water', icon: Droplets, unit: 'gl', color: '#81B29A', target: 10, step: 1, min: 0, max: 20 },
  { key: 'sedentary', label: 'Active', icon: Activity, unit: 'hrs', color: '#C9A0DC', target: 4, inverse: true, step: 0.5, min: 0, max: 16 },
  { key: 'meditation', label: 'Mindful', icon: Brain, unit: '', color: '#E8B86D', target: 1, isBool: true },
  { key: 'alcohol', label: 'Alcohol', icon: Wine, unit: 'drinks', color: '#E07A5F', inverse: true, target: 0, step: 1, min: 0, max: 20 },
  { key: 'smoking', label: 'Smoke', icon: Ban, unit: 'cigs', color: '#E07070', inverse: true, target: 0, step: 1, min: 0, max: 40 },
]

// ── Typing dots ──
function TypingDots() {
  return (
    <div className="flex gap-1.5 py-2 px-1">
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-vf-dim" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
      ))}
    </div>
  )
}

// ── Interactive Habit Card ──
function HabitCard({ config, data, history, onUpdate }) {
  const statusColor = data.status === 'green' ? '#6ECB8B' : data.status === 'yellow' ? '#F0B060' : '#E07070'

  const handleIncrement = (e) => {
    e.stopPropagation()
    if (config.isBool) {
      onUpdate(config.key, !data.today)
    } else {
      const newVal = Math.min((data.today || 0) + config.step, config.max)
      onUpdate(config.key, newVal)
    }
  }

  const handleDecrement = (e) => {
    e.stopPropagation()
    if (config.isBool) {
      onUpdate(config.key, !data.today)
    } else {
      const newVal = Math.max((data.today || 0) - config.step, config.min)
      onUpdate(config.key, newVal)
    }
  }

  return (
    <motion.div variants={staggerItem} className="crystal-card p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${config.color}15` }}>
            <config.icon size={14} style={{ color: config.color }} />
          </div>
          <div className="text-xs font-bold text-vf-text">{config.label}</div>
        </div>
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor }} />
      </div>

      {/* Value + Controls */}
      {config.isBool ? (
        <button
          onClick={handleIncrement}
          className={`w-full py-2 rounded-xl text-sm font-display font-bold transition-all mb-2 ${
            data.today
              ? 'bg-vf-success/15 text-vf-success border border-vf-success/20'
              : 'bg-vf-surface2 text-vf-dim border border-white/[0.04]'
          }`}
        >
          {data.today ? <><Check size={14} className="inline mr-1" /> Done</> : 'Tap to log'}
        </button>
      ) : (
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={handleDecrement}
            className="w-8 h-8 rounded-lg bg-vf-surface2 flex items-center justify-center text-vf-dim active:scale-90 transition-transform"
          >
            <Minus size={14} />
          </button>
          <div className="text-center">
            <div className="text-lg font-display font-black text-vf-text">{data.today}</div>
            <div className="text-[9px] text-vf-muted -mt-0.5">{config.unit}</div>
          </div>
          <button
            onClick={handleIncrement}
            className="w-8 h-8 rounded-lg bg-vf-surface2 flex items-center justify-center text-vf-dim active:scale-90 transition-transform"
          >
            <Plus size={14} />
          </button>
        </div>
      )}

      {/* 7-day heatmap */}
      <div className="flex gap-1">
        {(history || []).map((dayVal, j) => {
          const max = config.target || 1
          const normalized = config.inverse
            ? Math.max(0, 1 - (dayVal / (max + 2)))
            : Math.min(1, dayVal / max)
          return (
            <div
              key={j}
              className={`flex-1 h-5 rounded-md ${j === (history || []).length - 1 ? 'ring-1 ring-white/15' : ''}`}
              style={{ backgroundColor: config.color, opacity: 0.15 + normalized * 0.75 }}
            />
          )
        })}
      </div>
      <div className="flex justify-between text-[8px] text-vf-muted mt-1">
        <span>Mon</span>
        <span>Today</span>
      </div>
    </motion.div>
  )
}

// ── Sparkline Mini Chart ──
function Sparkline({ data, color, height = 32 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data.map((v, i) => ({ v, i }))}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}

// ── Habit Score Ring ──
function HabitScoreRing({ label, score, color, icon: Icon }) {
  const circumference = 2 * Math.PI * 18
  const offset = circumference - (score / 100) * circumference
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative">
        <svg width="48" height="48" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="18" fill="none" stroke="#292524" strokeWidth="4" />
          <motion.circle
            cx="24" cy="24" r="18" fill="none" stroke={color} strokeWidth="4"
            strokeLinecap="round" strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            transform="rotate(-90 24 24)"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon size={14} style={{ color }} />
        </div>
      </div>
      <div className="text-[10px] font-bold text-vf-dim">{label}</div>
      <div className="text-xs font-display font-black text-vf-text">{score}%</div>
    </div>
  )
}

// ── Rich Insights View ──
function InsightsView({ habits, habitHistory, wellnessScore }) {
  const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  // Compute individual habit scores
  const habitScores = useMemo(() => {
    const sleepScore = Math.round(Math.min((habits.sleep.today / 8) * 100, 100))
    const waterScore = Math.round(Math.min((habits.water.today / (habits.water.target || 10)) * 100, 100))
    const activityScore = habits.sedentary.today <= 4 ? 100 : habits.sedentary.today <= 6 ? 70 : habits.sedentary.today <= 8 ? 40 : 15
    const mindScore = habits.meditation.today ? 100 : 30
    const alcoholScore = habits.alcohol.today === 0 ? 100 : habits.alcohol.today <= 1 ? 50 : 10
    const smokeScore = habits.smoking.today === 0 ? 100 : 0
    return { sleepScore, waterScore, activityScore, mindScore, alcoholScore, smokeScore }
  }, [habits])

  // Weekly wellness trend
  const weeklyWellness = useMemo(() => {
    return dayLabels.map((day, i) => {
      const sl = habitHistory.sleep[i] || 0
      const wa = habitHistory.water[i] || 0
      const sed = habitHistory.sedentary[i] || 0
      const med = habitHistory.meditation[i] || 0
      const alc = habitHistory.alcohol[i] || 0
      // Simplified wellness calc per day
      let s = 0, c = 0
      s += sl >= 8 ? 100 : sl >= 7 ? 80 : sl >= 6 ? 50 : 20; c++
      s += (wa / 10) >= 1 ? 100 : (wa / 10) >= 0.7 ? 70 : 40; c++
      s += sed <= 4 ? 100 : sed <= 6 ? 60 : 30; c++
      s += med ? 100 : 30; c++
      s += alc === 0 ? 100 : 40; c++
      return { day, score: Math.round(s / c) }
    })
  }, [habitHistory])

  // Dynamic correlations from actual data
  const correlations = useMemo(() => {
    const results = []
    const sleepArr = habitHistory.sleep || []
    const waterArr = habitHistory.water || []
    const alcArr = habitHistory.alcohol || []
    const medArr = habitHistory.meditation || []
    const sedArr = habitHistory.sedentary || []

    // Sleep analysis
    const lowSleepDays = sleepArr.filter(s => s < 7).length
    const avgSleep = sleepArr.reduce((a, b) => a + b, 0) / sleepArr.length
    if (lowSleepDays >= 2) {
      results.push({
        icon1: Moon, icon2: TrendingDown, color1: '#7EB8C9', color2: '#E07A5F',
        text: `${lowSleepDays} of 7 days below 7hrs sleep — linked to ${Math.round(lowSleepDays * 4)}% performance drop`,
        conf: Math.min(75 + lowSleepDays * 5, 98), impact: 'high',
      })
    } else {
      results.push({
        icon1: Moon, icon2: TrendingUp, color1: '#7EB8C9', color2: '#6ECB8B',
        text: `Avg ${avgSleep.toFixed(1)}hrs sleep — solid recovery foundation for training`,
        conf: 88, impact: 'positive',
      })
    }

    // Water analysis
    const goodWaterDays = waterArr.filter(w => w >= 8).length
    results.push({
      icon1: Droplets, icon2: goodWaterDays >= 4 ? TrendingUp : AlertTriangle,
      color1: '#81B29A', color2: goodWaterDays >= 4 ? '#6ECB8B' : '#F0B060',
      text: goodWaterDays >= 4
        ? `${goodWaterDays}/7 days at 8+ glasses — great hydration consistency`
        : `Only ${goodWaterDays}/7 days at target — dehydration reduces strength up to 25%`,
      conf: 85, impact: goodWaterDays >= 4 ? 'positive' : 'medium',
    })

    // Alcohol analysis
    const drinkDays = alcArr.filter(a => a > 0).length
    if (drinkDays > 0) {
      results.push({
        icon1: Wine, icon2: AlertTriangle, color1: '#E07A5F', color2: '#E07070',
        text: `Alcohol on ${drinkDays}/7 days — correlates with ${drinkDays * 6}% lower recovery quality`,
        conf: 93, impact: 'high',
      })
    } else {
      results.push({
        icon1: Wine, icon2: Shield, color1: '#E07A5F', color2: '#6ECB8B',
        text: 'Zero alcohol this week — optimal for muscle protein synthesis and sleep quality',
        conf: 97, impact: 'positive',
      })
    }

    // Meditation analysis
    const medDays = medArr.filter(m => m > 0).length
    results.push({
      icon1: Brain, icon2: medDays >= 4 ? TrendingUp : Zap,
      color1: '#E8B86D', color2: medDays >= 4 ? '#6ECB8B' : '#F0B060',
      text: medDays >= 4
        ? `${medDays}/7 days mindful — linked to +${medDays * 2}% training focus and lower cortisol`
        : `Only ${medDays}/7 mindful days — adding 2 more could boost focus by ~10%`,
      conf: 78 + medDays * 2, impact: medDays >= 4 ? 'positive' : 'medium',
    })

    // Sedentary analysis
    const highSedDays = sedArr.filter(s => s > 6).length
    if (highSedDays >= 3) {
      results.push({
        icon1: Activity, icon2: AlertTriangle, color1: '#C9A0DC', color2: '#E07070',
        text: `${highSedDays} days with 6+ sedentary hours — mobility and recovery may be impacted`,
        conf: 80, impact: 'medium',
      })
    }

    return results
  }, [habitHistory])

  // Personalized recommendations
  const recommendations = useMemo(() => {
    const recs = []
    if (habits.sleep.today < 7) recs.push({ icon: Moon, color: '#7EB8C9', text: 'Aim for 7.5+ hours tonight. Try dimming screens 1 hour before bed and keeping your room at 65-68F.' })
    if (habits.water.today < 6) recs.push({ icon: Droplets, color: '#81B29A', text: `You're at ${habits.water.today} glasses. Set a reminder to drink 1 glass every 90 minutes to close the gap.` })
    if (!habits.meditation.today) recs.push({ icon: Brain, color: '#E8B86D', text: 'A 5-minute breathing session before your workout can improve focus and mind-muscle connection.' })
    if (habits.sedentary.today > 6) recs.push({ icon: Activity, color: '#C9A0DC', text: `${habits.sedentary.today}hrs seated today. Take a 5-min walk break — even light movement improves blood flow and recovery.` })
    if (habits.alcohol.today > 0) recs.push({ icon: Wine, color: '#E07A5F', text: 'Alcohol disrupts REM sleep and protein synthesis. Consider sparkling water with lime as an alternative.' })
    if (recs.length === 0) recs.push({ icon: Flame, color: '#6ECB8B', text: 'All habits on track today. Keep this consistency going — your body is in prime recovery mode.' })
    return recs
  }, [habits])

  // Habit streaks
  const streaks = useMemo(() => {
    const calcStreak = (arr, test) => {
      let streak = 0
      for (let i = arr.length - 1; i >= 0; i--) {
        if (test(arr[i])) streak++
        else break
      }
      return streak
    }
    return [
      { label: 'Sleep 7+', streak: calcStreak(habitHistory.sleep, v => v >= 7), color: '#7EB8C9', icon: Moon },
      { label: 'Water 8+', streak: calcStreak(habitHistory.water, v => v >= 8), color: '#81B29A', icon: Droplets },
      { label: 'No Alcohol', streak: calcStreak(habitHistory.alcohol, v => v === 0), color: '#E07A5F', icon: Shield },
      { label: 'Meditation', streak: calcStreak(habitHistory.meditation, v => v > 0), color: '#E8B86D', icon: Brain },
    ]
  }, [habitHistory])

  return (
    <motion.div
      key="insights"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0 }}
      className="space-y-3"
    >
      {/* Habit Score Breakdown */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Target size={14} className="text-vf-habits" />
          <span className="text-xs font-bold text-vf-text">Habit Score Breakdown</span>
          <span className="ml-auto text-xs font-display font-black" style={{ color: wellnessScore >= 70 ? '#6ECB8B' : wellnessScore >= 50 ? '#E8B86D' : '#E07070' }}>
            {wellnessScore}/100
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <HabitScoreRing label="Sleep" score={habitScores.sleepScore} color="#7EB8C9" icon={Moon} />
          <HabitScoreRing label="Hydration" score={habitScores.waterScore} color="#81B29A" icon={Droplets} />
          <HabitScoreRing label="Activity" score={habitScores.activityScore} color="#C9A0DC" icon={Activity} />
          <HabitScoreRing label="Mindful" score={habitScores.mindScore} color="#E8B86D" icon={Brain} />
          <HabitScoreRing label="Alcohol" score={habitScores.alcoholScore} color="#E07A5F" icon={Shield} />
          <HabitScoreRing label="Smoke" score={habitScores.smokeScore} color="#E07070" icon={Ban} />
        </div>
      </motion.div>

      {/* Habit Streaks */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex items-center gap-2 mb-3">
          <Flame size={14} className="text-vf-accent" />
          <span className="text-xs font-bold text-vf-text">Active Streaks</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {streaks.map(s => (
            <div key={s.label} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-vf-surface2/60 border border-white/[0.04]">
              <s.icon size={14} style={{ color: s.color }} />
              <div className="flex-1">
                <div className="text-[10px] text-vf-dim font-bold">{s.label}</div>
                <div className="text-sm font-display font-black text-vf-text">{s.streak}<span className="text-[9px] text-vf-muted ml-0.5">days</span></div>
              </div>
              {s.streak >= 5 && <Flame size={12} className="text-vf-accent" />}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Wellness Trend */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={14} className="text-vf-habits" />
          <span className="text-xs font-bold text-vf-text">7-Day Wellness Trend</span>
          <span className="ml-auto text-[10px] font-mono text-vf-dim">
            Avg: {Math.round(weeklyWellness.reduce((s, d) => s + d.score, 0) / 7)}
          </span>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={weeklyWellness} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#78716C', fontSize: 10 }} />
            <Tooltip
              cursor={{ fill: 'rgba(126,184,201,0.06)' }}
              contentStyle={{ backgroundColor: '#1C1917', border: '1px solid rgba(250,250,249,0.08)', borderRadius: '8px', fontSize: '10px', color: '#FAFAF9' }}
              formatter={(val) => [`${val}/100`, 'Score']}
            />
            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
              {weeklyWellness.map((entry, i) => (
                <Cell key={i} fill={entry.score >= 70 ? '#6ECB8B' : entry.score >= 50 ? '#E8B86D' : '#E07070'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Cross-Domain Correlations */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={14} className="text-vf-social" />
          <span className="text-xs font-bold text-vf-text">Cross-Domain Correlations</span>
        </div>
        <p className="text-[10px] text-vf-dim mb-3">AI-analyzed patterns from your habit data</p>
      </motion.div>

      {correlations.map((c, i) => (
        <motion.div key={i} variants={staggerItem} className="crystal-card p-4">
          <div className="flex items-start gap-3">
            <div className="flex items-center gap-1.5 bg-vf-surface2 px-2 py-1.5 rounded-lg border border-white/[0.04] shrink-0">
              <c.icon1 size={14} style={{ color: c.color1 }} />
              <ArrowRight size={10} className="text-vf-dim" />
              <c.icon2 size={14} style={{ color: c.color2 }} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-vf-text">{c.text}</div>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-1.5 rounded-full bg-vf-surface2 overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: c.color1 }} initial={{ width: 0 }} animate={{ width: `${c.conf}%` }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} />
                </div>
                <span className="text-[10px] font-mono text-vf-dim">{c.conf}%</span>
                <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  c.impact === 'high' ? 'bg-vf-danger/15 text-vf-danger'
                  : c.impact === 'positive' ? 'bg-vf-success/15 text-vf-success'
                  : 'bg-vf-habits/15 text-vf-habits'
                }`}>
                  {c.impact}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Sleep Trend Sparkline */}
      <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
        <div className="crystal-card p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Moon size={12} className="text-vf-habits" />
            <span className="text-[10px] font-bold text-vf-dim">Sleep Trend</span>
          </div>
          <Sparkline data={habitHistory.sleep} color="#7EB8C9" />
          <div className="flex justify-between text-[9px] text-vf-muted mt-1">
            <span>Mon</span>
            <span className="font-mono text-vf-secondary">{habits.sleep.today}h today</span>
          </div>
        </div>
        <div className="crystal-card p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Droplets size={12} className="text-vf-nutrition" />
            <span className="text-[10px] font-bold text-vf-dim">Water Trend</span>
          </div>
          <Sparkline data={habitHistory.water} color="#81B29A" />
          <div className="flex justify-between text-[9px] text-vf-muted mt-1">
            <span>Mon</span>
            <span className="font-mono text-vf-secondary">{habits.water.today}gl today</span>
          </div>
        </div>
      </motion.div>

      {/* Personalized Recommendations */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex items-center gap-2 mb-3">
          <Zap size={14} className="text-vf-accent" />
          <span className="text-xs font-bold text-vf-text">Personalized Actions</span>
        </div>
        <div className="space-y-2.5">
          {recommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-vf-surface2/40 border border-white/[0.03]">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${rec.color}15` }}>
                <rec.icon size={13} style={{ color: rec.color }} />
              </div>
              <p className="text-[11px] text-vf-secondary leading-relaxed flex-1">{rec.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function HabitsScreen() {
  const { habits, habitHistory, chatMessages, sendAIMessage, getWellnessScore, updateHabit, customHabitConfigs, addCustomHabit, removeCustomHabit, addToast } = useStore()
  const [view, setView] = useState('track')
  const [chatInput, setChatInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const chatEndRef = useRef(null)

  const wellnessScore = getWellnessScore()

  // Merge built-in + custom habit configs
  const resolvedCustomConfigs = (customHabitConfigs || []).map(c => ({
    ...c,
    icon: ICON_MAP[c.icon] || ICON_MAP.Star,
  }))
  const allHabitConfigs = [...habitConfig, ...resolvedCustomConfigs]

  const handleAddHabit = (config) => {
    addCustomHabit(config)
    addToast(`Added "${config.label}" habit`, 'success')
  }

  const handleRemoveHabit = (key) => {
    removeCustomHabit(key)
    addToast('Habit removed', 'success')
  }

  useEffect(() => {
    if (view === 'ai') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [chatMessages, isTyping, view])

  const handleChatSubmit = () => {
    if (!chatInput.trim()) return
    const text = chatInput.trim()
    setChatInput('')
    setIsTyping(true)
    sendAIMessage(text)
    setTimeout(() => setIsTyping(false), 1500)
  }

  return (
    <>
    <motion.div className="space-y-4 pb-24" variants={staggerContainer} initial="hidden" animate="show">

      {/* Header */}
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-black text-vf-text">Habits</h1>
        <div className="flex gap-1 p-1 rounded-2xl bg-vf-surface1/60 border border-white/[0.04]">
          {['track', 'insights', 'ai'].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                view === v
                  ? 'bg-vf-habits/15 text-vf-habits border border-vf-habits/20'
                  : 'text-vf-muted'
              }`}
            >
              {v === 'ai' && <Sparkles size={10} className="inline mr-1" />}
              {v === 'ai' ? 'Coach' : v}
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {view === 'track' && (
          <motion.div key="track" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">

            {/* Wellness Score */}
            <motion.div variants={staggerItem} className="crystal-card p-5 text-center">
              <h2 className="text-[10px] font-bold text-vf-dim uppercase tracking-widest mb-2">Daily Wellness Score</h2>
              <WellnessGauge score={wellnessScore} size="lg" />
            </motion.div>

            {/* Habit Cards Grid */}
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold text-vf-dim uppercase tracking-wider">{allHabitConfigs.length} habits</span>
              {resolvedCustomConfigs.length > 0 && (
                <button onClick={() => setEditMode(!editMode)} className="flex items-center gap-1 text-[10px] font-bold text-vf-dim">
                  <Pencil size={10} /> {editMode ? 'Done' : 'Edit'}
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {allHabitConfigs.map(h => {
                const data = habits[h.key]
                if (!data) return null
                return (
                  <div key={h.key} className="relative">
                    <HabitCard
                      config={h}
                      data={data}
                      history={habitHistory[h.key] || []}
                      onUpdate={updateHabit}
                    />
                    {editMode && h.key.startsWith('custom_') && (
                      <motion.button
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        onClick={() => handleRemoveHabit(h.key)}
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center z-10 shadow-lg"
                      >
                        <Trash2 size={10} className="text-white" />
                      </motion.button>
                    )}
                  </div>
                )
              })}
              {/* Add Habit Card */}
              <motion.button
                variants={staggerItem}
                onClick={() => setShowAddModal(true)}
                className="crystal-card p-3 flex flex-col items-center justify-center gap-2 border-dashed border border-white/[0.08] min-h-[140px]"
              >
                <div className="w-10 h-10 rounded-xl bg-vf-surface2 flex items-center justify-center">
                  <Plus size={18} className="text-vf-dim" />
                </div>
                <span className="text-[10px] font-bold text-vf-dim">Add Habit</span>
              </motion.button>
            </div>
          </motion.div>
        )}

        {view === 'insights' && (
          <InsightsView habits={habits} habitHistory={habitHistory} wellnessScore={wellnessScore} />
        )}

        {view === 'ai' && (
          <motion.div key="ai" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-[calc(100vh-220px)]">

            <div className="flex-1 overflow-y-auto space-y-3 px-1">
              <div className="text-center py-3">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-vf-social to-vf-accent mx-auto flex items-center justify-center mb-3">
                  <Sparkles size={22} className="text-white" />
                </div>
                <h3 className="text-sm font-bold text-vf-text">VitalForge AI Coach</h3>
                <p className="text-[10px] text-vf-dim mt-1">Ask about habits, macros, recovery, or training</p>
              </div>

              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-vf-accent text-vf-bg rounded-br-sm font-medium'
                      : 'crystal-card rounded-bl-sm text-vf-secondary'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="crystal-card rounded-2xl rounded-bl-sm px-4 py-3">
                    <TypingDots />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="pt-3">
              <div className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleChatSubmit()}
                  placeholder="Message AI Coach..."
                  className="w-full bg-vf-surface1 border border-white/[0.06] rounded-2xl pl-4 pr-12 py-3.5 text-sm text-vf-text placeholder-vf-muted focus:outline-none focus:border-vf-social/30"
                />
                <button
                  onClick={handleChatSubmit}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    chatInput.trim() ? 'bg-vf-social text-white' : 'bg-vf-surface3 text-vf-dim'
                  }`}
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>

    <AddHabitModal
      isOpen={showAddModal}
      onClose={() => setShowAddModal(false)}
      onAdd={handleAddHabit}
    />
    </>
  )
}
