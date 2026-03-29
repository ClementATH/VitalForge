import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Zap, Trophy, ChevronRight } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { useNavigate } from 'react-router-dom'
import { staggerContainer, staggerItem } from '../lib/animations'

// Components
import WellnessCard from '../components/today/WellnessCard'
import NutritionCard from '../components/today/NutritionCard'
import WorkoutSuggestion from '../components/today/WorkoutSuggestion'
import StatsGrid from '../components/today/StatsGrid'
import RecentActivity from '../components/today/RecentActivity'

export default function TodayScreen() {
  const navigate = useNavigate()
  const { 
    user, today, habits, addWater, workoutHistory, personalRecords, 
    getWellnessScore, getWeeklyVolume, getWeeklyWorkoutCount, getAchievements, getTodayProgram 
  } = useStore()

  const wellnessScore = getWellnessScore()
  const weeklyVolume = getWeeklyVolume()
  const weeklyWorkouts = getWeeklyWorkoutCount()

  // Today's scheduled workout using centralized logic
  const todaySuggestion = getTodayProgram()
  const todayProgram = todaySuggestion?.program
  const todayDay = todaySuggestion?.day

  // Recent PRs count
  const recentPRs = useMemo(() => {
    const weekAgo = Date.now() - 7 * 86400000
    return Object.values(personalRecords).filter(pr => pr.date >= weekAgo).length
  }, [personalRecords])

  // Time-based greeting
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'

  // AI insight based on real data
  const aiInsight = useMemo(() => {
    const proteinPct = Math.round((today.proteinConsumed / user.proteinTarget) * 100)
    const calRemaining = Math.max(0, user.calorieTarget - today.caloriesConsumed)
    
    if (habits.sleep.today < 7) return `Sleep was ${habits.sleep.today}h — below your 8h target. Your compound lifts may dip ~12% today. Consider extra rest between sets.`
    if (proteinPct < 50 && hour > 14) return `Protein is at ${proteinPct}% with ${calRemaining} cal left. Try a high-protein dinner like grilled salmon to close the gap.`
    if (recentPRs > 0) return `You hit ${recentPRs} PR${recentPRs > 1 ? 's' : ''} this week. Recovery is key — keep sleep above 7h and hydration on target.`
    if (weeklyWorkouts >= 4) return `${weeklyWorkouts} sessions this week — strong consistency. Your weekly volume is ${weeklyVolume.toLocaleString()} lbs. Keep pushing.`
    return `Wellness score is ${wellnessScore}/100 today. ${calRemaining} calories left, protein at ${proteinPct}%. ${today.workoutCompleted ? 'Great session today!' : 'Time to get your workout in!'}`
  }, [today, habits, user, wellnessScore, recentPRs, weeklyVolume, weeklyWorkouts, hour])

  // Achievements summary
  const achievements = useMemo(() => getAchievements(), [getAchievements])
  const unlockedCount = achievements.filter(a => a.unlocked).length
  const nextToUnlock = achievements.filter(a => !a.unlocked).sort((a, b) => b.progress - a.progress).slice(0, 2)

  return (
    <motion.div
      className="space-y-3 pb-24"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      {/* Greeting + Streak */}
      <motion.div variants={staggerItem} className="flex items-end justify-between pt-1">
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest text-vf-muted mb-0.5">{greeting}</h4>
          <h1 className="text-2xl font-display font-black text-vf-text">{user.name}</h1>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-vf-surface1 border border-white/[0.04]">
          <Zap size={14} className="text-vf-accent fill-vf-accent" />
          <span className="text-sm font-display font-black text-vf-text font-mono">{user.streak}</span>
          <span className="text-[10px] font-bold text-vf-dim uppercase tracking-tighter">Streak</span>
        </div>
      </motion.div>

      {/* AI Daily Insight */}
      <motion.div 
        variants={staggerItem} 
        className="crystal-card p-4 bg-gradient-to-r from-vf-accent/10 to-transparent border-l-4 border-vf-accent/40"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-vf-accent/20 flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-vf-accent" />
          </div>
          <p className="text-xs text-vf-secondary leading-relaxed font-medium">
            {aiInsight}
          </p>
        </div>
      </motion.div>

      {/* Wellness Flow Card */}
      <WellnessCard 
        wellnessScore={wellnessScore} 
        habits={habits} 
        addWater={addWater} 
        navigate={navigate} 
      />

      {/* Workout Suggestion Card */}
      <WorkoutSuggestion 
        todayDay={todayDay} 
        todayProgram={todayProgram} 
        workoutCompleted={today.workoutCompleted} 
        navigate={navigate} 
      />

      {/* Nutrition Summary Card */}
      <NutritionCard 
        today={today} 
        user={user} 
        navigate={navigate} 
      />

      {/* Stats Quick Grid */}
      <StatsGrid 
        weeklyWorkouts={weeklyWorkouts} 
        weeklyVolume={weeklyVolume} 
        recentPRs={recentPRs} 
        unlockedCount={unlockedCount} 
      />

      {/* Recent Activity Mini-Feed */}
      <RecentActivity 
        workoutHistory={workoutHistory} 
        navigate={navigate} 
      />

      {/* Next Achievements Teaser */}
      <motion.div variants={staggerItem} className="crystal-card p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-vf-primary" />
            <h3 className="text-[13px] font-display font-black text-vf-text uppercase tracking-wider">Milestones</h3>
          </div>
          <span className="text-[10px] font-bold text-vf-muted">{unlockedCount} / {achievements.length} Unlocked</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {nextToUnlock.map(badge => (
            <div key={badge.id} className="p-3 rounded-2xl bg-vf-surface1/60 border border-white/[0.04] space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-vf-surface2 flex items-center justify-center">
                  <span className="text-[10px]">🏆</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold text-vf-text truncate">{badge.name}</div>
                  <div className="text-[9px] text-vf-dim font-bold">{Math.round(badge.progress * 100)}%</div>
                </div>
              </div>
              <div className="h-1 rounded-full bg-vf-surface3 overflow-hidden">
                <motion.div 
                  className="h-full bg-vf-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${badge.progress * 100}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Padding */}
      <div className="h-4" />
    </motion.div>
  )
}
