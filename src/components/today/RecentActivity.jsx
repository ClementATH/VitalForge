import React from 'react'
import { motion } from 'framer-motion'
import { Clock, ChevronRight } from 'lucide-react'
import { staggerItem } from '../../lib/animations'

export default function RecentActivity({ workoutHistory, navigate }) {
  const recent = workoutHistory.slice(0, 3)

  return (
    <motion.div variants={staggerItem} className="crystal-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-vf-dim" />
          <h3 className="text-[13px] font-display font-black text-vf-text uppercase tracking-wider">Recent Activity</h3>
        </div>
        <button onClick={() => navigate('/social')} className="text-[10px] font-bold text-vf-muted flex items-center gap-1">
          Community <ChevronRight size={12} />
        </button>
      </div>

      <div className="space-y-3">
        {recent.map((w, i) => (
          <div key={w.id} className="flex items-center justify-between p-3 rounded-2xl bg-vf-surface1/60 border border-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-vf-workout/10 flex items-center justify-center">
                <span className="text-[10px] font-bold text-vf-workout">{w.dayName.slice(0, 1)}</span>
              </div>
              <div>
                <div className="text-sm font-bold text-vf-text">{w.dayName}</div>
                <div className="text-[10px] text-vf-dim mt-0.5">
                  {new Date(w.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })} · {Math.round(w.duration / 60000)}m
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-vf-text font-mono">{(w.totalVolume / 1000).toFixed(1)}k</div>
              <div className="text-[9px] text-vf-muted font-bold uppercase tracking-tighter">Lbs</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
