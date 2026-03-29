import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getExercise } from '../data/exercises'

// ── Macro Calculator ──
const calcMacros = (meals) => {
  let cal = 0, protein = 0, carbs = 0, fat = 0
  meals.forEach(m => m.items.forEach(item => {
    cal += item.cal || 0
    protein += item.protein || 0
    carbs += item.carbs || 0
    fat += item.fat || 0
  }))
  return { caloriesConsumed: cal, proteinConsumed: protein, carbsConsumed: carbs, fatConsumed: fat }
}

// ── Wellness Score Calculator ──
const calcWellnessScore = (habits) => {
  let score = 0, count = 0
  // Alcohol: 0 = 100, 1 = 50, 2+ = 0
  score += habits.alcohol.today === 0 ? 100 : habits.alcohol.today === 1 ? 50 : 0; count++
  // Smoking: 0 = 100, any = 0
  score += habits.smoking.today === 0 ? 100 : 0; count++
  // Sleep: 8+ = 100, 7 = 80, 6 = 50, <6 = 20
  const sl = habits.sleep.today
  score += sl >= 8 ? 100 : sl >= 7 ? 80 : sl >= 6 ? 50 : 20; count++
  // Water: target+ = 100, 70%+ = 70, 50%+ = 40, <50% = 15
  const wPct = habits.water.today / (habits.water.target || 10)
  score += wPct >= 1 ? 100 : wPct >= 0.7 ? 70 : wPct >= 0.5 ? 40 : 15; count++
  // Sedentary: <=4 = 100, <=6 = 60, <=8 = 30, >8 = 10
  const sed = habits.sedentary.today
  score += sed <= 4 ? 100 : sed <= 6 ? 60 : sed <= 8 ? 30 : 10; count++
  // Meditation: done = 100, not = 30
  score += habits.meditation.today ? 100 : 30; count++
  return Math.round(score / count)
}

