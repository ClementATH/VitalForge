import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useSpring } from 'framer-motion'
import { useStore } from '../hooks/useStore'
import ProgressRing from '../components/ProgressRing'
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from 'recharts'
import {
  Camera, Mic, ScanBarcode, Star, Sunrise, Sun, Apple, CloudMoon,
  Plus, X, Brain, UtensilsCrossed, Search, Sparkles, TrendingUp, Flame,
} from 'lucide-react'
import { staggerContainer, staggerItem, SPRING_SMOOTH } from '../lib/animations'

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

const foodDatabase = [
  { name: 'Grilled Chicken Breast (6oz)', cal: 280, protein: 52, carbs: 0, fat: 6, category: 'protein' },
  { name: 'Salmon Fillet (6oz)', cal: 354, protein: 38, carbs: 0, fat: 22, category: 'protein' },
  { name: 'Ground Turkey (6oz)', cal: 260, protein: 42, carbs: 0, fat: 10, category: 'protein' },
  { name: 'Eggs (2 large)', cal: 144, protein: 12, carbs: 1, fat: 10, category: 'protein' },
  { name: 'Greek Yogurt (1 cup)', cal: 130, protein: 22, carbs: 8, fat: 1, category: 'protein' },
  { name: 'Whey Protein Shake', cal: 240, protein: 48, carbs: 6, fat: 3, category: 'protein' },
  { name: 'Cottage Cheese (1 cup)', cal: 206, protein: 28, carbs: 8, fat: 9, category: 'protein' },
  { name: 'Tuna Can (drained)', cal: 180, protein: 40, carbs: 0, fat: 2, category: 'protein' },
  { name: 'Brown Rice (1 cup)', cal: 216, protein: 5, carbs: 45, fat: 2, category: 'carbs' },
  { name: 'Sweet Potato (medium)', cal: 103, protein: 2, carbs: 24, fat: 0, category: 'carbs' },
  { name: 'Oatmeal (1 cup)', cal: 307, protein: 11, carbs: 55, fat: 5, category: 'carbs' },
  { name: 'Banana (medium)', cal: 105, protein: 1, carbs: 27, fat: 0, category: 'carbs' },
  { name: 'White Rice (1 cup)', cal: 206, protein: 4, carbs: 45, fat: 0, category: 'carbs' },
  { name: 'Whole Wheat Bread (2 slices)', cal: 160, protein: 8, carbs: 28, fat: 2, category: 'carbs' },
  { name: 'Quinoa (1 cup cooked)', cal: 222, protein: 8, carbs: 39, fat: 4, category: 'carbs' },
  { name: 'Pasta (1 cup cooked)', cal: 220, protein: 8, carbs: 43, fat: 1, category: 'carbs' },
  { name: 'Avocado (half)', cal: 160, protein: 2, carbs: 9, fat: 15, category: 'fats' },
  { name: 'Almonds (1oz)', cal: 164, protein: 6, carbs: 6, fat: 14, category: 'fats' },
  { name: 'Peanut Butter (2 tbsp)', cal: 190, protein: 8, carbs: 6, fat: 16, category: 'fats' },
  { name: 'Olive Oil (1 tbsp)', cal: 119, protein: 0, carbs: 0, fat: 14, category: 'fats' },
  { name: 'Walnuts (1oz)', cal: 185, protein: 4, carbs: 4, fat: 18, category: 'fats' },
  { name: 'Broccoli (1 cup)', cal: 55, protein: 4, carbs: 11, fat: 1, category: 'veggies' },
  { name: 'Spinach (2 cups)', cal: 14, protein: 2, carbs: 2, fat: 0, category: 'veggies' },
  { name: 'Mixed Salad', cal: 45, protein: 2, carbs: 8, fat: 1, category: 'veggies' },
  { name: 'Protein Bar', cal: 230, protein: 20, carbs: 24, fat: 8, category: 'snacks' },
  { name: 'Rice Cakes (2)', cal: 70, protein: 2, carbs: 14, fat: 0, category: 'snacks' },
  { name: 'Trail Mix (1/4 cup)', cal: 175, protein: 5, carbs: 16, fat: 12, category: 'snacks' },
  { name: 'Whole Milk (1 cup)', cal: 149, protein: 8, carbs: 12, fat: 8, category: 'drinks' },
  { name: 'Orange Juice (1 cup)', cal: 110, protein: 2, carbs: 26, fat: 0, category: 'drinks' },
  { name: 'Black Coffee', cal: 2, protein: 0, carbs: 0, fat: 0, category: 'drinks' },
  { name: 'Grilled Chicken Bowl', cal: 620, protein: 52, carbs: 68, fat: 18, category: 'meals' },
  { name: 'Salmon + Quinoa Bowl', cal: 580, protein: 48, carbs: 42, fat: 22, category: 'meals' },
  { name: 'Turkey Meatballs + Sweet Potato', cal: 490, protein: 42, carbs: 48, fat: 14, category: 'meals' },
  { name: 'Chicken Stir-fry w/ Rice', cal: 520, protein: 44, carbs: 58, fat: 10, category: 'meals' },
]

