import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Mic, Camera, ScanBarcode, Star, Plus, Utensils, X
} from 'lucide-react'
import { useStore } from '../hooks/useStore'
import ProgressRing from '../components/ProgressRing'
import { staggerContainer, staggerItem } from '../lib/animations'

// Components
import ScanModal from '../components/nutrition/ScanModal'
import VoiceModal from '../components/nutrition/VoiceModal'
import BarcodeModal from '../components/nutrition/BarcodeModal'
import FavoritesSheet from '../components/nutrition/FavoritesSheet'
import InsightsView from '../components/nutrition/InsightsView'

// ── Food Database ──
const mockFoods = [
  { name: 'Grilled Chicken Breast', cal: 165, p: 31, c: 0, f: 3.6 },
  { name: 'Brown Rice (1 cup)', cal: 216, p: 5, c: 45, f: 1.8 },
  { name: 'Avocado', cal: 234, p: 2.9, c: 12, f: 21 },
  { name: 'Salmon Fillet', cal: 206, p: 20, c: 0, f: 13 },
  { name: 'Sweet Potato', cal: 112, p: 2, c: 26, f: 0.1 },
  { name: 'Eggs (2 large)', cal: 143, p: 13, c: 0.7, f: 9.5 },
  { name: 'Oatmeal (1 cup)', cal: 103, p: 2.5, c: 27, f: 0.2 },
  { name: 'Whey Protein Scoop', cal: 120, p: 24, c: 3, f: 1.5 },
  { name: 'Greek Yogurt', cal: 130, p: 18, c: 8, f: 4 },
  { name: 'Banana', cal: 105, p: 1.3, c: 27, f: 0.4 },
  { name: 'Almonds (1 oz)', cal: 164, p: 6, c: 6, f: 14 },
  { name: 'Turkey Breast (4 oz)', cal: 120, p: 28, c: 0, f: 1 },
]

