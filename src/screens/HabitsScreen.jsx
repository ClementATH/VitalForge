import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../hooks/useStore'
import ProgressRing from '../components/ProgressRing'
import {
  Wine, Ban, Moon, Droplets, Armchair, Brain,
  ArrowUp, Microscope, Zap, Dumbbell, Footprints, Heart, Frown,
  Sparkles, Send,
} from 'lucide-react'
import { staggerContainer, staggerItem, SPRING_SMOOTH } from '../lib/animations'

const habitIcons = {
  alcohol: Wine,
  smoking: Ban,
  sleep: Moon,
  water: Droplets,
  sedentary: Armchair,
  meditation: Brain,
}

const habitConfig = [
  { key: 'alcohol', label: 'Alcohol', unit: 'drinks', goodDir: 'low', color: '#FF6B35' },
  { key: 'smoking', label: 'Smoking', unit: 'cigs', goodDir: 'low', color: '#FF3366' },
  { key: 'sleep', label: 'Sleep', unit: 'hrs', goodDir: 'high', color: '#3B82F6' },
  { key: 'water', label: 'Water', unit: 'glasses', goodDir: 'high', color: '#06B6D4' },
  { key: 'sedentary', label: 'Sedentary', unit: 'hrs', goodDir: 'low', color: '#8B5CF6' },
  { key: 'meditation', label: 'Mindful', unit: 'days/wk', goodDir: 'high', color: '#EC4899' },
]

const statusColors = { green: '#00E5A0', yellow: '#F59E0B', red: '#FF3366' }

function HabitCard({ config, data, history, onTap }) {
  const Icon = habitIcons[config.key]
  return (
    <motion.button
      variants={staggerItem}
      whileTap={{ scale: 0.97 }}
      onClick={onTap}
      className="glass-card p-4 card-hover w-full text-left"
      aria-label={`${config.label}: ${typeof data.today === 'boolean' ? (data.today ? 'done' : 'not done') : data.today} ${config.unit}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${config.color}15` }}
            whileTap={{ scale: 0.85, rotate: 5 }}
          >
            <Icon size={18} style={{ color: config.color }} />
          </motion.div>
          <div>
            <div className="text-sm font-display font-bold text-vf-text">{config.label}</div>
            <div className="text-[10px] text-vf-muted">
              {config.goodDir === 'low'
                ? (data.daysClean !== undefined ? `${data.daysClean} days clean` : `Avg: ${data.weekAvg}/${config.unit}`)
                : `Target: ${data.target} ${config.unit}`
              }
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.div
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: statusColors[data.status] }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
          <span className="text-lg font-display font-black" style={{ color: statusColors[data.status] }}>
            {typeof data.today === 'boolean' ? (data.today ? '\u2713' : '\u2014') : data.today}
          </span>
        </div>
      </div>

      <div className="flex gap-1">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => {
          const val = history?.[i]
          let isGood = false
          if (config.goodDir === 'low') {
            isGood = (val || 0) === 0
          } else if (config.key === 'meditation') {
            isGood = val === 1
          } else if (config.key === 'sleep') {
            isGood = val >= 7
          } else if (config.key === 'water') {
            isGood = val >= 8
          } else {
            isGood = val <= (data.target || 5)
          }
          const dayOfWeek = new Date().getDay()
          const isToday = i === (dayOfWeek === 0 ? 6 : dayOfWeek - 1)
          return (
            <div key={i} className="flex-1 text-center">
              <div className="text-[8px] text-vf-muted mb-1">{d}</div>
              <motion.div
                className={`h-6 rounded-md ${isToday ? 'ring-1 ring-vf-text/30' : ''}`}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.05 * i + 0.1, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: isGood ? `${config.color}30` : 'rgba(255,51,102,0.15)',
                  borderBottom: `2px solid ${isGood ? config.color : '#FF336640'}`,
                  transformOrigin: 'bottom',
                }}
              />
            </div>
          )
        })}
      </div>
    </motion.button>
  )
}

