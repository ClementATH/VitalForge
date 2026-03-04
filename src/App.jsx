import React, { useEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Bell, User, Zap } from 'lucide-react'
import { useStore } from './hooks/useStore'
import BottomNav from './components/BottomNav'
import ErrorBoundary from './components/ErrorBoundary'
import ToastContainer from './components/Toast'
import TodayScreen from './screens/TodayScreen'
import WorkoutScreen from './screens/WorkoutScreen'
import NutritionScreen from './screens/NutritionScreen'
import HabitsScreen from './screens/HabitsScreen'
import SocialScreen from './screens/SocialScreen'
import { directionalVariants, TAB_ORDER } from './lib/animations'

const VALID_TABS = ['today', 'workout', 'nutrition', 'habits', 'social']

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
  const user = useStore(s => s.user)
  const prevTabRef = useRef('today')

  const currentTab = location.pathname.slice(1) || 'today'
  const direction = TAB_ORDER.indexOf(currentTab) >= TAB_ORDER.indexOf(prevTabRef.current) ? 1 : -1

  useEffect(() => {
    prevTabRef.current = currentTab
  }, [currentTab])

  if (!hydrated) {
    return (
      <div className="h-full bg-vf-bg flex items-center justify-center relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-vf-accent/5 blur-[100px]" />
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 rounded-full bg-vf-purple/5 blur-[80px]" />

        <motion.div
          className="text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-vf-accent to-vf-accentBr flex items-center justify-center mx-auto mb-5 shadow-lg shadow-vf-accent/20"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Zap size={28} className="text-black" fill="black" />
          </motion.div>
          <h1 className="text-xl font-display font-black tracking-[0.2em] gradient-text">VITALFORGE</h1>
          <p className="text-xs text-vf-muted mt-2 font-medium">AI-Powered Fitness</p>
          <div className="mt-5 w-32 h-1 rounded-full bg-vf-elevated mx-auto overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-vf-accent to-vf-accentBr"
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="h-full bg-vf-bg flex flex-col relative">
      <RouterSync />

      {/* Subtle ambient gradient */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-vf-accent/[0.02] to-transparent pointer-events-none" />

      {/* App header */}
      <header className="shrink-0 px-5 pt-4 pb-3 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vf-accent to-vf-accentBr flex items-center justify-center">
            <Zap size={14} className="text-black" fill="black" />
          </div>
          <h1 className="text-base font-display font-black tracking-[0.12em] gradient-text">VITALFORGE</h1>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.92 }}
            className="w-9 h-9 rounded-xl bg-vf-card/80 border border-vf-border/40 flex items-center justify-center"
            aria-label="Notifications"
          >
            <Bell size={15} className="text-vf-dim" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-vf-accent/15 to-vf-purple/15 border border-vf-accent/10 flex items-center justify-center"
            aria-label="Profile"
          >
            <span className="text-[10px] font-bold text-vf-text">{user.name?.slice(0, 2).toUpperCase() || 'U'}</span>
          </motion.button>
        </div>
      </header>

      {/* Screen content */}
      <main className="flex-1 overflow-y-auto px-4 pb-4 relative z-10">
        <ErrorBoundary>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={location.pathname}
              custom={direction}
              variants={directionalVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <Routes location={location}>
                <Route path="/today" element={<TodayScreen />} />
                <Route path="/workout" element={<WorkoutScreen />} />
                <Route path="/nutrition" element={<NutritionScreen />} />
                <Route path="/habits" element={<HabitsScreen />} />
                <Route path="/social" element={<SocialScreen />} />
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