export default function NutritionScreen() {
  const { user, today, meals, addMealItem, addToast, favorites, removeFavorite, setNutritionMode } = useStore()
  const [view, setView] = useState('diary')
  const [searchQuery, setSearchQuery] = useState('')
  const [addingToMeal, setAddingToMeal] = useState(null)

  // Modal state
  const [activeModal, setActiveModal] = useState(null) // 'scan' | 'voice' | 'barcode' | 'favorites' | null

  const calRemaining = Math.max(0, user.calorieTarget - today.caloriesConsumed)

  const handleAddFood = (food) => {
    const mealId = addingToMeal || 4
    addMealItem(mealId, {
      name: food.name,
      cal: food.cal,
      protein: food.p,
      carbs: food.c,
      fat: food.f,
    })
    addToast(`Added ${food.name}`, 'success')
    setSearchQuery('')
    setAddingToMeal(null)
  }

  const filteredFoods = searchQuery.length >= 2
    ? mockFoods.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : []

  const quickActions = [
    { icon: Camera, label: 'Scan', color: 'text-vf-nutrition', bg: 'bg-vf-nutrition/10', modal: 'scan' },
    { icon: Mic, label: 'Voice', color: 'text-vf-habits', bg: 'bg-vf-habits/10', modal: 'voice' },
    { icon: ScanBarcode, label: 'Barcode', color: 'text-vf-social', bg: 'bg-vf-social/10', modal: 'barcode' },
    { icon: Star, label: 'Favorites', color: 'text-vf-accent', bg: 'bg-vf-accent/10', modal: 'favorites' },
  ]

  return (
    <>
      <motion.div className="space-y-4 pb-24" variants={staggerContainer} initial="hidden" animate="show">

        {/* Header */}
        <motion.div variants={staggerItem} className="flex items-center justify-between">
          <h1 className="text-2xl font-display font-black text-vf-text">Nutrition</h1>
          <div className="flex gap-1 p-1 rounded-2xl bg-vf-surface1/60 border border-white/[0.04]">
            {['diary', 'insights'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  view === v
                    ? 'bg-vf-nutrition/15 text-vf-nutrition border border-vf-nutrition/20'
                    : 'text-vf-muted'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {view === 'diary' && (
            <motion.div key="diary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">

              {/* Calorie + Macros Card */}
              <motion.div variants={staggerItem} className="crystal-card p-5 overflow-hidden">
                <div className="flex items-center gap-5">
                  <ProgressRing
                    value={today.caloriesConsumed}
                    max={user.calorieTarget}
                    size={90}
                    strokeWidth={7}
                    color="#81B29A"
                    secondaryColor="#9DC5B2"
                    bgColor="#292524"
                  >
                    <div className="text-center">
                      <div className="text-lg font-display font-black text-vf-text">{calRemaining}</div>
                      <div className="text-[7px] font-bold text-vf-muted tracking-widest uppercase">Left</div>
                    </div>
                  </ProgressRing>
                  <div className="flex-1 space-y-3">
                    {[
                      { label: 'Protein', consumed: today.proteinConsumed, target: user.proteinTarget, color: '#E8B86D' },
                      { label: 'Carbs', consumed: today.carbsConsumed, target: user.carbTarget, color: '#7EB8C9' },
                      { label: 'Fat', consumed: today.fatConsumed, target: user.fatTarget, color: '#E07A5F' },
                    ].map(macro => (
                      <div key={macro.label}>
                        <div className="flex justify-between text-[10px] font-bold mb-1">
                          <span className="text-vf-dim">{macro.label}</span>
                          <span className="text-vf-secondary font-mono">{macro.consumed}/{macro.target}g</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-vf-surface2 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: macro.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((macro.consumed / macro.target) * 100, 100)}%` }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/[0.04]">
                  <span className="text-[10px] text-vf-dim font-bold">Consumed: {today.caloriesConsumed} cal</span>
                  <span className="text-[10px] text-vf-dim font-bold">Target: {user.calorieTarget} cal</span>
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={staggerItem} className="grid grid-cols-4 gap-2">
                {quickActions.map((action, i) => (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveModal(action.modal)}
                    className="crystal-card p-3 flex flex-col items-center gap-2"
                  >
                    <div className={`w-9 h-9 rounded-full ${action.bg} flex items-center justify-center`}>
                      <action.icon size={16} className={action.color} />
                    </div>
                    <span className="text-[9px] font-bold text-vf-dim">{action.label}</span>
                  </motion.button>
                ))}
              </motion.div>

              {/* Search */}
              <motion.div variants={staggerItem} className="crystal-card p-2">
                <div className="flex items-center gap-2 px-2">
                  <Search size={16} className="text-vf-dim" />
                  <input
                    type="text"
                    placeholder="Search food..."
                    className="flex-1 bg-transparent py-2 text-sm text-vf-text outline-none placeholder:text-vf-muted"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')}>
                      <X size={14} className="text-vf-dim" />
                    </button>
                  )}
                </div>
              </motion.div>

              {/* Search Results */}
              <AnimatePresence>
                {filteredFoods.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="crystal-card p-2 space-y-1">
                    {filteredFoods.map((food, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-vf-surface2 transition-colors">
                        <div>
                          <div className="text-sm font-bold text-vf-text">{food.name}</div>
                          <div className="flex gap-3 mt-1">
                            <span className="text-xs text-vf-nutrition font-bold">{food.cal} cal</span>
                            <div className="flex gap-2 text-[10px] text-vf-dim">
                              <span>P:{food.p}g</span>
                              <span>C:{food.c}g</span>
                              <span>F:{food.f}g</span>
                            </div>
                          </div>
                        </div>
                        <button onClick={() => handleAddFood(food)} className="w-8 h-8 rounded-full bg-vf-nutrition/15 text-vf-nutrition flex items-center justify-center">
                          <Plus size={16} />
                        </button>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Meal Timeline */}
              <motion.div variants={staggerItem} className="crystal-card p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Utensils size={14} className="text-vf-nutrition" />
                  <span className="text-xs font-bold text-vf-text">Today's Meals</span>
                </div>
                <div className="relative pl-4 border-l-2 border-dashed border-vf-surface3 space-y-4">
                  {meals.map(meal => {
                    const mealCals = meal.items.reduce((s, item) => s + (item.cal || 0), 0)
                    return (
                      <div key={meal.id} className="relative">
                        <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-vf-bg ${meal.items.length > 0 ? 'bg-vf-nutrition' : 'bg-vf-surface3'}`} />
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="text-sm font-bold text-vf-text">{meal.name}</div>
                            {meal.time && <div className="text-[10px] text-vf-muted mt-0.5">{meal.time}</div>}
                          </div>
                          <span className="text-xs font-mono text-vf-dim">{mealCals > 0 ? `${mealCals} cal` : '-'}</span>
                        </div>
                        {meal.items.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {meal.items.map((item, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-md bg-vf-surface2 text-[10px] text-vf-dim border border-white/[0.04]">{item.name}</span>
                            ))}
                          </div>
                        ) : (
                          <button
                            onClick={() => { setAddingToMeal(meal.id); setSearchQuery('') }}
                            className="mt-2 text-xs font-bold text-vf-nutrition flex items-center gap-1"
                          >
                            <Plus size={12} /> Log {meal.name}
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}

          {view === 'insights' && (
            <motion.div key="insights" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <InsightsView today={today} user={user} meals={meals} setNutritionMode={setNutritionMode} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Modals */}
      <ScanModal
        isOpen={activeModal === 'scan'}
        onClose={() => setActiveModal(null)}
        addMealItem={addMealItem}
        addToast={addToast}
      />
      <VoiceModal
        isOpen={activeModal === 'voice'}
        onClose={() => setActiveModal(null)}
        addMealItem={addMealItem}
        addToast={addToast}
      />
      <BarcodeModal
        isOpen={activeModal === 'barcode'}
        onClose={() => setActiveModal(null)}
        addMealItem={addMealItem}
        addToast={addToast}
      />
      <FavoritesSheet
        isOpen={activeModal === 'favorites'}
        onClose={() => setActiveModal(null)}
        favorites={favorites}
        addMealItem={addMealItem}
        removeFavorite={removeFavorite}
        addToast={addToast}
      />
    </>
  )
}
