# CLAUDE.md — VitalForge AI Fitness Platform

## Project Overview
VitalForge is an AI-powered fitness app that combines the best features of MyFitnessPal, Gymverse, Hevy, Strong, Strava, and WHOOP — while adding unique differentiators that no competitor offers.

## Tech Stack
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (dark theme, mobile-first)
- **State**: Zustand
- **Routing**: React Router DOM (implemented with browser back/forward support)
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Plus Jakarta Sans (display), DM Sans (body), JetBrains Mono (data)

## Architecture
```
src/
├── App.jsx              # Main shell with React Router + AnimatePresence page transitions
├── main.jsx             # Entry point with BrowserRouter
├── components/
│   ├── BottomNav.jsx    # Tab bar with Framer Motion + useNavigate
│   ├── ProgressRing.jsx # SVG progress ring with aria-progressbar
│   ├── ErrorBoundary.jsx # React class component error boundary
│   ├── Toast.jsx        # Store-based toast notifications (aria-live)
│   └── Skeleton.jsx     # Loading placeholder component
├── screens/
│   ├── TodayScreen.jsx  # Dashboard with animated numbers, dynamic AI insight
│   ├── WorkoutScreen.jsx # Full workout player (rest timer, PR detection, Recharts progress)
│   ├── NutritionScreen.jsx # Food logging (34-item DB), Recharts bar chart, suggestions
│   ├── HabitsScreen.jsx # Tappable habits, AI chat, correlation sparklines
│   └── SocialScreen.jsx # Post creation, persisted likes, challenges, leaderboard
├── data/
│   └── exercises.js     # Exercise database + workout programs
├── hooks/
│   └── useStore.js      # Zustand with persist middleware (localStorage)
└── index.css            # Global styles + Tailwind + a11y + animations
```

## Design System
- **Background**: #08080E (deep black)
- **Card**: #111119 (elevated surface)
- **Accent**: #00E5A0 (green glow)
- **All colors** defined in tailwind.config.js under `theme.extend.colors.vf`
- **Glass cards**: Use `.crystal-card` class (backdrop-blur + border)
- **Tap feedback**: Use `.tap-bounce` class on interactive elements
- **Animations**: `.animate-fade-in`, `.animate-slide-up`

## Competitive Feature Map
Features borrowed/enhanced from top apps:

### From MyFitnessPal (Nutrition)
- [x] Calorie ring with remaining display
- [x] Meal diary with per-meal logging
- [x] Macro bars (protein/carbs/fat)
- [x] Food search (19M+ database planned)
- [ ] AI Meal Scan (photo → nutrition data)
- [ ] Voice Log (say what you ate)
- [ ] Barcode Scanner
- [ ] Instacart integration for meal plan ingredients
- [ ] Streaks view for logging consistency
- [ ] Blue Check recipes (dietitian-verified)

### From Gymverse (Workout Programming)
- [x] Personalized plans by days/week (3-7 day splits)
- [x] Exercise library with muscle tags
- [x] Form tips per exercise
- [ ] HD video demos for every exercise
- [ ] Smart weight progression (auto-increase based on performance)
- [ ] Deload week detection and periodization
- [ ] Equipment-based workout adaptation
- [ ] Apple Watch companion app

### From Hevy/Strong (Workout Tracking)
- [x] Set-by-set logging with previous weight reference
- [x] Compound/isolation labels
- [x] PR detection with celebration animation (particle effects + overlay)
- [ ] Drag-and-drop exercise reordering
- [x] Rest timer with auto-start (90s compound / 60s isolation)
- [ ] Superset/dropset support
- [x] 1RM estimation (Epley formula in Progress view)
- [ ] CSV export for data analysis
- [x] Progress charts (volume BarChart, 1RM LineChart via Recharts)

### From Strava (Social)
- [x] Activity feed with likes/comments
- [x] Workout sharing
- [x] Challenges with participation
- [x] Leaderboard rankings
- [ ] Clubs / interest-based groups
- [ ] Route mapping for outdoor activities
- [ ] Segment-based competition

### VitalForge Unique (NO competitor has these)
- [x] Habit tracking (alcohol, smoking, sleep, sedentary, meditation, water)
- [x] Cross-domain correlation insights (sleep → squat performance)
- [x] Wellness Score from combined habit data
- [x] AI Coach with full context awareness
- [ ] Content creator analytics for fitness influencers
- [ ] GLP-1 medication tracking integration
- [ ] Wearable data pipeline (Apple Watch, WHOOP, Fitbit → unified dashboard)
- [ ] AI-powered form checking via phone camera (MediaPipe)

## Commands
```bash
npm run dev      # Start dev server (accessible on local network)
npm run phone    # Start on 0.0.0.0:5173 for phone preview
npm run build    # Production build
npm run preview  # Preview production build
```

## Preview on Phone
Run `npm run dev` — Vite will show a network URL like `http://192.168.x.x:5173`.
Open that URL on your phone browser. The app is mobile-first and designed for 390px width (iPhone 14).

## Key Patterns
- All screens scroll independently inside `<main>` with bottom padding for nav
- Use `crystal-card` for card containers
- Use `tap-bounce` on buttons for haptic-style feedback
- Keep fonts: display headings use `font-display font-bold/black`, body uses default (DM Sans)
- Progress data uses `font-mono` for alignment
- All interactive elements need the green accent (#00E5A0) on active state
- State persists to localStorage via Zustand `persist` middleware
- React Router syncs bidirectionally with Zustand `activeTab` via `RouterSync`
- Page transitions use Framer Motion `AnimatePresence` with fade+slide variants
- All buttons have `focus-visible` ring styles (global CSS rule)
- Toast notifications use `aria-live="polite"` for screen reader support
- ProgressRing components have `role="progressbar"` with aria-value attributes

## Production Roadmap
1. **Exercise Images**: Integrate free-exercise-db (800+ exercises with photos from GitHub)
2. **Backend**: Supabase for auth, database, and realtime subscriptions
3. **AI Features**: Claude API for coaching, nutrition analysis, and habit correlations
4. **Camera**: MediaPipe Pose for form checking, TensorFlow.js for meal scanning
5. **Payments**: RevenueCat for subscription management
6. **Deployment**: Vercel (web) + Capacitor (iOS/Android native wrapper)

## When Making Changes
- Keep the dark theme consistent — never use light backgrounds
- Mobile-first: design for 390px width, scale up
- Every screen needs `<div className="h-24" />` at bottom for nav clearance
- Test on phone via network URL after every major change
- Animations should be subtle and fast (200-400ms)


## Recent Major Build Pass
- Overhauled Design System to Crystal Dark (Outfit font, layered surface colors).
- Program Library with Gymverse-style program cards.
- Active Workout Player with completed sets, dynamic rest timer, PR tracking.
- Today Screen refactored to Bento Grid.
- Nutrition Screen features Recharts pie charts, flat progress bars.
- Habits Screen includes 7-day heatmaps and AI Chat.
- Social Screen added with messages UI.
- Upgraded BottomNav with sliding tab indicator and Lucide React icons.
- Upgraded Zustand data layer to persist state completely.