import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, Dumbbell, UtensilsCrossed, Brain, Users } from 'lucide-react'

const tabs = [
  { id: 'today', label: 'Today', Icon: LayoutDashboard },
  { id: 'workout', label: 'Workout', Icon: Dumbbell },
  { id: 'nutrition', label: 'Nutrition', Icon: UtensilsCrossed },
  { id: 'habits', label: 'Habits', Icon: Brain },
  { id: 'social', label: 'Social', Icon: Users },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const activeTab = location.pathname.slice(1) || 'today'

  return (
    <nav className="bottom-nav fixed bottom-0 left-0 right-0 bg-vf-bg/95 backdrop-blur-xl border-t border-vf-border/50 z-50" role="tablist">
      <div className="flex justify-around items-center px-1 pt-1.5 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const active = activeTab === tab.id
          const Icon = tab.Icon
          return (
            <motion.button
              key={tab.id}
              onClick={() => navigate(`/${tab.id}`)}
              whileTap={{ scale: 0.92 }}
              className={`relative flex flex-col items-center gap-0.5 py-1.5 px-4 rounded-xl transition-all duration-200
                ${active ? 'text-vf-accent' : 'text-vf-muted hover:text-vf-dim'}`}
              role="tab"
              aria-selected={active}
              aria-label={tab.label}
            >
              <Icon size={20} strokeWidth={active ? 2.2 : 1.5} />
              <span className={`text-[10px] font-medium ${active ? 'text-vf-accent' : 'text-vf-muted'}`}>
                {tab.label}
              </span>
              {active && (
                <motion.div
                  className="absolute -bottom-1.5 w-5 h-0.5 rounded-full bg-vf-accent"
                  layoutId="tab-indicator"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}