function TypingDots() {
  return (
    <div className="flex gap-1.5 py-2 px-1">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-vf-dim"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  )
}

const correlationIcons = [
  { left: Moon, right: Dumbbell },
  { left: Wine, right: Heart },
  { left: Footprints, right: Moon },
  { left: Brain, right: Dumbbell },
  { left: Droplets, right: Zap },
  { left: Armchair, right: Frown },
]

export default function HabitsScreen() {
  const { habits, habitHistory, updateHabit, addWater, today, user, chatMessages, addChatMessage, addToast } = useStore()
  const [view, setView] = useState('track')
  const [chatInput, setChatInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef(null)

  const greenCount = Object.values(habits).filter(h => h.status === 'green').length
  const totalHabits = Object.keys(habits).length
  const overallScore = Math.round((greenCount / totalHabits) * 100)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, isTyping])

  const handleHabitTap = (key) => {
    const habit = habits[key]
    if (key === 'water') { addWater(); addToast('+1 glass of water'); return }
    if (key === 'meditation') { updateHabit('meditation', !habit.today); addToast(habit.today ? 'Meditation unmarked' : 'Meditation logged!'); return }
    if (key === 'alcohol' || key === 'smoking') { updateHabit(key, habit.today + 1); addToast(`+1 ${key} logged`); return }
    if (key === 'sleep') {
      const vals = [6, 6.5, 7, 7.5, 8, 8.5]
      const next = vals[(vals.indexOf(habit.today) + 1) % vals.length] || 7
      updateHabit('sleep', next); addToast(`Sleep set to ${next}h`); return
    }
    if (key === 'sedentary') { updateHabit('sedentary', Math.max(0, habit.today - 0.5)); addToast('Sedentary -30min') }
  }

  const generateMockResponse = (userMsg) => {
    const msg = userMsg.toLowerCase()
    const proteinPct = Math.round((today.proteinConsumed / user.proteinTarget) * 100)
    if (msg.includes('protein')) {
      return `Your protein is at ${today.proteinConsumed}g of ${user.proteinTarget}g (${proteinPct}%). ${proteinPct >= 80 ? 'You\'re on track!' : `You need ${user.proteinTarget - today.proteinConsumed}g more. Try grilled chicken or a protein shake.`}`
    }
    if (msg.includes('sleep')) {
      return `You logged ${today.sleepHours}h of sleep (quality: ${today.sleepQuality}). ${today.sleepHours >= 7.5 ? 'Good sleep! This should support recovery.' : 'Below 7.5h \u2014 try cutting caffeine after 2 PM and setting a consistent bedtime.'}`
    }
    if (msg.includes('water')) {
      return `You've had ${today.waterGlasses} of ${today.waterTarget} glasses. ${today.waterGlasses >= 8 ? 'Hydration on point!' : `Drink ${today.waterTarget - today.waterGlasses} more glasses before bed.`}`
    }
    if (msg.includes('workout') || msg.includes('exercise')) {
      return `${today.workoutCompleted ? 'Great job \u2014 workout is done today!' : 'You haven\'t worked out yet today.'} You've been active for ${today.activeMinutes} minutes with ${today.steps.toLocaleString()} steps.`
    }
    if (msg.includes('calorie') || msg.includes('food') || msg.includes('eat')) {
      return `You've consumed ${today.caloriesConsumed} of ${user.calorieTarget} calories. ${user.calorieTarget - today.caloriesConsumed > 500 ? 'You have plenty of room for a solid dinner.' : 'You\'re close to your target \u2014 pick something light and high-protein.'}`
    }
    return `Based on today's data: ${today.caloriesConsumed} cal consumed, ${proteinPct}% protein, ${today.waterGlasses}/${today.waterTarget} water, ${today.steps.toLocaleString()} steps, ${today.sleepHours}h sleep. You're ${overallScore >= 60 ? 'doing well' : 'below average'} overall. What would you like to focus on?`
  }

  const handleChatSubmit = () => {
    if (chatInput.trim().length === 0) return
    const userText = chatInput.trim()
    addChatMessage({ role: 'user', text: userText })
    setChatInput('')
    setIsTyping(true)
    setTimeout(() => {
      addChatMessage({ role: 'ai', text: generateMockResponse(userText) })
      setIsTyping(false)
    }, 1200)
  }

  const correlations = [
    { insight: 'Sleep < 7hrs \u2192 Squat performance drops 12%', confidence: 94, impact: 'high', trend: habitHistory.sleep.map(v => v >= 7 ? 1 : 0) },
    { insight: 'Alcohol within 48hrs \u2192 Recovery score -18%', confidence: 91, impact: 'high', trend: habitHistory.alcohol.map(v => v === 0 ? 1 : 0) },
    { insight: '10K+ steps days \u2192 Sleep quality improves 22%', confidence: 87, impact: 'medium', trend: [1, 0, 1, 1, 0, 1, 0] },
    { insight: 'Meditation days \u2192 Gym consistency +35%', confidence: 82, impact: 'medium', trend: habitHistory.meditation },
    { insight: 'Water > 8 glasses \u2192 Energy level +15%', confidence: 79, impact: 'medium', trend: habitHistory.water.map(v => v >= 8 ? 1 : 0) },
    { insight: '> 6hrs sedentary \u2192 Next-day motivation -20%', confidence: 76, impact: 'low', trend: habitHistory.sedentary.map(v => v <= 6 ? 1 : 0) },
  ]

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-xl font-display font-black text-vf-text">Habits AI</h1>
        <div className="flex gap-1.5">
          {['track', 'correlations', 'ai'].map(v => (
            <motion.button
              key={v}
              whileTap={{ scale: 0.92 }}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors ${
                view === v ? 'bg-vf-accent text-vf-bg' : 'bg-vf-card border border-vf-border text-vf-dim'
              }`}
            >
              {v}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {view === 'track' && (
          <motion.div
            key="track"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3"
          >
            <motion.div variants={staggerItem} className="glass-card-elevated p-5 accent-glow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-vf-accent/[0.03] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-5 relative">
                <ProgressRing value={overallScore} max={100} size={90} strokeWidth={7} color="#00E5A0">
                  <div className="text-center">
                    <div className="text-xl font-display font-black text-vf-accent">{overallScore}</div>
                    <div className="text-[8px] font-bold text-vf-muted uppercase">Score</div>
                  </div>
                </ProgressRing>
                <div className="flex-1">
                  <div className="text-sm font-display font-bold text-vf-text mb-1">Wellness Score</div>
                  <p className="text-xs text-vf-dim leading-relaxed">
                    {overallScore >= 80 ? 'Excellent habits today. Keep this consistency going.' :
                     overallScore >= 60 ? 'Good day so far. A few areas to improve before bed.' :
                     'Below average \u2014 focus on sleep and water to bounce back.'}
                  </p>
                  <div className="flex gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-vf-accent" />
                      <span className="text-[10px] text-vf-dim">{greenCount} On Track</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-vf-gold" />
                      <span className="text-[10px] text-vf-dim">{totalHabits - greenCount} Needs Work</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div className="space-y-3" variants={staggerContainer} initial="initial" animate="animate">
              {habitConfig.map((config) => (
                <HabitCard
                  key={config.key}
                  config={config}
                  data={habits[config.key]}
                  history={habitHistory[config.key]}
                  onTap={() => handleHabitTap(config.key)}
                />
              ))}
            </motion.div>
          </motion.div>
        )}

        {view === 'correlations' && (
          <motion.div
            key="correlations"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <motion.div variants={staggerItem} className="glass-card p-4 border-l-2 border-l-vf-accent relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-vf-accent/[0.03] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-2 mb-2 relative">
                <Microscope size={14} className="text-vf-accent" />
                <span className="text-xs font-bold text-vf-accent tracking-wider">CROSS-DOMAIN CORRELATIONS</span>
              </div>
              <p className="text-xs text-vf-dim relative">AI-discovered patterns between your habits and performance:</p>
            </motion.div>

            <motion.div className="space-y-3" variants={staggerContainer} initial="initial" animate="animate">
              {correlations.map((item, i) => {
                const icons = correlationIcons[i]
                const LeftIcon = icons?.left || Brain
                const RightIcon = icons?.right || Dumbbell
                return (
                  <motion.div key={i} variants={staggerItem} className="glass-card p-4 card-hover">
                    <div className="flex items-start gap-3">
                      <div className="flex items-center gap-1 shrink-0 mt-0.5">
                        <div className="w-8 h-8 rounded-lg bg-vf-elevated flex items-center justify-center">
                          <LeftIcon size={14} className="text-vf-dim" />
                        </div>
                        <ArrowUp size={12} className="text-vf-muted rotate-90" />
                        <div className="w-8 h-8 rounded-lg bg-vf-elevated flex items-center justify-center">
                          <RightIcon size={14} className="text-vf-dim" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-vf-text">{item.insight}</div>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-1.5">
                            <div className="h-1.5 rounded-full bg-vf-elevated w-20 overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-vf-accent"
                                initial={{ width: 0 }}
                                animate={{ width: `${item.confidence}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                              />
                            </div>
                            <span className="text-[10px] font-mono text-vf-accent">{item.confidence}%</span>
                          </div>
                          <span className={`pill-tag ${
                            item.impact === 'high' ? 'bg-vf-danger/15 text-vf-danger border border-vf-danger/20' :
                            item.impact === 'medium' ? 'bg-vf-gold/15 text-vf-gold border border-vf-gold/20' :
                            'bg-vf-blue/15 text-vf-blue border border-vf-blue/20'
                          }`}>
                            {item.impact} impact
                          </span>
                        </div>
                        <div className="flex gap-0.5 mt-2 h-4 items-end">
                          {item.trend.map((v, ti) => (
                            <motion.div
                              key={ti}
                              className="flex-1 rounded-sm"
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ delay: ti * 0.05 + i * 0.08, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                              style={{
                                height: v ? '100%' : '30%',
                                background: v ? `${item.impact === 'high' ? '#00E5A0' : '#F59E0B'}60` : '#55556A30',
                                transformOrigin: 'bottom',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        )}

        {view === 'ai' && (
          <motion.div
            key="ai"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <motion.div variants={staggerItem} className="glass-card-elevated p-4 text-center relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-gradient-radial from-vf-accent/5 to-transparent rounded-full -translate-y-1/2" />
              <motion.div
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-vf-accent to-vf-purple flex items-center justify-center mx-auto mb-3 relative"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkles size={24} className="text-black" />
              </motion.div>
              <div className="text-sm font-display font-bold text-vf-text relative">VitalForge AI Coach</div>
              <div className="text-xs text-vf-dim mt-1 relative">Knows your habits, nutrition, workouts & goals</div>
              <div className="flex justify-center gap-1.5 mt-3 flex-wrap relative">
                {['Habits', 'Nutrition', 'Workouts', 'Recovery', 'Social'].map(t => (
                  <span key={t} className="px-2 py-0.5 rounded-full text-[9px] font-semibold bg-vf-elevated border border-vf-border text-vf-dim">{t}</span>
                ))}
              </div>
            </motion.div>

            {chatMessages.map((msg) => (
              <motion.div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={SPRING_SMOOTH}
              >
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-vf-accent text-vf-bg rounded-br-md'
                    : 'glass-card rounded-bl-md'
                }`}>
                  <p className={`text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user' ? 'text-vf-bg font-medium' : 'text-vf-dim'
                  }`}>{msg.text}</p>
                </div>
              </motion.div>
            ))}

            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex justify-start"
                >
                  <div className="glass-card rounded-2xl rounded-bl-md px-4 py-3">
                    <TypingDots />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={chatEndRef} />

            <div className="flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleChatSubmit()}
                placeholder="Ask your AI coach anything..."
                className="flex-1 bg-vf-card border border-vf-border rounded-xl px-4 py-3 text-sm text-vf-text placeholder-vf-muted focus:outline-none focus:border-vf-accent/50 transition-all"
                aria-label="Message your AI coach"
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleChatSubmit}
                disabled={!chatInput.trim()}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                  chatInput.trim() ? 'bg-vf-accent shadow-md shadow-vf-accent/20' : 'bg-vf-elevated'
                }`}
                aria-label="Send message"
              >
                <Send size={18} className={chatInput.trim() ? 'text-vf-bg' : 'text-vf-muted'} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-24" />
    </motion.div>
  )
}
