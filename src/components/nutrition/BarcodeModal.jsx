import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ScanBarcode, X, Package, Plus } from 'lucide-react'
import ModalOverlay from './ModalOverlay'

// ── Barcode Demo Data ──
const barcodeProduct = {
  name: 'Quest Protein Bar',
  brand: 'Quest Nutrition',
  servingSize: '60g (1 bar)',
  barcode: '8 88849 00605 3',
  nutrition: {
    calories: 190,
    protein: 21,
    carbs: 22,
    fat: 7,
    fiber: 14,
    sugar: 1,
    sodium: 300,
  },
}

export default function BarcodeModal({ isOpen, onClose, addMealItem, addToast }) {
  const [phase, setPhase] = useState('scanning') // scanning | result
  const [servingMultiplier, setServingMultiplier] = useState(1)

  useEffect(() => {
    if (isOpen) {
      setPhase('scanning')
      setServingMultiplier(1)
      const timer = setTimeout(() => setPhase('result'), 2200)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  const adjustedNutrition = Object.fromEntries(
    Object.entries(barcodeProduct.nutrition).map(([key, val]) => [key, Math.round(val * servingMultiplier)])
  )

  const handleAddToLog = () => {
    addMealItem(4, {
      name: `${barcodeProduct.name}${servingMultiplier !== 1 ? ` (${servingMultiplier}x)` : ''}`,
      cal: adjustedNutrition.calories,
      protein: adjustedNutrition.protein,
      carbs: adjustedNutrition.carbs,
      fat: adjustedNutrition.fat,
    })
    addToast(`Added ${barcodeProduct.name}`, 'success')
    onClose()
  }

  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <ScanBarcode size={18} className="text-vf-social" />
          <span className="text-sm font-display font-bold text-vf-text">Barcode Scanner</span>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-vf-surface2 flex items-center justify-center">
          <X size={16} className="text-vf-dim" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Scanning Phase */}
        {phase === 'scanning' && (
          <motion.div
            className="relative aspect-[3/2] rounded-2xl bg-vf-surface1 overflow-hidden flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {/* Barcode scan area */}
            <div className="absolute inset-6 border-2 border-dashed border-vf-social/30 rounded-xl flex items-center justify-center">
              {/* Moving scan line */}
              <motion.div
                className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-vf-social to-transparent shadow-lg"
                style={{ boxShadow: '0 0 12px rgba(201,160,220,0.5)' }}
                animate={{ top: ['15%', '80%', '15%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Barcode icon visual */}
              <div className="flex gap-0.5 opacity-20">
                {Array.from({ length: 20 }, (_, i) => (
                  <div
                    key={i}
                    className="bg-vf-text rounded-sm"
                    style={{ width: i % 3 === 0 ? 3 : 1.5, height: 40 + (i % 5) * 4 }}
                  />
                ))}
              </div>
            </div>
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <span className="text-[10px] text-vf-dim font-bold">Align barcode within frame</span>
            </div>
          </motion.div>
        )}

        {/* Result Phase */}
        {phase === 'result' && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Product header card */}
            <div className="crystal-card p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-vf-social/15 flex items-center justify-center shrink-0">
                  <Package size={22} className="text-vf-social" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-display font-bold text-vf-text">{barcodeProduct.name}</h3>
                  <p className="text-xs text-vf-dim mt-0.5">{barcodeProduct.brand}</p>
                  <p className="text-[10px] text-vf-muted mt-1 font-mono">{barcodeProduct.barcode}</p>
                </div>
              </div>
            </div>

            {/* Nutrition Facts */}
            <div className="crystal-card p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold text-vf-text uppercase tracking-wider">Nutrition Facts</h4>
                <span className="text-[10px] text-vf-dim">Serving: {barcodeProduct.servingSize}</span>
              </div>

              {/* Major macros */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Calories', value: adjustedNutrition.calories, unit: '', color: 'text-vf-text' },
                  { label: 'Protein', value: adjustedNutrition.protein, unit: 'g', color: 'text-vf-accent' },
                  { label: 'Carbs', value: adjustedNutrition.carbs, unit: 'g', color: 'text-vf-habits' },
                  { label: 'Fat', value: adjustedNutrition.fat, unit: 'g', color: 'text-vf-workout' },
                ].map((macro, i) => (
                  <div key={i} className="text-center p-2 rounded-xl bg-vf-surface1 border border-white/[0.04]">
                    <div className={`text-lg font-display font-black font-mono ${macro.color}`}>
                      {macro.value}{macro.unit}
                    </div>
                    <div className="text-[9px] text-vf-muted font-bold uppercase">{macro.label}</div>
                  </div>
                ))}
              </div>

              {/* Detailed nutrients */}
              <div className="space-y-2 pt-3 border-t border-white/[0.04]">
                {[
                  { label: 'Dietary Fiber', value: adjustedNutrition.fiber, unit: 'g' },
                  { label: 'Total Sugars', value: adjustedNutrition.sugar, unit: 'g' },
                  { label: 'Sodium', value: adjustedNutrition.sodium, unit: 'mg' },
                ].map((nutrient, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-xs text-vf-dim">{nutrient.label}</span>
                    <span className="text-xs text-vf-secondary font-mono">{nutrient.value}{nutrient.unit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Serving Adjuster */}
            <div className="crystal-card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-vf-text">Serving Size</span>
                <span className="text-xs text-vf-social font-bold font-mono">{servingMultiplier}x</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[0.5, 1, 1.5, 2].map(mult => (
                  <button
                    key={mult}
                    onClick={() => setServingMultiplier(mult)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all ${
                      servingMultiplier === mult
                        ? 'bg-vf-social/20 text-vf-social border border-vf-social/30'
                        : 'bg-vf-surface2 text-vf-dim border border-white/[0.04]'
                    }`}
                  >
                    {mult}x
                  </button>
                ))}
              </div>
            </div>

            {/* Add Button */}
            <motion.button
              onClick={handleAddToLog}
              className="w-full py-3.5 rounded-2xl bg-vf-social text-vf-bg font-display font-bold text-sm flex items-center justify-center gap-2"
              whileTap={{ scale: 0.97 }}
            >
              <Plus size={18} /> Add to Dinner Log
            </motion.button>
          </motion.div>
        )}
      </div>
    </ModalOverlay>
  )
}
