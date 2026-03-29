import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Flame, TrendingUp, Trophy } from 'lucide-react'
import { staggerItem } from '../../lib/animations'

export default function StatsGrid({ weeklyWorkouts, weeklyVolume, recentPRs, unlockedCount }) {
  const stats = [
    { icon: Activity, label: 'Workouts', value: weeklyWorkouts, sub: 'This Week', color: 'text-vf-accent' },
    { icon: Flame, label: 'Volume', value: `${(weeklyVolume / 1000).toFixed(1)}k`, sub: 'Lbs Lifted', color: 'text-vf-workout' },
    { icon: TrendingUp, label: 'PRs Hit', value: recentPRs, sub: 'Last 7 Days', color: 'text-vf-nutrition' },
    { icon: Trophy, label: 'Badges', value: unlockedCount, sub: 'Total Earned', color: 'text-vf-primary' },
  ]

  return (
    <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
      {stats.map((stat, i) => (
        <div key={i} className="crystal-card p-4 border border-white/[0.04]">
          <div className="flex items-center gap-2 mb-1.5">
            <stat.icon size={14} className={stat.color} />
            <span className="text-[10px] font-black uppercase tracking-wider text-vf-muted">{stat.label}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-display font-black text-vf-text font-mono tracking-tight">{stat.value}</span>
            <span className="text-[10px] text-vf-dim font-bold">{stat.sub}</span>
          </div>
        </div>
      ))}
    </motion.div>
  )
}
