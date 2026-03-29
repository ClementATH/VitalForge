import React, { useEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Bell, MessageCircle, Zap } from 'lucide-react'
import { useStore } from './hooks/useStore'
import BottomNav from './components/BottomNav'
import ErrorBoundary from './components/ErrorBoundary'
import ToastContainer from './components/Toast'
import TodayScreen from './screens/TodayScreen'
import PlannerScreen from './screens/PlannerScreen'
import WorkoutScreen from './screens/WorkoutScreen'
import NutritionScreen from './screens/NutritionScreen'
import HabitsScreen from './screens/HabitsScreen'
import SocialScreen from './screens/SocialScreen'
import MessagesScreen from './screens/MessagesScreen'
import { directionalVariants, TAB_ORDER } from './lib/animations'

const VALID_TABS = ['today', 'planner', 'workout', 'nutrition', 'habits', 'social', 'messages']

function RouterSync() {
  const location = useLocation()
  const setActiveTab = useStore(s => s.setActiveTab)

  useEffect(() => {
    const tab = location.pathname.slice(1) || 'today'
    if (VALID_TABS.includes(tab)) {
      setActiveTab(tab)
    }
  }, [location.pathname, setActiveTab])

  return null
}

export default function App() {
  const hydrated = useStore(s => s._hasHydrated)
  const location = useLocation()
  const navigate = useNavigate()
  const user = useStore(s => s.user)
  const messages = useStore(s => s.messages)
  const prevTabRef = useRef('today')

  const currentTab = location.pathname.slice(1) || 'today'
  const currentIndex = TAB_ORDER.indexOf(currentTab)
  const prevIndex = TAB_ORDER.indexOf(prevTabRef.current)
  const direction = currentIndex >= 0 && prevIndex >= 0
    ? (currentIndex >= prevIndex ? 1 : -1)
    : 1

  useEffect(() => {
    if (TAB_ORDER.includes(currentTab)) {
      prevTabRef.current = currentTab
    }
  }, [currentTab])

  const unreadCount = messages?.reduce((sum, m) => sum + (m.unread || 0), 0) || 0

  if (!hydrated) {
    return <div className="h-full bg-vf-bg" />
  }

  return (
    <div className="h-full bg-vf-bg mesh-bg flex flex-col relative">
      <RouterSync />

      {/* Subtle warm ambient gradient at top */}
      <div className="absolute top-0 left-0 right-0 h-48 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(232,184,109,0.02), transparent)' }} />

      {/* App header */}
      <header className="shrink-0 px-5 pt-4 pb-3 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vf-accent to-vf-accentBr flex items-center justify-center" style={{ boxShadow: '0 0 12px rgba(232,184,109,0.25)' }}>
            <Zap size={14} className="text-vf-bg" fill="currentColor" />
          </div>
          <h1 className="text-sm font-display font-black tracking-[0.12em] gradient-text">VITALFORGE</h1>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.92 }}
            className="w-9 h-9 rounded-xl bg-vf-surface1 border border-white/[0.04] flex items-center justify-center relative"
            aria-label="Notifications"
          >
            <Bell size={16} className="text-vf-dim" />
            <div className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-vf-danger" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => navigate('/messages')}
            className="w-9 h-9 rounded-xl bg-vf-surface1 border border-white/[0.04] flex items-center justify-center relative"
            aria-label="Messages"
          >
            <MessageCircle size={16} className="text-vf-dim" />
            {unreadCount > 0 && (
              <div className="absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-1 rounded-full bg-vf-accent flex items-center justify-center">
                <span className="text-[8px] font-bold text-vf-bg">{unreadCount}</span>
              </div>
            )}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            className="w-9 h-9 rounded-xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(232,184,109,0.25), rgba(201,160,220,0.2))', padding: '1.5px' }}
            aria-label="Profile"
          >
            <div className="w-full h-full rounded-[10px] bg-vf-surface1 flex items-center justify-center">
              <span className="text-[10px] font-bold text-vf-text">{user.avatar || 'U'}</span>
            </div>
          </motion.button>
        </div>
      </header>

      {/* Screen content */}
      <main className="flex-1 overflow-y-auto px-4 pb-4 relative z-10" style={{ WebkitOverflowScrolling: 'touch' }}>
        <ErrorBoundary>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={location.pathname}
              custom={direction}
              variants={directionalVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="min-h-full"
            >
              <Routes location={location}>
                <Route path="/today" element={<TodayScreen />} />
                <Route path="/planner" element={<PlannerScreen />} />
                <Route path="/workout" element={<WorkoutScreen />} />
                <Route path="/nutrition" element={<NutritionScreen />} />
                <Route path="/habits" element={<HabitsScreen />} />
                <Route path="/social" element={<SocialScreen />} />
                <Route path="/messages" element={<MessagesScreen />} />
                <Route path="*" element={<Navigate to="/today" replace />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </ErrorBoundary>
      </main>

      <ToastContainer />
      <BottomNav />
    </div>
  )
}
