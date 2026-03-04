import React from 'react'

export default function Skeleton({ className = '', lines = 1, circle = false, height = 'h-4' }) {
  if (circle) {
    return <div className={`rounded-full bg-vf-elevated shimmer ${className}`} aria-hidden="true" />
  }
  return (
    <div className={`space-y-2 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`${height} rounded-lg bg-vf-elevated shimmer`}
          style={{ width: i === lines - 1 && lines > 1 ? '70%' : '100%' }}
        />
      ))}
    </div>
  )
}
