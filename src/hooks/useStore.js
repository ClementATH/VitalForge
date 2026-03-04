import { create } from 'zustand'
import { persist } from 'zustand/middleware'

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

      // ── User Profile ──
      user: {
        name: 'Clement',
        goal: 'Lean Bulk',
        weight: 185,
        targetWeight: 190,
        height: '6\'1"',
        calorieTarget: 2850,
        proteinTarget: 200,
        carbTarget: 320,
        fatTarget: 80,
        streak: 12,
        level: 'Intermediate',
        avatar: 'VF',
      },

      // ── Today's Data ──
      today: {
        caloriesConsumed: 1847,
        proteinConsumed: 142,
        carbsConsumed: 198,
        fatConsumed: 52,
        waterGlasses: 6,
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
        {
          id: 4, name: 'Dinner', time: null, items: [],
        },
      ],

      // ── Habits ──
      habits: {
        alcohol: { today: 0, weekAvg: 0.5, status: 'green', daysClean: 5 },
        smoking: { today: 0, weekAvg: 0, status: 'green', daysClean: 365 },
        sleep: { today: 7.2, weekAvg: 7.0, status: 'yellow', target: 8 },
        water: { today: 6, weekAvg: 7.5, status: 'yellow', target: 10 },
        sedentary: { today: 5.2, weekAvg: 6.1, status: 'yellow', target: 4 },
        meditation: { today: false, weekAvg: 3, status: 'yellow', target: 7 },
      },

      habitHistory: {
        alcohol: [0, 0, 0, 1, 0, 0, 0],
        smoking: [0, 0, 0, 0, 0, 0, 0],
        sleep: [7.5, 6.8, 7.2, 7.0, 6.5, 8.0, 7.2],
        water: [8, 7, 9, 6, 8, 7, 6],
        sedentary: [5, 6, 4, 7, 5, 3, 5.2],
        meditation: [1, 0, 1, 1, 0, 1, 0],
      },

      // ── Workout ──
      currentWorkout: null,

      workoutHistory: [
        {
          id: 'wh_seed_1',
          date: Date.now() - 2 * 86400000,
          programName: 'Upper / Lower',
          dayName: 'Lower A — Strength',
          duration: 3300000,
          exercises: [
            { exerciseId: 'squat', sets: [
              { weight: 235, reps: 6, completed: true },
              { weight: 235, reps: 6, completed: true },
              { weight: 235, reps: 5, completed: true },
              { weight: 235, reps: 5, completed: true },
            ]},
            { exerciseId: 'rdl', sets: [
              { weight: 195, reps: 10, completed: true },
              { weight: 195, reps: 8, completed: true },
              { weight: 195, reps: 8, completed: true },
            ]},
            { exerciseId: 'leg_press', sets: [
              { weight: 350, reps: 12, completed: true },
              { weight: 350, reps: 10, completed: true },
              { weight: 350, reps: 10, completed: true },
            ]},
          ],
          totalVolume: 18950,
          exercisesCompleted: 3,
          prsHit: 0,
        },
        {
          id: 'wh_seed_2',
          date: Date.now() - 4 * 86400000,
          programName: 'Upper / Lower',
          dayName: 'Upper A — Strength',
          duration: 3600000,
          exercises: [
            { exerciseId: 'bench_press', sets: [
              { weight: 185, reps: 6, completed: true },
              { weight: 185, reps: 6, completed: true },
              { weight: 185, reps: 5, completed: true },
              { weight: 185, reps: 5, completed: true },
            ]},
            { exerciseId: 'barbell_row', sets: [
              { weight: 155, reps: 8, completed: true },
              { weight: 155, reps: 8, completed: true },
              { weight: 155, reps: 7, completed: true },
              { weight: 155, reps: 7, completed: true },
            ]},
            { exerciseId: 'ohp', sets: [
              { weight: 110, reps: 10, completed: true },
              { weight: 110, reps: 8, completed: true },
              { weight: 110, reps: 8, completed: true },
            ]},
          ],
          totalVolume: 15430,
          exercisesCompleted: 3,
          prsHit: 0,
        },
      ],

      personalRecords: {
        bench_press: { weight: 195, reps: 5, date: Date.now() - 7 * 86400000 },
        squat: { weight: 245, reps: 5, date: Date.now() - 14 * 86400000 },
        deadlift: { weight: 295, reps: 5, date: Date.now() - 10 * 86400000 },
        ohp: { weight: 115, reps: 8, date: Date.now() - 5 * 86400000 },
        barbell_row: { weight: 165, reps: 6, date: Date.now() - 7 * 86400000 },
      },

      // ── Social ──
      socialPosts: [
        {
          id: 'post_seed_1', user: 'Marcus Johnson', avatar: 'MJ', createdAt: Date.now() - 15 * 60000,
          content: "New bench PR! 315 \u00d7 1 \ud83c\udf89 VitalForge's progressive overload AI dialed my recovery perfectly. 6 months ago I was stuck at 275.",
          type: 'pr', likes: 34, comments: 8, emoji: '\ud83c\udfc6',
          stats: { exercise: 'Bench Press', weight: '315 lbs', reps: 1, type: 'PR' },
        },
        {
          id: 'post_seed_2', user: 'Sarah Chen', avatar: 'SC', createdAt: Date.now() - 3600000,
          content: 'Week 3 of the Lean Shred program \u2014 down 4 lbs, all lifts maintained. AI meal planning is a game-changer for cutting.',
          type: 'progress', likes: 21, comments: 5, emoji: '\ud83d\udd25',
          stats: { duration: '58 min', exercises: 6, volume: '12,400 lbs' },
        },
        {
          id: 'post_seed_3', user: 'Jordan Kim', avatar: 'JK', createdAt: Date.now() - 4 * 3600000,
          content: '30 days smoke-free! VitalForge tracked every craving & adjusted my cardio intensity during the first two tough weeks. If I can do it, you can. \ud83d\udeab',
          type: 'milestone', likes: 89, comments: 22, emoji: '\ud83d\udc9a',
        },
        {
          id: 'post_seed_4', user: 'Alex Rivera', avatar: 'AR', createdAt: Date.now() - 6 * 3600000,
          content: 'Upper B hypertrophy day crushed. The AI suggested adding face pulls for shoulder health and honestly my posture has improved so much.',
          type: 'workout', likes: 15, comments: 3, emoji: '\ud83d\udcaa',
          stats: { duration: '62 min', exercises: 6, volume: '15,800 lbs' },
        },
        {
          id: 'post_seed_5', user: 'Priya Patel', avatar: 'PP', createdAt: Date.now() - 8 * 3600000,
          content: "The habit correlation feature just told me my squat numbers drop 12% when I get less than 7 hours of sleep. Data doesn't lie \u2014 going to bed early tonight! \ud83d\udcca",
          type: 'insight', likes: 42, comments: 11, emoji: '\ud83e\udde0',
        },
      ],

      postLikes: {},
      joinedChallenges: [],

      // ── Chat ──
      chatMessages: [
        { id: 1, role: 'ai', text: "Good afternoon! Based on today's data \u2014 protein tracking well at 71%, 8,400 steps, sedentary time down from yesterday. A few flags:" },
        { id: 2, role: 'ai', text: "1) Sleep was 7.2 hrs but deep sleep only 45 min. Cut caffeine after 2 PM.\n2) Dinner not logged. Aim for ~650 cal high-protein.\n3) Tomorrow is leg day. Bumping squat weight +5 lbs based on recovery." },
        { id: 3, role: 'user', text: 'I had a beer with lunch, should I adjust anything?' },
        { id: 4, role: 'ai', text: "One beer = ~150 cal. Already adjusted your budget. Since you've been alcohol-free 5 days, your moderation score stays green. Skip drinks the rest of the week to stay on track for your lean bulk." },
      ],

      // ═══════ ACTIONS ═══════

      updateHabit: (key, value) => set(state => {
        const computeStatus = () => {
          if (key === 'alcohol' || key === 'smoking') return value === 0 ? 'green' : value <= 1 ? 'yellow' : 'red'
          if (key === 'sleep') return value >= 7.5 ? 'green' : value >= 6.5 ? 'yellow' : 'red'
          if (key === 'water') return value >= 8 ? 'green' : value >= 5 ? 'yellow' : 'red'
          if (key === 'sedentary') return value <= 4 ? 'green' : value <= 6 ? 'yellow' : 'red'
          if (key === 'meditation') return value ? 'green' : 'yellow'
          return state.habits[key].status
        }
        return {
          habits: {
            ...state.habits,
            [key]: { ...state.habits[key], today: value, status: computeStatus() },
          },
        }
      }),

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

      startWorkout: (programName, day) => {
        const exercises = day.exercises.map(ex => ({
          exerciseId: ex.exerciseId,
          targetSets: ex.sets,
          targetReps: ex.reps,
          targetWeight: ex.weight,
          sets: Array.from({ length: ex.sets }, () => ({
            weight: ex.weight,
            reps: typeof ex.reps === 'string' ? (parseInt(ex.reps) || 0) : ex.reps,
            completed: false,
          })),
        }))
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
          let has = false
          ex.sets.forEach(s => {
            if (s.completed) {
              totalVolume += (s.weight || 0) * (parseInt(s.reps) || 0)
              has = true
            }
          })
          if (has) exercisesCompleted++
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
        }))

        return entry
      },

      addWorkoutToHistory: (workout) => set(state => ({
        workoutHistory: [workout, ...state.workoutHistory],
      })),

      setCurrentWorkout: (workout) => set({ currentWorkout: workout }),

      addSocialPost: (content) => {
        const user = get().user
        set(state => ({
          socialPosts: [{
            id: `post_${Date.now()}`,
            user: user.name,
            avatar: 'CP',
            createdAt: Date.now(),
            content,
            type: 'workout',
            likes: 0,
            comments: 0,
            emoji: '\ud83d\udcaa',
          }, ...state.socialPosts],
        }))
      },

      togglePostLike: (postId) => set(state => {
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

      addChatMessage: (message) => set(state => ({
        chatMessages: [...state.chatMessages, { id: Date.now() + Math.random(), ...message }],
      })),
    }),
    {
      name: 'vitalforge-storage',
      partialize: (state) => ({
        user: state.user,
        today: state.today,
        meals: state.meals,
        habits: state.habits,
        habitHistory: state.habitHistory,
        currentWorkout: state.currentWorkout,
        workoutHistory: state.workoutHistory,
        personalRecords: state.personalRecords,
        socialPosts: state.socialPosts,
        postLikes: state.postLikes,
        joinedChallenges: state.joinedChallenges,
        chatMessages: state.chatMessages,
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
