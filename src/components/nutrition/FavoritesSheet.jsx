import React from 'react'
import { motion } from 'framer-motion'
import { Star, X, Plus, Minus } from 'lucide-react'
import ModalOverlay from './ModalOverlay'

export default function FavoritesSheet({ isOpen, onClose, favorites, addMealItem, removeFavorite, addToast }) {
  const handleQuickAdd = (food) => {
    addMealItem(4, {
      name: food.name,
      cal: food.cal,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
    })
    addToast(`Added ${food.name}`, 'success')
  }

  const handleRemove = (name) => {
    removeFavorite(name)
    addToast(`Removed ${name} from favorites`, 'info')
  }

  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose}>
      {/* Handle bar */}
      <div className="flex justify-center pt-3 pb-1">
        <div className="w-10 h-1 rounded-full bg-vf-surface3" />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-4 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Star size={18} className="text-vf-accent" />
          <span className="text-sm font-display font-bold text-vf-text">Favorites</span>
          <span className="text-[10px] text-vf-muted">({favorites.length})</span>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-vf-surface2 flex items-center justify-center">
          <X size={16} className="text-vf-dim" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center py-12 gap-4">
            <div className="w-16 h-16 rounded-full bg-vf-surface2 flex items-center justify-center">
              <Star size={28} className="text-vf-muted" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-vf-text">No favorites yet</p>
              <p className="text-xs text-vf-dim mt-1">Tap the star icon on any food to save it here for quick access.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {favorites.map((food, i) => (
              <motion.div
                key={food.name}
                className="crystal-card p-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                layout
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-bold text-vf-text">{food.name}</span>
                    <div className="flex gap-3 mt-1">
                      <span className="text-xs text-vf-accent font-bold font-mono">{food.cal} cal</span>
                      <div className="flex gap-2 text-[10px] text-vf-dim font-mono">
                        <span>P:{food.protein}g</span>
                        <span>C:{food.carbs}g</span>
                        <span>F:{food.fat}g</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    <button
                      onClick={() => handleQuickAdd(food)}
                      className="w-8 h-8 rounded-full bg-vf-nutrition/15 text-vf-nutrition flex items-center justify-center"
                    >
                      <Plus size={16} />
                    </button>
                    <button
                      onClick={() => handleRemove(food.name)}
                      className="w-8 h-8 rounded-full bg-vf-workout/10 text-vf-workout flex items-center justify-center"
                    >
                      <Minus size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </ModalOverlay>
  )
}