// ── Generate Past Workout Seed Data ──
const generateSeedWorkouts = () => {
  const now = new Date()
  const day = 86400000
  
  // Set to noon to avoid day-boundary issues
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0).getTime()
  
  return [
    {
      id: 'wh_s1', date: base - 1 * day, programName: 'Upper / Lower', dayName: 'Upper A',
      duration: 3600000, totalVolume: 18200, exercisesCompleted: 5, prsHit: 0,
      exercises: [
        { exerciseId: 'bench_press', sets: [{ weight: 185, reps: 6, completed: true }, { weight: 185, reps: 6, completed: true }, { weight: 185, reps: 5, completed: true }, { weight: 185, reps: 5, completed: true }] },
        { exerciseId: 'barbell_row', sets: [{ weight: 155, reps: 8, completed: true }, { weight: 155, reps: 8, completed: true }, { weight: 155, reps: 7, completed: true }] },
        { exerciseId: 'ohp', sets: [{ weight: 110, reps: 8, completed: true }, { weight: 110, reps: 8, completed: true }, { weight: 110, reps: 7, completed: true }] },
        { exerciseId: 'dumbbell_curl', sets: [{ weight: 35, reps: 12, completed: true }, { weight: 35, reps: 10, completed: true }, { weight: 35, reps: 10, completed: true }] },
        { exerciseId: 'tricep_pushdown', sets: [{ weight: 60, reps: 12, completed: true }, { weight: 60, reps: 12, completed: true }, { weight: 60, reps: 10, completed: true }] },
      ],
    },
    {
      id: 'wh_s2', date: base - 3 * day, programName: 'Upper / Lower', dayName: 'Lower A',
      duration: 3300000, totalVolume: 22400, exercisesCompleted: 4, prsHit: 1,
      exercises: [
        { exerciseId: 'squat', sets: [{ weight: 235, reps: 6, completed: true }, { weight: 235, reps: 6, completed: true }, { weight: 235, reps: 5, completed: true }, { weight: 235, reps: 5, completed: true }] },
        { exerciseId: 'rdl', sets: [{ weight: 195, reps: 10, completed: true }, { weight: 195, reps: 8, completed: true }, { weight: 195, reps: 8, completed: true }] },
        { exerciseId: 'leg_press', sets: [{ weight: 360, reps: 12, completed: true }, { weight: 360, reps: 10, completed: true }, { weight: 360, reps: 10, completed: true }] },
        { exerciseId: 'leg_curl', sets: [{ weight: 100, reps: 12, completed: true }, { weight: 100, reps: 12, completed: true }, { weight: 100, reps: 10, completed: true }] },
      ],
    },
    {
      id: 'wh_s3', date: base - 5 * day, programName: 'Upper / Lower', dayName: 'Upper B',
      duration: 3480000, totalVolume: 16800, exercisesCompleted: 5, prsHit: 0,
      exercises: [
        { exerciseId: 'incline_dumbbell_press', sets: [{ weight: 70, reps: 10, completed: true }, { weight: 70, reps: 8, completed: true }, { weight: 70, reps: 8, completed: true }] },
        { exerciseId: 'lat_pulldown', sets: [{ weight: 140, reps: 10, completed: true }, { weight: 140, reps: 10, completed: true }, { weight: 140, reps: 8, completed: true }] },
        { exerciseId: 'lateral_raise', sets: [{ weight: 20, reps: 15, completed: true }, { weight: 20, reps: 12, completed: true }, { weight: 20, reps: 12, completed: true }] },
        { exerciseId: 'hammer_curl', sets: [{ weight: 30, reps: 12, completed: true }, { weight: 30, reps: 10, completed: true }, { weight: 30, reps: 10, completed: true }] },
        { exerciseId: 'overhead_tricep', sets: [{ weight: 55, reps: 12, completed: true }, { weight: 55, reps: 10, completed: true }, { weight: 55, reps: 10, completed: true }] },
      ],
    },
    {
      id: 'wh_s4', date: base - 7 * day, programName: 'Upper / Lower', dayName: 'Lower B',
      duration: 3180000, totalVolume: 19600, exercisesCompleted: 4, prsHit: 0,
      exercises: [
        { exerciseId: 'squat', sets: [{ weight: 225, reps: 8, completed: true }, { weight: 225, reps: 8, completed: true }, { weight: 225, reps: 7, completed: true }] },
        { exerciseId: 'bulgarian_split_squat', sets: [{ weight: 40, reps: 10, completed: true }, { weight: 40, reps: 10, completed: true }, { weight: 40, reps: 8, completed: true }] },
        { exerciseId: 'leg_extension', sets: [{ weight: 120, reps: 12, completed: true }, { weight: 120, reps: 12, completed: true }, { weight: 120, reps: 10, completed: true }] },
        { exerciseId: 'calf_raise', sets: [{ weight: 180, reps: 15, completed: true }, { weight: 180, reps: 15, completed: true }, { weight: 180, reps: 12, completed: true }] },
      ],
    },
    {
      id: 'wh_s5', date: base - 8 * day, programName: 'Upper / Lower', dayName: 'Upper A',
      duration: 3540000, totalVolume: 17100, exercisesCompleted: 5, prsHit: 1,
      exercises: [
        { exerciseId: 'bench_press', sets: [{ weight: 180, reps: 6, completed: true }, { weight: 180, reps: 6, completed: true }, { weight: 180, reps: 6, completed: true }, { weight: 180, reps: 5, completed: true }] },
        { exerciseId: 'barbell_row', sets: [{ weight: 150, reps: 8, completed: true }, { weight: 150, reps: 8, completed: true }, { weight: 150, reps: 8, completed: true }] },
        { exerciseId: 'ohp', sets: [{ weight: 105, reps: 8, completed: true }, { weight: 105, reps: 8, completed: true }, { weight: 105, reps: 7, completed: true }] },
        { exerciseId: 'dumbbell_curl', sets: [{ weight: 30, reps: 12, completed: true }, { weight: 30, reps: 12, completed: true }, { weight: 30, reps: 10, completed: true }] },
        { exerciseId: 'tricep_pushdown', sets: [{ weight: 55, reps: 12, completed: true }, { weight: 55, reps: 12, completed: true }, { weight: 55, reps: 10, completed: true }] },
      ],
    },
    {
      id: 'wh_s6', date: base - 10 * day, programName: 'Upper / Lower', dayName: 'Lower A',
      duration: 3360000, totalVolume: 21200, exercisesCompleted: 4, prsHit: 0,
      exercises: [
        { exerciseId: 'squat', sets: [{ weight: 230, reps: 6, completed: true }, { weight: 230, reps: 6, completed: true }, { weight: 230, reps: 5, completed: true }, { weight: 230, reps: 5, completed: true }] },
        { exerciseId: 'rdl', sets: [{ weight: 185, reps: 10, completed: true }, { weight: 185, reps: 10, completed: true }, { weight: 185, reps: 8, completed: true }] },
        { exerciseId: 'leg_press', sets: [{ weight: 340, reps: 12, completed: true }, { weight: 340, reps: 12, completed: true }, { weight: 340, reps: 10, completed: true }] },
        { exerciseId: 'leg_curl', sets: [{ weight: 95, reps: 12, completed: true }, { weight: 95, reps: 12, completed: true }, { weight: 95, reps: 10, completed: true }] },
      ],
    },
    {
      id: 'wh_s7', date: base - 12 * day, programName: 'Upper / Lower', dayName: 'Upper B',
      duration: 3420000, totalVolume: 15900, exercisesCompleted: 5, prsHit: 0,
      exercises: [
        { exerciseId: 'incline_dumbbell_press', sets: [{ weight: 65, reps: 10, completed: true }, { weight: 65, reps: 10, completed: true }, { weight: 65, reps: 8, completed: true }] },
        { exerciseId: 'lat_pulldown', sets: [{ weight: 135, reps: 10, completed: true }, { weight: 135, reps: 10, completed: true }, { weight: 135, reps: 8, completed: true }] },
        { exerciseId: 'lateral_raise', sets: [{ weight: 17.5, reps: 15, completed: true }, { weight: 17.5, reps: 12, completed: true }, { weight: 17.5, reps: 12, completed: true }] },
        { exerciseId: 'hammer_curl', sets: [{ weight: 30, reps: 12, completed: true }, { weight: 30, reps: 10, completed: true }] },
        { exerciseId: 'overhead_tricep', sets: [{ weight: 50, reps: 12, completed: true }, { weight: 50, reps: 12, completed: true }, { weight: 50, reps: 10, completed: true }] },
      ],
    },
    {
      id: 'wh_s8', date: base - 14 * day, programName: 'Upper / Lower', dayName: 'Lower B',
      duration: 3000000, totalVolume: 18400, exercisesCompleted: 4, prsHit: 0,
      exercises: [
        { exerciseId: 'squat', sets: [{ weight: 220, reps: 8, completed: true }, { weight: 220, reps: 8, completed: true }, { weight: 220, reps: 7, completed: true }] },
        { exerciseId: 'bulgarian_split_squat', sets: [{ weight: 35, reps: 10, completed: true }, { weight: 35, reps: 10, completed: true }, { weight: 35, reps: 10, completed: true }] },
        { exerciseId: 'leg_extension', sets: [{ weight: 115, reps: 12, completed: true }, { weight: 115, reps: 12, completed: true }, { weight: 115, reps: 10, completed: true }] },
        { exerciseId: 'calf_raise', sets: [{ weight: 160, reps: 15, completed: true }, { weight: 160, reps: 15, completed: true }, { weight: 160, reps: 12, completed: true }] },
      ],
    },
  ]
}


