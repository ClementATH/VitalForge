import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, CalendarDays, Dumbbell, UtensilsCrossed, Brain, Users } from 'lucide-react'

const navItems = [
  { id: 'today', icon: LayoutDashboard, label: 'Home', path: '/today' },
  { id: 'planner', icon: CalendarDays, label: 'Planner', path: '/planner' },
  { id: 'workout', icon: Dumbbell, label: 'Workout', path: '/workout' },
  { id: 'nutrition', icon: UtensilsCrossed, label: 'Nutrition', path: '/nutrition' },
  { id: 'habits', icon: Brain, label: 'Habits', path: '/habits' },
  { id: 'social', icon: Users, label: 'Social', path: '/social' },
]

const TAB_COUNT = navItems.length

export default function BottomNav() {
  const location = useLocation()
  const currentPath = location.pathname.slice(1) || 'today'
  const activeIndex = navItems.findIndex(n => n.id === currentPath)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bottom-nav bg-vf-bg/85 backdrop-blur-[24px] border-t border-white/[0.04] pb-safe">
      <div className="flex justify-between items-center px-1 py-1.5 relative" role="tablist">

        {/* Sliding pill indicator */}
        {activeIndex !== -1 && (
          <motion.div
            className="absolute top-1.5 bottom-1.5 bg-vf-surface1 rounded-2xl"
            style={{ border: '1px solid rgba(250,250,249,0.06)' }}
            initial={false}
            animate={{
              width: `calc(100% / ${TAB_COUNT} - 6px)`,
              left: `calc((100% / ${TAB_COUNT}) * ${activeIndex} + 3px)`,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          />
        )}

        {navItems.map((item) => {
          const isActive = currentPath === item.id
          return (
            <NavLink
              key={item.id}
              to={item.path}
              role="tab"
              aria-selected={isActive}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 relative z-10"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <item.icon
                size={20}
                className={`transition-all duration-200 ${
                  isActive
                    ? 'text-vf-accent drop-shadow-[0_0_6px_rgba(232,184,109,0.5)]'
                    : 'text-vf-muted'
                }`}
              />
              <span className={`text-[8px] font-semibold uppercase tracking-wider transition-colors duration-200 ${
                isActive ? 'text-vf-text' : 'text-vf-muted'
              }`}>
                {item.label}
              </span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