const weeklyData = [
  { day: 'Mon', protein: 185, carbs: 290, fat: 72 },
  { day: 'Tue', protein: 205, carbs: 310, fat: 78 },
  { day: 'Wed', protein: 192, carbs: 275, fat: 68 },
  { day: 'Thu', protein: 210, carbs: 330, fat: 82 },
  { day: 'Fri', protein: 175, carbs: 260, fat: 65 },
  { day: 'Sat', protein: 220, carbs: 340, fat: 88 },
  { day: 'Sun', protein: 142, carbs: 198, fat: 52 },
]

const mealIcons = { Breakfast: Sunrise, Lunch: Sun, Snack: Apple, Dinner: CloudMoon }

function MacroBar({ label, value, target, color }) {
  const pct = Math.min((value / target) * 100, 100)
  return (
    <div>
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-[11px] font-semibold text-vf-dim">{label}</span>
        <span className="text-[10px] font-mono text-vf-text">
          <span style={{ color }}>{value}g</span>
          <span className="text-vf-muted"> / {target}g</span>
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-vf-elevated overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      </div>
    </div>
  )
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card p-2 text-[10px] border border-vf-border">
      <div className="font-bold text-vf-text mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-vf-dim">{p.name}: {p.value}g</span>
        </div>
      ))}
    </div>
  )
}

const quickActions = [
  { Icon: Camera, label: 'Scan Meal', color: 'text-vf-accent', bg: 'bg-vf-accent/10', border: 'border-vf-accent/15' },
  { Icon: Mic, label: 'Voice Log', color: 'text-vf-purple', bg: 'bg-vf-purple/10', border: 'border-vf-purple/15' },
  { Icon: ScanBarcode, label: 'Barcode', color: 'text-vf-blue', bg: 'bg-vf-blue/10', border: 'border-vf-blue/15' },
  { Icon: Star, label: 'Favorites', color: 'text-vf-gold', bg: 'bg-vf-gold/10', border: 'border-vf-gold/15' },
]