// ── AI Coach Response Generator ──
const generateAIResponse = (userMsg, state) => {
  const msg = userMsg.toLowerCase()
  const { today, habits, user, personalRecords, workoutHistory } = state
  const proteinPct = Math.round((today.proteinConsumed / user.proteinTarget) * 100)
  const calRemaining = user.calorieTarget - today.caloriesConsumed
  const recentWorkouts = workoutHistory.slice(0, 3)
  const wellnessScore = calcWellnessScore(habits)

  if (msg.includes('protein') || msg.includes('macro') || msg.includes('eat')) {
    return `Your protein is at ${today.proteinConsumed}g / ${user.proteinTarget}g (${proteinPct}%). You have ${calRemaining} calories left today. For dinner, I'd suggest grilled salmon with quinoa and roasted vegetables — that's roughly 52g protein, 45g carbs, 18g fat. It'll put you right at your targets.`
  }
  if (msg.includes('sleep') || msg.includes('tired') || msg.includes('rest')) {
    return `You logged ${habits.sleep.today} hours of sleep. ${habits.sleep.today >= 7 ? 'That\'s solid — your recovery should be good for tomorrow\'s session.' : 'That\'s below your 8-hour target. Try cutting caffeine after 2 PM and dimming screens an hour before bed. Your squat performance tends to drop ~12% when sleep is under 7 hours.'}`
  }
  if (msg.includes('workout') || msg.includes('train') || msg.includes('lift')) {
    const lastW = recentWorkouts[0]
    if (lastW) {
      return `Your last session was ${lastW.dayName} — ${lastW.exercisesCompleted} exercises, ${lastW.totalVolume.toLocaleString()} lbs total volume${lastW.prsHit > 0 ? `, and ${lastW.prsHit} PR${lastW.prsHit > 1 ? 's' : ''}!` : '.'} Based on your recovery metrics (wellness score: ${wellnessScore}/100), ${wellnessScore >= 70 ? 'you\'re good to push hard today.' : 'I\'d suggest a moderate intensity session.'}`
    }
    return `Ready to train! Based on your 4-day Upper/Lower split, today would be a great day for an upper body session. Your bench has been progressing well — I'd suggest trying ${(personalRecords.bench_press?.weight || 185) + 5} lbs today.`
  }
  if (msg.includes('pr') || msg.includes('record') || msg.includes('best')) {
    const prs = Object.entries(personalRecords).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v.weight} lbs × ${v.reps}`).join('\n')
    return `Here are your current PRs:\n${prs}\n\nBased on your progression rate, you're on track to hit a 200+ lb bench within 3-4 weeks. Keep the sleep above 7 hours and protein above 180g.`
  }
  if (msg.includes('water') || msg.includes('hydrat')) {
    return `You're at ${today.waterGlasses}/${today.waterTarget} glasses today. ${today.waterGlasses < 6 ? 'You\'re behind — try to get 2 more in before your workout. Dehydration can reduce strength by up to 25%.' : 'Good progress. Keep sipping throughout the afternoon.'}`
  }
  if (msg.includes('wellness') || msg.includes('score') || msg.includes('health')) {
    return `Your wellness score is ${wellnessScore}/100 today. ${wellnessScore >= 80 ? 'Excellent — all systems green. Perfect day for a heavy session.' : wellnessScore >= 60 ? 'Decent, but a couple areas could improve. Focus on hydration and sleep quality.' : 'A few red flags today. Consider a lighter workout and focus on recovery habits.'}`
  }
  // Default contextual response
  return `Here's your daily snapshot: ${proteinPct}% protein target, ${today.waterGlasses}/${today.waterTarget} water, ${habits.sleep.today}hrs sleep, wellness score ${wellnessScore}/100. ${calRemaining > 0 ? `${calRemaining} calories remaining for today.` : 'You\'ve hit your calorie target!'} ${today.workoutCompleted ? 'Great job getting your workout in!' : 'Still time to get a session in today.'} What would you like to dive into?`
}

