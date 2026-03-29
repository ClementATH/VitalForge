import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Star, Sun, Coffee, Book, Dumbbell, Timer, Apple, Smile, Music, Bike, Eye, Leaf, Footprints, Moon, Droplets, Brain } from 'lucide-react'

const ICON_MAP = {
  Heart, Star, Sun, Coffee, Book, Dumbbell, Timer, Apple,
  Smile, Music, Bike, Eye, Leaf, Footprints, Moon, Droplets, Brain,
}
const ICON_NAMES = Object.keys(ICON_MAP)

const COLORS = ['#E07A5F', '#81B29A', '#7EB8C9', '#E8B86D', '#C9A0DC', '#6ECB8B', '#F0B060', '#E07070']

export { ICON_MAP }

export default function AddHabitModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('Star')
  const [color, setColor] = useState(COLORS[0])
  const [isBool, setIsBool] = useState(false)
  const [target, setTarget] = useState(5)
  const [unit, setUnit] = useState('times')
  const [inverse, setInverse] = useState(false)

  const reset = () => {
    setName(''); setIcon('Star'); setColor(COLORS[0])
    setIsBool(false); setTarget(5); setUnit('times'); setInverse(false)
  }

  const handleCreate = () => {
    if (!name.trim()) return
    onAdd({
      label: name.trim(),
      icon,
      color,
      isBool,
      target: isBool ? 1 : target,
      unit: isBool ? '' : unit,
      inverse,
      step: 1,
      max: target * 3,
    })
    reset()
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-vf-surface1 border-t border-white/[0.06]"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="p-5 space-y-5">
              {/* Drag handle */}
              <div className="flex justify-center">
                <div className="w-10 h-1 rounded-full bg-white/10" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-display font-black text-vf-text">New Habit</h2>
                <button onClick={onClose} className="w-8 h-8 rounded-full bg-vf-surface2 flex items-center justify-center">
                  <X size={14} className="text-vf-dim" />
                </button>
              </div>

              {/* Name */}
              <div>
                <label className="text-[10px] font-bold text-vf-dim uppercase tracking-wider mb-2 block">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Reading, Stretching, Journaling..."
                  className="w-full px-4 py-3 rounded-xl bg-vf-surface2 text-sm text-vf-text outline-none placeholder:text-vf-muted border border-white/[0.04] focus:border-vf-accent/30"
                  maxLength={30}
                />
              </div>

              {/* Icon picker */}
              <div>
                <label className="text-[10px] font-bold text-vf-dim uppercase tracking-wider mb-2 block">Icon</label>
                <div className="grid grid-cols-6 gap-2">
                  {ICON_NAMES.map(name => {
                    const Icon = ICON_MAP[name]
                    return (
                      <button
                        key={name}
                        onClick={() => setIcon(name)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                          icon === name
                            ? 'ring-2 ring-offset-1 ring-offset-vf-bg'
                            : 'bg-vf-surface2'
                        }`}
                        style={icon === name ? { background: `${color}20`, ringColor: color } : {}}
                      >
                        <Icon size={18} style={{ color: icon === name ? color : '#666' }} />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Color picker */}
              <div>
                <label className="text-[10px] font-bold text-vf-dim uppercase tracking-wider mb-2 block">Color</label>
                <div className="flex gap-3">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`w-8 h-8 rounded-full transition-all ${color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-vf-bg scale-110' : ''}`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>

              {/* Type toggle */}
              <div>
                <label className="text-[10px] font-bold text-vf-dim uppercase tracking-wider mb-2 block">Tracking Type</label>
                <div className="flex gap-1 p-1 rounded-2xl bg-vf-surface2/60 border border-white/[0.04]">
                  {[{ val: false, label: 'Numeric' }, { val: true, label: 'Yes / No' }].map(opt => (
                    <button
                      key={String(opt.val)}
                      onClick={() => setIsBool(opt.val)}
                      className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                        isBool === opt.val
                          ? 'bg-vf-accent/15 text-vf-accent border border-vf-accent/20'
                          : 'text-vf-muted'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target & Unit (numeric only) */}
              {!isBool && (
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-vf-dim uppercase tracking-wider mb-2 block">Daily Target</label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setTarget(Math.max(1, target - 1))}
                        className="w-10 h-10 rounded-xl bg-vf-surface2 flex items-center justify-center text-vf-text font-bold"
                      >-</button>
                      <div className="flex-1 text-center text-xl font-display font-black text-vf-text">{target}</div>
                      <button
                        onClick={() => setTarget(target + 1)}
                        className="w-10 h-10 rounded-xl bg-vf-surface2 flex items-center justify-center text-vf-text font-bold"
                      >+</button>
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-vf-dim uppercase tracking-wider mb-2 block">Unit</label>
                    <input
                      type="text"
                      value={unit}
                      onChange={e => setUnit(e.target.value)}
                      placeholder="mins, pages, etc."
                      className="w-full px-4 py-2.5 rounded-xl bg-vf-surface2 text-sm text-vf-text outline-none placeholder:text-vf-muted border border-white/[0.04]"
                      maxLength={15}
                    />
                  </div>
                </div>
              )}

              {/* Inverse toggle */}
              <button
                onClick={() => setInverse(!inverse)}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-vf-surface2 border border-white/[0.04]"
              >
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                  inverse ? 'bg-vf-accent border-vf-accent' : 'border-vf-muted'
                }`}>
                  {inverse && <span className="text-[10px] font-bold text-vf-bg">✓</span>}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-vf-text">Less is better</div>
                  <div className="text-[10px] text-vf-dim">For habits like screen time, junk food, etc.</div>
                </div>
              </button>

              {/* Create button */}
              <button
                onClick={handleCreate}
                disabled={!name.trim()}
                className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all ${
                  name.trim()
                    ? 'bg-vf-accent text-vf-bg tap-bounce'
                    : 'bg-vf-surface2 text-vf-muted cursor-not-allowed'
                }`}
              >
                Create Habit
              </button>

              <div className="h-6" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