export default function NutritionScreen() {
  const { user, today, meals, addMealItem, removeMealItem, addToast } = useStore()
  const [view, setView] = useState('diary')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMealId, setSelectedMealId] = useState(null)

  const filteredFoods = searchQuery.length >= 2
    ? foodDatabase.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : []

  const getNextMealId = () => {
    const empty = meals.find(m => m.items.length === 0)
    if (empty) return empty.id
    return meals[meals.length - 1].id
  }

  const handleAddFood = (food) => {
    const mealId = selectedMealId || getNextMealId()
    const meal = meals.find(m => m.id === mealId)
    addMealItem(mealId, { name: food.name, cal: food.cal, protein: food.protein, carbs: food.carbs, fat: food.fat })
    addToast(`Added ${food.name} to ${meal?.name || 'meal'}`)
    setSearchQuery('')
    setSelectedMealId(null)
  }

  const handleRemoveItem = (mealId, itemIndex) => {
    const meal = meals.find(m => m.id === mealId)
    const item = meal?.items[itemIndex]
    removeMealItem(mealId, itemIndex)
    if (item) addToast(`Removed ${item.name}`, 'info')
  }

  const calRemaining = user.calorieTarget - today.caloriesConsumed
  const proteinRemaining = user.proteinTarget - today.proteinConsumed

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-xl font-display font-black text-vf-text">Nutrition</h1>
        <div className="flex gap-1.5">
          {['diary', 'insights', 'suggestions'].map(v => (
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
        {view === 'diary' && (
          <motion.div
            key="diary"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Calorie overview */}
            <motion.div variants={staggerItem} className="glass-card-elevated p-5">
              <div className="flex items-center gap-5">
                <ProgressRing value={today.caloriesConsumed} max={user.calorieTarget} size={100} strokeWidth={7}>
                  <div className="text-center">
                    <div className="text-xl font-display font-black text-vf-text">
                      <AnimNum value={calRemaining} />
                    </div>
                    <div className="text-[8px] font-bold text-vf-muted tracking-widest uppercase">LEFT</div>
                  </div>
                </ProgressRing>
                <div className="flex-1 space-y-2.5">
                  <div className="flex justify-between text-xs">
                    <div className="text-center">
                      <div className="text-vf-dim font-medium text-[10px]">Goal</div>
                      <div className="font-display font-bold text-vf-text">{user.calorieTarget.toLocaleString()}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-vf-dim font-medium text-[10px]">Eaten</div>
                      <div className="font-display font-bold text-vf-accent">{today.caloriesConsumed.toLocaleString()}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-vf-dim font-medium text-[10px]">Left</div>
                      <div className="font-display font-bold text-vf-blue">{Math.max(0, calRemaining)}</div>
                    </div>
                  </div>
                  <MacroBar label="Protein" value={today.proteinConsumed} target={user.proteinTarget} color="#00E5A0" />
                  <MacroBar label="Carbs" value={today.carbsConsumed} target={user.carbTarget} color="#3B82F6" />
                  <MacroBar label="Fat" value={today.fatConsumed} target={user.fatTarget} color="#F59E0B" />
                </div>
              </div>
            </motion.div>

            {/* Quick actions */}
            <motion.div variants={staggerItem} className="grid grid-cols-4 gap-2">
              {quickActions.map((a, i) => (
                <motion.button
                  key={a.label}
                  whileTap={{ scale: 0.9 }}
                  className={`glass-card py-3 text-center border ${a.border}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, ...SPRING_SMOOTH }}
                  aria-label={a.label}
                >
                  <div className={`w-9 h-9 rounded-lg ${a.bg} flex items-center justify-center mx-auto mb-1`}>
                    <a.Icon size={16} className={a.color} />
                  </div>
                  <div className="text-[9px] font-bold text-vf-dim uppercase">{a.label}</div>
                </motion.button>
              ))}
            </motion.div>

            {/* Meal selection */}
            <AnimatePresence>
              {selectedMealId && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="glass-card p-3 flex items-center justify-between border border-vf-accent/30 overflow-hidden"
                >
                  <span className="text-xs text-vf-accent font-semibold">
                    Adding to: {meals.find(m => m.id === selectedMealId)?.name}
                  </span>
                  <motion.button whileTap={{ scale: 0.9 }} onClick={() => setSelectedMealId(null)} className="text-xs text-vf-muted">Cancel</motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Search */}
            <motion.div variants={staggerItem} className="glass-card p-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-vf-muted" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search food database (19M+ foods)..."
                  className="w-full bg-vf-bg border border-vf-border rounded-xl pl-10 pr-4 py-3 text-sm text-vf-text placeholder-vf-muted focus:outline-none focus:border-vf-accent/50 transition-all"
                  aria-label="Search food database"
                />
                {searchQuery && (
                  <motion.button whileTap={{ scale: 0.85 }} onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-vf-muted">
                    <X size={16} />
                  </motion.button>
                )}
              </div>
              <AnimatePresence>
                {filteredFoods.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 space-y-1 max-h-60 overflow-y-auto"
                  >
                    {filteredFoods.map((f, i) => (
                      <motion.button
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        onClick={() => handleAddFood(f)}
                        className="w-full flex justify-between items-center p-3 rounded-xl bg-vf-bg/50 hover:bg-vf-elevated transition-all text-left press-feedback"
                      >
                        <div>
                          <div className="text-sm font-medium text-vf-text">{f.name}</div>
                          <div className="text-[10px] text-vf-muted">P: {f.protein}g · C: {f.carbs}g · F: {f.fat}g</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-vf-accent">{f.cal}</span>
                          <Plus size={14} className="text-vf-accent" />
                        </div>
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Meals diary */}
            <motion.div variants={staggerItem} className="glass-card overflow-hidden">
              <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                <h3 className="text-sm font-display font-bold text-vf-text">Today's Meals</h3>
                <span className="text-[10px] font-mono text-vf-accent font-bold">{today.caloriesConsumed} cal</span>
              </div>
              {meals.map((meal, mi) => {
                const MealIcon = mealIcons[meal.name] || Sun
                const mealCal = meal.items.reduce((s, i) => s + i.cal, 0)
                return (
                  <div key={meal.id} className="border-t border-vf-border/30">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedMealId(meal.id)}
                      className="w-full flex items-center justify-between px-4 py-3 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-vf-elevated/80 flex items-center justify-center">
                          <MealIcon size={15} className="text-vf-dim" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-vf-text">{meal.name}</div>
                          <div className="text-[10px] text-vf-muted">
                            {meal.items.length > 0
                              ? `${mealCal} cal · ${meal.items.length} item${meal.items.length > 1 ? 's' : ''}`
                              : 'Tap to add food'}
                          </div>
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-vf-accent/8 border border-vf-accent/20 flex items-center justify-center">
                        <Plus size={14} className="text-vf-accent" />
                      </div>
                    </motion.button>
                    {meal.items.length > 0 && (
                      <div className="px-4 pb-3 space-y-1">
                        {meal.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs px-2 py-1.5 rounded-lg bg-vf-bg/40">
                            <div>
                              <span className="text-vf-dim">{item.name}</span>
                              <span className="text-vf-muted ml-2 text-[10px]">P:{item.protein}g C:{item.carbs}g F:{item.fat}g</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-vf-muted font-mono">{item.cal}</span>
                              <motion.button
                                whileTap={{ scale: 0.8 }}
                                onClick={() => handleRemoveItem(meal.id, idx)}
                                className="w-5 h-5 rounded-full bg-vf-danger/10 text-vf-danger flex items-center justify-center"
                                aria-label={`Remove ${item.name}`}
                              >
                                <X size={10} />
                              </motion.button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </motion.div>

            {/* Recent foods */}
            <motion.div variants={staggerItem} className="glass-card p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-display font-bold text-vf-text">Recent & Frequent</h3>
                <Flame size={14} className="text-vf-warn" />
              </div>
              <div className="space-y-2">
                {foodDatabase.slice(0, 6).map((f, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-vf-border/30 last:border-0">
                    <div>
                      <div className="text-sm text-vf-text">{f.name}</div>
                      <div className="text-[10px] text-vf-muted">P: {f.protein}g · C: {f.carbs}g · F: {f.fat}g</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-vf-dim">{f.cal}</span>
                      <motion.button
                        whileTap={{ scale: 0.8 }}
                        onClick={() => handleAddFood(f)}
                        className="w-7 h-7 rounded-full bg-vf-accent/10 border border-vf-accent/30 text-vf-accent flex items-center justify-center"
                        aria-label={`Add ${f.name}`}
                      >
                        <Plus size={12} />
                      </motion.button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {view === 'insights' && (
          <motion.div
            key="insights"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <motion.div variants={staggerItem} className="glass-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={14} className="text-vf-accent" />
                <h3 className="text-sm font-display font-bold text-vf-text">Weekly Macro Trend</h3>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={weeklyData} barGap={1}>
                  <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#55556A' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={false} />
                  <Bar dataKey="protein" stackId="a" fill="#00E5A0" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="carbs" stackId="a" fill="#3B82F6" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="fat" stackId="a" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-3">
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-accent" /><span className="text-[10px] text-vf-dim">Protein</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-blue" /><span className="text-[10px] text-vf-dim">Carbs</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-vf-gold" /><span className="text-[10px] text-vf-dim">Fat</span></div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="glass-card p-4 border-l-2 border-l-vf-accent relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-vf-accent/[0.03] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-2 mb-2 relative">
                <Sparkles size={14} className="text-vf-accent" />
                <span className="text-xs font-bold text-vf-accent tracking-wider">AI NUTRITION INSIGHTS</span>
              </div>
              <div className="space-y-3 relative">
                <p className="text-sm text-vf-dim leading-relaxed">
                  You've hit your protein target {weeklyData.filter(d => d.protein >= 200).length} of the last 7 days — {weeklyData.filter(d => d.protein >= 200).length >= 5 ? 'great consistency!' : 'room to improve.'}
                  {' '}Your carb timing around workouts could improve: try adding 30g fast carbs pre-workout for better energy.
                </p>
                <p className="text-sm text-vf-dim leading-relaxed">
                  Average daily protein: {Math.round(weeklyData.reduce((s, d) => s + d.protein, 0) / 7)}g.
                  {' '}Your fiber intake averaged 18g/day this week (target: 30g). Adding more vegetables at lunch would help without affecting your calorie budget.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}

        {view === 'suggestions' && (
          <motion.div
            key="suggestions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <motion.div variants={staggerItem} className="glass-card p-4 border-l-2 border-l-vf-purple relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-vf-purple/[0.04] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-2 mb-2 relative">
                <UtensilsCrossed size={14} className="text-vf-purple" />
                <span className="text-xs font-bold text-vf-purple tracking-wider">PERSONALIZED SUGGESTIONS</span>
              </div>
              <p className="text-sm text-vf-dim relative">
                You have {calRemaining} cal remaining and need ~{Math.max(0, proteinRemaining)}g protein. Here are meals to hit your targets:
              </p>
            </motion.div>

            {[
              { name: 'Grilled Salmon + Quinoa Bowl', cal: 580, p: 48, c: 42, f: 22 },
              { name: 'Chicken Stir-fry w/ Rice', cal: 520, p: 44, c: 58, f: 10 },
              { name: 'Turkey Meatballs + Sweet Potato', cal: 490, p: 42, c: 48, f: 14 },
            ].map((meal, i) => {
              const match = Math.min(100, Math.round((meal.p / Math.max(proteinRemaining, 1)) * 80 + (calRemaining > meal.cal ? 15 : 0)))
              return (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="glass-card p-4 card-hover"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-display font-bold text-vf-text">{meal.name}</div>
                      <div className="text-[11px] text-vf-muted mt-1">{meal.cal} cal · P: {meal.p}g · C: {meal.c}g · F: {meal.f}g</div>
                    </div>
                    <div className="px-2.5 py-1.5 rounded-lg bg-vf-accent/10 border border-vf-accent/20 text-center">
                      <span className="text-sm font-bold text-vf-accent">{match}%</span>
                      <div className="text-[8px] text-vf-accent/70">match</div>
                    </div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleAddFood({ name: meal.name, cal: meal.cal, protein: meal.p, carbs: meal.c, fat: meal.f })}
                    className="mt-3 w-full py-2.5 rounded-xl bg-vf-elevated border border-vf-border text-xs font-semibold text-vf-accent flex items-center justify-center gap-1.5"
                  >
                    <Plus size={14} />
                    Add to Dinner
                  </motion.button>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-24" />
    </motion.div>
  )
}