export const useStore = create(
  persist(
    (set, get) => ({
      _hasHydrated: false,

      // ── UI State ──
      activeTab: 'today',
      setActiveTab: (tab) => set({ activeTab: tab }),

      toasts: [],
      addToast: (message, type = 'success') => {
        const id = Date.now() + Math.random()
        set(state => ({ toasts: [...state.toasts, { id, message, type }] }))
        setTimeout(() => set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })), 3000)
      },
      removeToast: (id) => set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })),

      lastPR: null,
      clearLastPR: () => set({ lastPR: null }),

      // ── Onboarding ──
      onboardingComplete: true, // set false to show onboarding
      completeOnboarding: (data) => set(state => ({
        onboardingComplete: true,
        user: { ...state.user, ...data },
      })),

      // ── User Profile ──
      user: {
        name: 'Clement',
        goal: 'BUILD MUSCLE',
        nutritionMode: 'surplus', // 'deficit' | 'maintenance' | 'surplus'
        weight: 185,
        targetWeight: 190,
        height: '6\'1"',
        age: 24,
        equipment: 'Full Gym',
        level: 'Intermediate',
        calorieTarget: 2850,
        maintenanceCalories: 2550,
        proteinTarget: 200,
        carbTarget: 320,
        fatTarget: 80,
        streak: 12,
        avatar: 'CO',
      },

      // ── Today's Data ──
      today: {
        caloriesConsumed: 1847,
        proteinConsumed: 142,
        carbsConsumed: 198,
        fatConsumed: 52,
        waterGlasses: 7,
        waterTarget: 10,
        steps: 8432,
        stepsTarget: 10000,
        activeMinutes: 45,
        sleepHours: 7.2,
        sleepQuality: 'good',
        workoutCompleted: false,
        moodScore: 7,
        energyLevel: 8,
      },

      // ── Meals ──
      meals: [
        {
          id: 1, name: 'Breakfast', time: '7:30 AM',
          items: [
            { name: 'Oatmeal w/ Banana', cal: 380, protein: 14, carbs: 62, fat: 8 },
            { name: 'Protein Shake', cal: 280, protein: 48, carbs: 12, fat: 4 },
          ],
        },
        {
          id: 2, name: 'Lunch', time: '12:15 PM',
          items: [
            { name: 'Grilled Chicken Bowl', cal: 620, protein: 52, carbs: 68, fat: 18 },
            { name: 'Side Salad', cal: 120, protein: 4, carbs: 14, fat: 6 },
          ],
        },
        {
          id: 3, name: 'Snack', time: '3:00 PM',
          items: [
            { name: 'Greek Yogurt w/ Granola', cal: 280, protein: 18, carbs: 32, fat: 10 },
          ],
        },
        { id: 4, name: 'Dinner', time: null, items: [] },
      ],

      // ── Habits ──
      habits: {
        alcohol: { today: 0, weekAvg: 0.5, status: 'green', daysClean: 5 },
        smoking: { today: 0, weekAvg: 0, status: 'green', daysClean: 365 },
        sleep: { today: 7.2, weekAvg: 7.0, status: 'yellow', target: 8 },
        water: { today: 7, weekAvg: 7.5, status: 'yellow', target: 10 },
        sedentary: { today: 5.2, weekAvg: 6.1, status: 'yellow', target: 4 },
        meditation: { today: false, weekAvg: 3, status: 'yellow', target: 7 },
      },

      habitHistory: {
        alcohol: [0, 0, 0, 1, 0, 0, 0],
        smoking: [0, 0, 0, 0, 0, 0, 0],
        sleep: [7.5, 6.8, 7.2, 7.0, 6.5, 8.0, 7.2],
        water: [8, 7, 9, 6, 8, 7, 7],
        sedentary: [5, 6, 4, 7, 5, 3, 5.2],
        meditation: [1, 0, 1, 1, 0, 1, 0],
      },

      customHabitConfigs: [],

      // ── Workout ──
      currentWorkout: null,
      activeProgram: null,
      customWorkouts: [],

      workoutHistory: generateSeedWorkouts(),

      personalRecords: {
        bench_press: { weight: 195, reps: 5, date: Date.now() - 7 * 86400000 },
        squat: { weight: 245, reps: 5, date: Date.now() - 3 * 86400000 },
        deadlift: { weight: 295, reps: 5, date: Date.now() - 10 * 86400000 },
        ohp: { weight: 115, reps: 8, date: Date.now() - 5 * 86400000 },
        barbell_row: { weight: 165, reps: 6, date: Date.now() - 7 * 86400000 },
        incline_dumbbell_press: { weight: 70, reps: 10, date: Date.now() - 5 * 86400000 },
        lat_pulldown: { weight: 140, reps: 10, date: Date.now() - 5 * 86400000 },
        rdl: { weight: 195, reps: 10, date: Date.now() - 3 * 86400000 },
        leg_press: { weight: 360, reps: 12, date: Date.now() - 3 * 86400000 },
      },

      // ── Social ──
      socialPosts: [
        {
          id: 'post_s1', user: 'Marcus Johnson', avatar: 'MJ', createdAt: Date.now() - 15 * 60000,
          content: 'New bench PR! 315 × 1. Progressive overload tracking in VitalForge helped me dial my recovery perfectly. 6 months ago I was stuck at 275.',
          type: 'pr', likes: 34, comments: 8,
          stats: { exercise: 'Bench Press', weight: '315 lbs', reps: 1, type: 'PR' },
        },
        {
          id: 'post_s2', user: 'Sarah Chen', avatar: 'SC', createdAt: Date.now() - 3600000,
          content: 'Week 3 of the Lean Shred program — down 4 lbs, all lifts maintained. The nutrition insights are honestly a game-changer for cutting.',
          type: 'progress', likes: 21, comments: 5,
          stats: { duration: '58 min', exercises: 6, volume: '12,400 lbs' },
        },
        {
          id: 'post_s3', user: 'Jordan Kim', avatar: 'JK', createdAt: Date.now() - 4 * 3600000,
          content: '30 days smoke-free! VitalForge tracked every craving and correlated it with my workout performance. Seeing the data made all the difference.',
          type: 'milestone', likes: 89, comments: 22,
        },
        {
          id: 'post_s4', user: 'Alex Rivera', avatar: 'AR', createdAt: Date.now() - 6 * 3600000,
          content: 'Upper B hypertrophy day crushed. Face pulls for shoulder health have been a revelation — posture improved dramatically.',
          type: 'workout', likes: 15, comments: 3,
          stats: { duration: '62 min', exercises: 6, volume: '15,800 lbs' },
        },
        {
          id: 'post_s5', user: 'Priya Patel', avatar: 'PP', createdAt: Date.now() - 8 * 3600000,
          content: 'The habit correlation feature just told me my squat numbers drop 12% when I get less than 7 hours of sleep. Data doesn\'t lie — going to bed early tonight!',
          type: 'insight', likes: 42, comments: 11,
        },
        {
          id: 'post_s6', user: 'Tyler Brooks', avatar: 'TB', createdAt: Date.now() - 12 * 3600000,
          content: 'Lower body day — hit 405 on leg press for the first time. Meditation days genuinely correlate with better focus in the gym.',
          type: 'workout', likes: 28, comments: 7,
          stats: { duration: '52 min', exercises: 5, volume: '18,200 lbs' },
        },
        {
          id: 'post_s7', user: 'Emma Wilson', avatar: 'EW', createdAt: Date.now() - 18 * 3600000,
          content: '100 day streak! Consistency > intensity. VitalForge made it feel like a game instead of a chore.',
          type: 'milestone', likes: 156, comments: 31,
        },
        {
          id: 'post_s8', user: 'David Park', avatar: 'DP', createdAt: Date.now() - 24 * 3600000,
          content: 'Water intake at 10/10 for 2 weeks straight. Energy levels are noticeably higher and recovery time has dropped. Small habits, big results.',
          type: 'insight', likes: 18, comments: 4,
        },
      ],
      postLikes: {},
      postComments: {
        'post_s1': [
          { id: 'cmt_1', user: 'Sarah Chen', avatar: 'SC', text: 'Insane PR! What program are you running?', createdAt: Date.now() - 10 * 60000, likes: 3 },
          { id: 'cmt_2', user: 'Alex Rivera', avatar: 'AR', text: 'Goals! Chasing 3 plates next month', createdAt: Date.now() - 8 * 60000, likes: 1 },
        ],
        'post_s3': [
          { id: 'cmt_3', user: 'Emma Wilson', avatar: 'EW', text: 'So proud of you! That takes real strength', createdAt: Date.now() - 3 * 3600000, likes: 8 },
        ],
        'post_s7': [
          { id: 'cmt_4', user: 'Marcus Johnson', avatar: 'MJ', text: '100 days is legendary. Keep going!', createdAt: Date.now() - 16 * 3600000, likes: 12 },
          { id: 'cmt_5', user: 'Priya Patel', avatar: 'PP', text: 'This inspires me so much', createdAt: Date.now() - 15 * 3600000, likes: 5 },
        ],
      },
      postReactions: {},
      joinedChallenges: [],

      // ── Chat / Messages ──
      chatMessages: [
        { id: 1, role: 'ai', text: "Hey Clement! Based on today's data — protein is tracking at 71%, you've hit 7 glasses of water, and sleep was 7.2 hrs. A few things to focus on:" },
        { id: 2, role: 'ai', text: "1) Sleep was decent at 7.2 hrs but below your 8-hr target. Try cutting caffeine after 2 PM.\n2) Dinner not logged yet. Aim for ~650 cal high-protein to finish strong.\n3) Tomorrow is a great day for Upper A. I'm suggesting bumping bench to 190 lbs based on your recovery." },
        { id: 3, role: 'user', text: 'I had a beer with lunch, should I adjust anything?' },
        { id: 4, role: 'ai', text: "One beer = ~150 cal. I've mentally adjusted your budget. Since you've been alcohol-free 5 days, your moderation score stays green. Skip drinks the rest of the week to stay on track for your lean bulk." },
      ],

      messages: [
        {
          id: 'conv_ai', name: 'VitalForge AI', avatar: 'VF', isAI: true,
          lastMessage: 'I\'ve adjusted your training plan based on recovery.', unread: 1,
          updatedAt: Date.now() - 5 * 60000,
        },
        {
          id: 'conv_1', name: 'Sarah J.', avatar: 'SJ', isAI: false,
          lastMessage: 'Great workout today! What program are you on?', unread: 2,
          updatedAt: Date.now() - 30 * 60000,
        },
        {
          id: 'conv_2', name: 'Mike T.', avatar: 'MT', isAI: false,
          lastMessage: 'Down for a push day tomorrow?', unread: 0,
          updatedAt: Date.now() - 2 * 3600000,
        },
      ],

      // ── Favorites ──
      favorites: [
        { name: 'Chicken Breast', cal: 165, protein: 31, carbs: 0, fat: 3.6 },
        { name: 'White Rice', cal: 206, protein: 4.3, carbs: 45, fat: 0.4 },
        { name: 'Protein Shake', cal: 280, protein: 48, carbs: 12, fat: 4 },
        { name: 'Eggs (2 large)', cal: 143, protein: 12.6, carbs: 1, fat: 9.5 },
        { name: 'Greek Yogurt', cal: 100, protein: 17, carbs: 6, fat: 0.7 },
      ],

      // ═══════ ACTIONS ═══════

      // ── Habits ──
      updateHabit: (key, value) => set(state => {
        const computeStatus = () => {
          if (key === 'alcohol' || key === 'smoking') return value === 0 ? 'green' : value <= 1 ? 'yellow' : 'red'
          if (key === 'sleep') return value >= 7.5 ? 'green' : value >= 6.5 ? 'yellow' : 'red'
          if (key === 'water') return value >= 8 ? 'green' : value >= 5 ? 'yellow' : 'red'
          if (key === 'sedentary') return value <= 4 ? 'green' : value <= 6 ? 'yellow' : 'red'
          if (key === 'meditation') return value ? 'green' : 'yellow'
          // Custom habits
          const cfg = state.customHabitConfigs.find(c => c.key === key)
          if (cfg) {
            if (cfg.isBool) return value ? 'green' : 'yellow'
            if (cfg.inverse) return value <= cfg.target ? 'green' : value <= cfg.target * 1.5 ? 'yellow' : 'red'
            return value >= cfg.target ? 'green' : value >= cfg.target * 0.5 ? 'yellow' : 'red'
          }
          return state.habits[key]?.status || 'yellow'
        }
        return {
          habits: {
            ...state.habits,
            [key]: { ...state.habits[key], today: value, status: computeStatus() },
          },
        }
      }),

      // ── Custom Habits ──
      addCustomHabit: (config) => set(state => {
        const key = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
        return {
          customHabitConfigs: [...state.customHabitConfigs, {
            key,
            label: config.label,
            icon: config.icon,
            unit: config.unit || '',
            color: config.color,
            target: config.target,
            step: config.step || 1,
            min: 0,
            max: config.max || config.target * 3,
            isBool: config.isBool || false,
            inverse: config.inverse || false,
          }],
          habits: {
            ...state.habits,
            [key]: { today: config.isBool ? false : 0, weekAvg: 0, status: 'yellow', target: config.target },
          },
          habitHistory: {
            ...state.habitHistory,
            [key]: [0, 0, 0, 0, 0, 0, 0],
          },
        }
      }),

      removeCustomHabit: (key) => set(state => {
        if (!key.startsWith('custom_')) return state
        const { [key]: _h, ...remainingHabits } = state.habits
        const { [key]: _hh, ...remainingHistory } = state.habitHistory
        return {
          customHabitConfigs: state.customHabitConfigs.filter(c => c.key !== key),
          habits: remainingHabits,
          habitHistory: remainingHistory,
        }
      }),

      // ── Nutrition Mode ──
      setNutritionMode: (mode) => set(state => {
        const maintenance = state.user.maintenanceCalories || 2550
        let calorieTarget, proteinTarget, carbTarget, fatTarget
        if (mode === 'surplus') {
          calorieTarget = maintenance + 400
          proteinTarget = Math.round(state.user.weight * 1.1)
          carbTarget = Math.round((calorieTarget * 0.45) / 4)
          fatTarget = Math.round((calorieTarget * 0.25) / 9)
        } else if (mode === 'deficit') {
          calorieTarget = maintenance - 500
          proteinTarget = Math.round(state.user.weight * 1.2)
          carbTarget = Math.round((calorieTarget * 0.35) / 4)
          fatTarget = Math.round((calorieTarget * 0.30) / 9)
        } else {
          calorieTarget = maintenance
          proteinTarget = Math.round(state.user.weight * 1.0)
          carbTarget = Math.round((calorieTarget * 0.40) / 4)
          fatTarget = Math.round((calorieTarget * 0.30) / 9)
        }
        return {
          user: { ...state.user, nutritionMode: mode, calorieTarget, proteinTarget, carbTarget, fatTarget },
        }
      }),

      // ── Meals ──
      addMealItem: (mealId, item) => {
        const newMeals = get().meals.map(m =>
          m.id === mealId
            ? { ...m, items: [...m.items, item], time: m.time || new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }
            : m
        )
        const macros = calcMacros(newMeals)
        set(state => ({ meals: newMeals, today: { ...state.today, ...macros } }))
      },

      editMealItem: (mealId, itemIndex, updatedItem) => {
        const newMeals = get().meals.map(m =>
          m.id === mealId
            ? { ...m, items: m.items.map((item, i) => i === itemIndex ? updatedItem : item) }
            : m
        )
        const macros = calcMacros(newMeals)
        set(state => ({ meals: newMeals, today: { ...state.today, ...macros } }))
      },

      removeMealItem: (mealId, itemIndex) => {
        const newMeals = get().meals.map(m =>
          m.id === mealId
            ? { ...m, items: m.items.filter((_, i) => i !== itemIndex) }
            : m
        )
        const macros = calcMacros(newMeals)
        set(state => ({ meals: newMeals, today: { ...state.today, ...macros } }))
      },

      addWater: () => set(state => {
        const next = Math.min(state.today.waterGlasses + 1, state.today.waterTarget)
        return {
          today: { ...state.today, waterGlasses: next },
          habits: {
            ...state.habits,
            water: { ...state.habits.water, today: next, status: next >= 8 ? 'green' : next >= 5 ? 'yellow' : 'red' },
          },
        }
      }),

      updateDailyMetrics: (partial) => set(state => ({
        today: { ...state.today, ...partial },
      })),

      // ── Workout ──
      setActiveProgram: (program) => set({ activeProgram: program }),

      getTodayProgram: () => {
        const state = get()
        if (state.activeProgram) {
          // Find which day of the program to suggest based on history
          const lastWorkout = state.workoutHistory[0]
          if (lastWorkout && lastWorkout.programName === state.activeProgram.name) {
            const lastDayIndex = state.activeProgram.days.findIndex(d => d.name === lastWorkout.dayName)
            const nextDayIndex = (lastDayIndex + 1) % state.activeProgram.days.length
            return {
              program: state.activeProgram,
              day: state.activeProgram.days[nextDayIndex],
              isNext: true
            }
          }
          return { program: state.activeProgram, day: state.activeProgram.days[0], isNext: false }
        }
        return null
      },

      startWorkout: (programName, day) => {
        const pr = get().personalRecords
        const exercises = day.exercises.map(ex => {
          const lastPR = pr[ex.exerciseId]
          return {
            exerciseId: ex.exerciseId,
            targetSets: typeof ex.sets === 'number' ? ex.sets : 3,
            targetReps: ex.reps,
            targetWeight: ex.weight,
            sets: Array.from({ length: typeof ex.sets === 'number' ? ex.sets : 3 }, () => ({
              weight: lastPR?.weight || ex.weight || 0,
              reps: typeof ex.reps === 'string' ? (parseInt(ex.reps) || 0) : (ex.reps || 0),
              completed: false,
            })),
          }
        })
        set({
          currentWorkout: { programName, dayName: day.name, startedAt: Date.now(), exercises, prsHit: 0 },
        })
      },

      logWorkoutSet: (exerciseIndex, setIndex, data) => {
        const workout = get().currentWorkout
        if (!workout) return

        const newExercises = workout.exercises.map((ex, ei) => {
          if (ei !== exerciseIndex) return ex
          return { ...ex, sets: ex.sets.map((s, si) => si === setIndex ? { ...s, ...data } : s) }
        })

        const updates = { currentWorkout: { ...workout, exercises: newExercises } }

        if (data.completed && data.weight > 0) {
          const exercise = newExercises[exerciseIndex]
          const currentPR = get().personalRecords[exercise.exerciseId]
          if (!currentPR || data.weight > currentPR.weight) {
            updates.currentWorkout = { ...updates.currentWorkout, prsHit: (workout.prsHit || 0) + 1 }
            updates.personalRecords = {
              ...get().personalRecords,
              [exercise.exerciseId]: { weight: data.weight, reps: data.reps || 0, date: Date.now() },
            }
            updates.lastPR = { exerciseId: exercise.exerciseId, weight: data.weight, previousBest: currentPR?.weight || 0 }
          }
        }

        set(updates)
      },

      completeWorkout: () => {
        const workout = get().currentWorkout
        if (!workout) return null

        const duration = Date.now() - workout.startedAt
        let totalVolume = 0
        let exercisesCompleted = 0

        workout.exercises.forEach(ex => {
          let hasCompleted = false
          ex.sets.forEach(s => {
            if (s.completed) {
              totalVolume += (s.weight || 0) * (parseInt(s.reps) || 0)
              hasCompleted = true
            }
          })
          if (hasCompleted) exercisesCompleted++
        })

        const entry = {
          id: `wh_${Date.now()}`,
          date: workout.startedAt,
          programName: workout.programName,
          dayName: workout.dayName,
          duration,
          exercises: workout.exercises,
          totalVolume,
          exercisesCompleted,
          prsHit: workout.prsHit || 0,
        }

        set(state => ({
          workoutHistory: [entry, ...state.workoutHistory],
          currentWorkout: null,
          today: {
            ...state.today,
            workoutCompleted: true,
            activeMinutes: state.today.activeMinutes + Math.round(duration / 60000),
          },
          user: { ...state.user, streak: state.user.streak + 1 },
        }))

        return entry
      },

      addWorkoutToHistory: (workout) => set(state => ({
        workoutHistory: [workout, ...state.workoutHistory],
      })),

      setCurrentWorkout: (workout) => set({ currentWorkout: workout }),

      saveCustomWorkout: (workout) => set(state => ({
        customWorkouts: [...state.customWorkouts, { ...workout, id: `cw_${Date.now()}`, createdAt: Date.now() }],
      })),

      // ── Social ──
      addPost: (postData) => set(state => ({
        socialPosts: [{
          id: `post_${Date.now()}`,
          user: state.user.name,
          avatar: state.user.avatar,
          createdAt: Date.now(),
          likes: 0,
          comments: 0,
          ...postData,
        }, ...state.socialPosts],
      })),

      toggleLike: (postId) => set(state => {
        const isLiked = state.postLikes[postId]
        return {
          postLikes: { ...state.postLikes, [postId]: !isLiked },
          socialPosts: state.socialPosts.map(p =>
            p.id === postId ? { ...p, likes: p.likes + (isLiked ? -1 : 1) } : p
          ),
        }
      }),

      toggleJoinChallenge: (name) => set(state => ({
        joinedChallenges: state.joinedChallenges.includes(name)
          ? state.joinedChallenges.filter(c => c !== name)
          : [...state.joinedChallenges, name],
      })),

      // ── Comments & Reactions ──
      addComment: (postId, text) => set(state => {
        const existing = state.postComments[postId] || []
        return {
          postComments: {
            ...state.postComments,
            [postId]: [...existing, {
              id: `cmt_${Date.now()}`,
              user: state.user.name,
              avatar: state.user.avatar,
              text,
              createdAt: Date.now(),
              likes: 0,
            }],
          },
          socialPosts: state.socialPosts.map(p =>
            p.id === postId ? { ...p, comments: (p.comments || 0) + 1 } : p
          ),
        }
      }),

      addReaction: (postId, emoji) => set(state => {
        const existing = state.postReactions[postId] || {}
        return {
          postReactions: {
            ...state.postReactions,
            [postId]: { ...existing, [emoji]: (existing[emoji] || 0) + 1 },
          },
        }
      }),

      // ── Favorites ──
      addFavorite: (food) => set(state => ({
        favorites: [...state.favorites, food],
      })),

      removeFavorite: (name) => set(state => ({
        favorites: state.favorites.filter(f => f.name !== name),
      })),

      // ── Chat / AI Coach ──
      addChatMessage: (message) => set(state => ({
        chatMessages: [...state.chatMessages, { id: Date.now() + Math.random(), ...message }],
      })),

      sendAIMessage: (text) => {
        const state = get()
        // Add user message
        set(s => ({
          chatMessages: [...s.chatMessages, { id: Date.now(), role: 'user', text }],
        }))
        // Generate AI response after delay
        setTimeout(() => {
          const response = generateAIResponse(text, state)
          set(s => ({
            chatMessages: [...s.chatMessages, { id: Date.now() + Math.random(), role: 'ai', text: response }],
          }))
        }, 1200)
      },

      // ── Messages ──
      sendMessage: (convId, text) => set(state => ({
        messages: state.messages.map(m =>
          m.id === convId ? { ...m, lastMessage: text, updatedAt: Date.now(), unread: 0 } : m
        ),
      })),

      // ── Computed (not persisted) ──
      getWellnessScore: () => calcWellnessScore(get().habits),

      getPreviousWeight: (exerciseId) => {
        const history = get().workoutHistory
        for (const w of history) {
          const ex = w.exercises.find(e => e.exerciseId === exerciseId)
          if (ex) {
            const lastSet = ex.sets.find(s => s.completed)
            if (lastSet) return { weight: lastSet.weight, reps: lastSet.reps }
          }
        }
        return null
      },

      getSuggestedWeight: (exerciseId) => {
        const prev = get().getPreviousWeight(exerciseId)
        if (!prev) return null
        const exercise = getExercise(exerciseId)
        
        // Dynamic increment based on exercise type
        // Compound lifts (Squat, Bench, etc.) usually progress in 5lb+ jumps
        // Isolation lifts (Curls, Lateral Raises) progress in smaller 2.5lb jumps
        const increment = exercise?.type === 'compound' ? 5 : 2.5
        
        return { weight: prev.weight + increment, reps: prev.reps }
      },

      getWeeklyVolume: () => {
        const now = Date.now()
        const weekAgo = now - 7 * 86400000
        return get().workoutHistory
          .filter(w => w.date >= weekAgo)
          .reduce((sum, w) => sum + (w.totalVolume || 0), 0)
      },

      getWeeklyWorkoutCount: () => {
        const now = Date.now()
        const weekAgo = now - 7 * 86400000
        return get().workoutHistory.filter(w => w.date >= weekAgo).length
      },

      getAchievements: () => {
        const state = get()
        const { user, workoutHistory, personalRecords, habits, today, socialPosts } = state
        const totalVolume = workoutHistory.reduce((sum, w) => sum + (w.totalVolume || 0), 0)
        const prCount = Object.keys(personalRecords).length
        const userPostCount = socialPosts.filter(p => p.user === user.name).length

        return [
          {
            id: 'iron_will', name: 'Iron Will', description: 'Maintain a 7-day workout streak',
            icon: 'Flame', category: 'strength',
            unlocked: user.streak >= 7,
            progress: Math.min(user.streak / 7, 1),
            requirement: '7-day streak', color: '#E07A5F',
          },
          {
            id: 'grinder', name: 'Grinder', description: 'Maintain a 14-day workout streak',
            icon: 'Zap', category: 'strength',
            unlocked: user.streak >= 14,
            progress: Math.min(user.streak / 14, 1),
            requirement: '14-day streak', color: '#E07A5F',
          },
          {
            id: 'unstoppable', name: 'Unstoppable', description: 'Maintain a 30-day workout streak',
            icon: 'Crown', category: 'strength',
            unlocked: user.streak >= 30,
            progress: Math.min(user.streak / 30, 1),
            requirement: '30-day streak', color: '#E07A5F',
          },
          {
            id: 'century', name: 'Century', description: 'Complete 10 total workouts',
            icon: 'Dumbbell', category: 'consistency',
            unlocked: workoutHistory.length >= 10,
            progress: Math.min(workoutHistory.length / 10, 1),
            requirement: '10 workouts', color: '#E8B86D',
          },
          {
            id: 'dedicated', name: 'Dedicated', description: 'Complete 25 total workouts',
            icon: 'Trophy', category: 'consistency',
            unlocked: workoutHistory.length >= 25,
            progress: Math.min(workoutHistory.length / 25, 1),
            requirement: '25 workouts', color: '#E8B86D',
          },
          {
            id: 'pr_machine', name: 'PR Machine', description: 'Hit 5 personal records',
            icon: 'TrendingUp', category: 'strength',
            unlocked: prCount >= 5,
            progress: Math.min(prCount / 5, 1),
            requirement: '5 PRs', color: '#E07A5F',
          },
          {
            id: 'record_breaker', name: 'Record Breaker', description: 'Hit 10 personal records',
            icon: 'Award', category: 'strength',
            unlocked: prCount >= 10,
            progress: Math.min(prCount / 10, 1),
            requirement: '10 PRs', color: '#E07A5F',
          },
          {
            id: 'volume_king', name: 'Volume King', description: 'Lift 100,000 lbs total',
            icon: 'Weight', category: 'strength',
            unlocked: totalVolume >= 100000,
            progress: Math.min(totalVolume / 100000, 1),
            requirement: '100k lbs total volume', color: '#E07A5F',
          },
          {
            id: 'hydration_hero', name: 'Hydration Hero', description: 'Drink 8+ glasses of water in a day',
            icon: 'Droplets', category: 'wellness',
            unlocked: habits.water.today >= 8,
            progress: Math.min(habits.water.today / 8, 1),
            requirement: '8 glasses water', color: '#7EB8C9',
          },
          {
            id: 'clean_streak', name: 'Clean Streak', description: '7+ days without alcohol',
            icon: 'Shield', category: 'wellness',
            unlocked: habits.alcohol.daysClean >= 7,
            progress: Math.min(habits.alcohol.daysClean / 7, 1),
            requirement: '7 days alcohol-free', color: '#7EB8C9',
          },
          {
            id: 'zen_master', name: 'Zen Master', description: 'Complete meditation today',
            icon: 'Brain', category: 'wellness',
            unlocked: !!habits.meditation.today,
            progress: habits.meditation.today ? 1 : 0,
            requirement: 'Meditate today', color: '#E8B86D',
          },
          {
            id: 'macro_master', name: 'Macro Master', description: 'Hit 80%+ of protein target',
            icon: 'Target', category: 'nutrition',
            unlocked: today.proteinConsumed >= user.proteinTarget * 0.8,
            progress: Math.min(today.proteinConsumed / (user.proteinTarget * 0.8), 1),
            requirement: '80% protein target', color: '#81B29A',
          },
          {
            id: 'social_butterfly', name: 'Social Butterfly', description: 'Create 3+ posts',
            icon: 'Users', category: 'social',
            unlocked: userPostCount >= 3,
            progress: Math.min(userPostCount / 3, 1),
            requirement: '3 posts', color: '#C9A0DC',
          },
          {
            id: 'early_bird', name: 'Early Bird', description: 'Get 8+ hours of sleep',
            icon: 'Moon', category: 'wellness',
            unlocked: habits.sleep.today >= 8,
            progress: Math.min(habits.sleep.today / 8, 1),
            requirement: '8 hours sleep', color: '#7EB8C9',
          },
          {
            id: 'half_million_club', name: 'Half Million Club', description: 'Lift 500,000 lbs total',
            icon: 'Mountain', category: 'strength',
            unlocked: totalVolume >= 500000,
            progress: Math.min(totalVolume / 500000, 1),
            requirement: '500k lbs total volume', color: '#E07A5F',
          },
        ]
      },
    }),
    {
      name: 'vitalforge-storage',
      partialize: (state) => ({
        onboardingComplete: state.onboardingComplete,
        user: state.user,
        today: state.today,
        meals: state.meals,
        habits: state.habits,
        habitHistory: state.habitHistory,
        customHabitConfigs: state.customHabitConfigs,
        currentWorkout: state.currentWorkout,
        activeProgram: state.activeProgram,
        customWorkouts: state.customWorkouts,
        workoutHistory: state.workoutHistory,
        personalRecords: state.personalRecords,
        socialPosts: state.socialPosts,
        postLikes: state.postLikes,
        postComments: state.postComments,
        postReactions: state.postReactions,
        joinedChallenges: state.joinedChallenges,
        chatMessages: state.chatMessages,
        messages: state.messages,
        favorites: state.favorites,
      }),
    }
  )
)

// Hydration tracking
if (useStore.persist.hasHydrated()) {
  useStore.setState({ _hasHydrated: true })
}
useStore.persist.onFinishHydration(() => {
  useStore.setState({ _hasHydrated: true })
})
