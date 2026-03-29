import React from 'react'
import { motion } from 'framer-motion'

const SIZES = {
  sm: { wrap: 'w-32 h-16', border: 'border-[8px]', mask: 'transparent 52px, black 52px, black 64px, transparent 64px', needle: 'h-14', dot: 'w-1.5 h-1.5', hub: 'w-4 h-4', score: 'text-2xl' },
  lg: { wrap: 'w-40 h-20', border: 'border-[10px]', mask: 'transparent 60px, black 60px, black 80px, transparent 80px', needle: 'h-[70px]', dot: 'w-2 h-2', hub: 'w-5 h-5', score: 'text-3xl' },
}

export default function WellnessGauge({ score, size = 'sm' }) {
  const rotation = -90 + (score / 100) * 180
  const zone = score >= 80 ? { label: 'Excellent', color: '#6ECB8B' }
    : score >= 60 ? { label: 'Good', color: '#E8B86D' }
    : score >= 40 ? { label: 'Fair', color: '#F0B060' }
    : { label: 'Low', color: '#E07070' }

  const s = SIZES[size] || SIZES.sm
  const gradient = 'conic-gradient(from 180deg, #E07070 0deg, #F0B060 60deg, #E8B86D 120deg, #6ECB8B 180deg, transparent 180deg)'
  const maskVal = `radial-gradient(circle at 50% 100%, ${s.mask})`

  return (
    <div className="flex flex-col items-center">
      <div className={`relative ${s.wrap} overflow-hidden`}>
        <div className={`absolute inset-0 ${s.border} border-vf-surface2 rounded-t-full border-b-0`} />
        <div className="absolute inset-0 rounded-t-full border-b-0 overflow-hidden"
          style={{ background: gradient, mask: maskVal, WebkitMask: maskVal }}
        />
        <motion.div
          className={`absolute bottom-0 left-1/2 w-0.5 ${s.needle} origin-bottom -translate-x-1/2`}
          initial={{ rotate: -90 }}
          animate={{ rotate: rotation }}
          transition={{ type: 'spring', damping: 15, stiffness: 60 }}
        >
          <div className={`${s.dot} rounded-full bg-white absolute top-0 left-1/2 -translate-x-1/2`} />
          <div className="w-full h-full bg-white rounded-full" />
        </motion.div>
        <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 ${s.hub} bg-vf-surface3 rounded-full border-2 border-vf-bg z-10`} />
      </div>
      <div className={`${s.score} font-display font-black text-vf-text mt-1`}>{score}</div>
      <div className="text-[10px] font-bold uppercase tracking-wider mt-0.5" style={{ color: zone.color }}>{zone.label}</div>
    </div>
  )
}
