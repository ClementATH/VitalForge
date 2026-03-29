import React from 'react'
import { motion } from 'framer-motion'

export default function ProgressRing({
  value,
  max,
  size = 80,
  strokeWidth = 6,
  color = '#E8B86D',
  secondaryColor,
  bgColor = '#292524',
  children,
  label,
  animate = true,
  glow = false,
  shimmer = false
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(value / max, 1)
  const offset = circumference * (1 - progress)
  const pct = Math.round(progress * 100)

  // Unique ID for gradients if needed
  const gradientId = `ring-gradient-${color.replace('#', '')}`

  return (
    <div
      className={`relative inline-flex items-center justify-center ${glow ? 'glow-pulse' : ''}`}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label || `${pct}% complete`}
    >
      <svg width={size} height={size} className="-rotate-90 overflow-visible">
        {secondaryColor && (
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor={secondaryColor} />
            </linearGradient>
          </defs>
        )}

        {/* Background Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={bgColor} strokeWidth={strokeWidth} fill="none"
        />

        {/* Progress Track */}
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={secondaryColor ? `url(#${gradientId})` : color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={animate ? { duration: 1.5, ease: [0.16, 1, 0.3, 1] } : { duration: 0 }}
        />

        {/* Shimmer Effect Overlay */}
        {shimmer && (
          <motion.circle
            cx={size / 2} cy={size / 2} r={radius}
            stroke="white"
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.1} ${circumference * 0.9}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: -circumference }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ opacity: 0.2 }}
          />
        )}
      </svg>

      {/* Center Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>

      {/* Subtle Glow Filter (SVG based) */}
      {glow && (
        <svg className="absolute inset-0 pointer-events-none overflow-visible" width={size} height={size}>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            stroke={color} strokeWidth={strokeWidth} fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ filter: 'url(#glow)', opacity: 0.3 }}
            className="-rotate-90"
          />
        </svg>
      )}
    </div>
  )
}
