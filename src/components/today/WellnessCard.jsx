import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Sparkles, Droplets, Moon, Zap, ChevronRight } from 'lucide-react'
import WellnessGauge from '../WellnessGauge'
import { staggerItem } from '../../lib/animations'

export default function WellnessCard({ wellnessScore, habits, addWater, navigate }) {
  return (
    <motion.div variants={staggerItem} className="crystal-card p-4 overflow-hidden relative">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-vf-accent" />
          <h3 className="text-[13px] font-display font-black text-vf-text uppercase tracking-wider">Wellness Flow</h3>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-vf-accent/15 border border-vf-accent/20">
          <Sparkles size={10} className="text-vf-accent" />
          <span className="text-[10px] font-bold text-vf-accent">{wellnessScore}/100</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative shrink-0" onClick={() => navigate('/habits')}>
          <WellnessGauge score={wellnessScore} size="lg" />
        </div>

        <div className="flex-1 grid grid-cols-2 gap-3">
          <button
            onClick={addWater}
            className="p-3 rounded-2xl bg-vf-surface1/60 border border-white/[0.04] flex flex-col items-center gap-1 tap-bounce transition-all active:bg-vf-habits/10"
          >
            <Droplets size={16} className="text-vf-habits" />
            <div className="text-[13px] font-bold text-vf-text font-mono">{habits.water.today}</div>
            <div className="text-[9px] text-vf-muted font-bold uppercase tracking-tighter">Water</div>
          </button>
          <button
            onClick={() => navigate('/habits')}
            className="p-3 rounded-2xl bg-vf-surface1/60 border border-white/[0.04] flex flex-col items-center gap-1 tap-bounce"
          >
            <Moon size={16} className="text-vf-social" />
            <div className="text-[13px] font-bold text-vf-text font-mono">{habits.sleep.today}h</div>
            <div className="text-[9px] text-vf-muted font-bold uppercase tracking-tighter">Sleep</div>
          </button>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-5 h-5 rounded-full border border-vf-bg bg-vf-surface2 flex items-center justify-center">
                <Zap size={10} className="text-vf-accent" />
              </div>
            ))}
          </div>
          <span className="text-[10px] text-vf-dim font-bold">3 streaks active</span>
        </div>
        <button onClick={() => navigate('/habits')} className="text-[10px] font-bold text-vf-accent flex items-center gap-1">
          Full Report <ChevronRight size={12} />
        </button>
      </div>
    </motion.div>
  )
}
