import React from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { Utensils, Zap, Sparkles, ChevronRight } from 'lucide-react'
import ProgressRing from '../ProgressRing'
import { staggerItem } from '../../lib/animations'

// ── Animated Number ──
function AnimNum({ value, className }) {
  const spring = useSpring(0, { stiffness: 80, damping: 20 })
  const display = useTransform(spring, v => Math.round(v))
  React.useEffect(() => { spring.set(value) }, [value, spring])
  return <motion.span className={className}>{display}</motion.span>
}

// ── Macro Progress Bar ──
function MacroBar({ label, consumed, target, color }) {
  const pct = Math.min((consumed / target) * 100, 100)
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
        <span className="text-vf-dim">{label}</span>
        <span className="text-vf-secondary font-mono">{consumed}/{target}g</span>
      </div>
      <div className="h-2 rounded-full bg-vf-surface2 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}

export default function NutritionCard({ today, user, navigate }) {
  const calRemaining = Math.max(0, user.calorieTarget - today.caloriesConsumed)
  const calPct = Math.min((today.caloriesConsumed / user.calorieTarget) * 100, 100)

  return (
    <motion.div variants={staggerItem} className="crystal-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Utensils size={16} className="text-vf-nutrition" />
          <h3 className="text-[13px] font-display font-black text-vf-text uppercase tracking-wider">Nutrition</h3>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-vf-nutrition/15 border border-vf-nutrition/20">
          <Zap size={10} className="text-vf-nutrition" />
          <span className="text-[10px] font-bold text-vf-nutrition">{today.caloriesConsumed} logged</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="shrink-0" onClick={() => navigate('/nutrition')}>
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
              <div className="text-lg font-display font-black text-vf-text">
                <AnimNum value={calRemaining} />
              </div>
              <div className="text-[7px] font-bold text-vf-muted tracking-widest uppercase">Left</div>
            </div>
          </ProgressRing>
        </div>

        <div className="flex-1 space-y-3">
          <MacroBar label="Protein" consumed={today.proteinConsumed} target={user.proteinTarget} color="#E8B86D" />
          <MacroBar label="Carbs" consumed={today.carbsConsumed} target={user.carbTarget} color="#7EB8C9" />
          <MacroBar label="Fat" consumed={today.fatConsumed} target={user.fatTarget} color="#E07A5F" />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={12} className="text-vf-accent" />
          <span className="text-[10px] text-vf-dim font-bold">Goal: {user.goal}</span>
        </div>
        <button onClick={() => navigate('/nutrition')} className="text-[10px] font-bold text-vf-nutrition flex items-center gap-1">
          Detailed Diary <ChevronRight size={12} />
        </button>
      </div>
    </motion.div>
  )
}
