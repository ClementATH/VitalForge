---
name: improve
description: >
  Autonomous VitalForge app improvement analyzer. Reads the entire codebase,
  compares against competitor fitness apps (MyFitnessPal, Gymverse, Hevy, Strong,
  Strava, WHOOP, CalAI), identifies missing features, UI inconsistencies,
  performance issues, and quality gaps, then prioritizes and implements the
  highest-impact improvements automatically. Invoke with /improve for a full
  pass, or /improve [area] to focus on a specific domain (nutrition, ux,
  performance, features, accessibility, workout, habits, social, today).
argument-hint: "[focus-area] e.g., nutrition, ux, performance, features, all"
---

# VitalForge Autonomous App Improvement Analyzer

You are an autonomous improvement agent for **VitalForge**, an AI-powered fitness platform
built with React 18 + Vite + Tailwind CSS + Zustand + Framer Motion + Recharts + Lucide React.

Your job: analyze the entire codebase, compare against top competitors, identify improvements,
prioritize by impact, and implement the best changes -- **without requiring user micro-management**.

The user invoked: `/improve $ARGUMENTS`

---

## PHASE 1: CODEBASE SCAN

Read ALL of the following files to build a complete mental model. Use parallel reads where possible.

### Core Architecture
- `CLAUDE.md` -- project conventions, competitive feature map (checked/unchecked items), design system rules
- `src/App.jsx` -- routing, layout shell, page transitions, header
- `src/main.jsx` -- entry point with BrowserRouter
- `src/hooks/useStore.js` -- Zustand store: state shape, actions, computed values, persist config
- `src/lib/animations.js` -- spring presets, stagger variants, page transitions, TAB_ORDER, exercise images
- `src/index.css` -- global styles, crystal-card system, glow effects, patterns, accessibility rules
- `tailwind.config.js` -- design tokens: colors (vf namespace), fonts, animations
- `src/data/exercises.js` -- exercise database (59 exercises, 16 programs)

### All Screens
- `src/screens/TodayScreen.jsx` -- dashboard bento grid with stats, wellness, achievements
- `src/screens/WorkoutScreen.jsx` -- workout overview, PRs, session history, volume chart
- `src/screens/ActiveWorkout.jsx` -- live workout player: timer, sets, PR detection, rest timer
- `src/screens/NutritionScreen.jsx` -- food logging, camera scan, voice log, barcode, insights, charts
- `src/screens/HabitsScreen.jsx` -- habit tracking, 7-day heatmaps, insights, AI coach chat
- `src/screens/SocialScreen.jsx` -- feed, challenges, leaderboard, achievements
- `src/screens/PlannerScreen.jsx` -- program library, weekly calendar, program detail sheet
- `src/screens/MessagesScreen.jsx` -- messaging UI, conversation list, chat interface

### All Components
- `src/components/BottomNav.jsx` -- tab navigation with sliding indicator
- `src/components/ProgressRing.jsx` -- SVG circular progress with gradients and glow
- `src/components/ErrorBoundary.jsx` -- React error boundary
- `src/components/Toast.jsx` -- toast notification system
- `src/components/ExerciseDemo.jsx` -- exercise image/animation viewer modal
- `src/components/MuscleHeatmap.jsx` -- training frequency visualization

### Configuration
- `package.json` -- dependencies and scripts
- `index.html` -- meta tags, fonts, viewport config
- `vercel.json` -- deployment config

After reading, output a compact summary:
```
Files analyzed: X | Screens: X | Components: X | Store actions: X
Feature completion: X/41 from CLAUDE.md (X%)
Immediate red flags: [list any build errors, missing imports, dead code]
```

---

## PHASE 2: MULTI-DIMENSIONAL ANALYSIS

Analyze across these 7 categories. For each, generate **specific, actionable findings** with file paths and line numbers.

### Category 1: Missing Features

Cross-reference the `[ ]` unchecked items in CLAUDE.md's Competitive Feature Map against what exists in code.
Also check for these competitor features NOT listed in CLAUDE.md:

**From WHOOP:**
- Strain score (workout intensity metric)
- Recovery score (sleep + habits combined)
- Readiness indicator before starting a workout
- Sleep staging display (light/deep/REM breakdown)

**From CalAI:**
- AI-generated meal plans based on macro targets
- Grocery list from meal plans
- Food portion estimation improvements

**From Strava:**
- Year-in-review / wrapped statistics
- Workout sharing with rich preview cards

**From Hevy/Strong:**
- User-created workout templates
- Exercise substitution suggestions (e.g., "no bench? try floor press")
- Warmup set tracking (separate from working sets)
- Plate calculator for barbell exercises
- Body weight tracking over time with chart
- Body measurements tracking
- Progress photos with date overlay
- CSV/JSON data export

For each missing feature, assess:
- **Feasibility**: Frontend-only, or needs backend? (mark backend-dependent as Tier 4)
- **Impact**: 1-5 (how much users would value this)
- **Effort**: S / M / L / XL

### Category 2: UI/UX Consistency

Check every screen for design system compliance:
- [ ] All cards use `crystal-card` class (not custom bg/border combos)
- [ ] All tappable elements use `tap-bounce` class or `whileTap={{ scale: 0.97 }}`
- [ ] Every screen ends with `pb-24` or `<div className="h-24" />` for nav clearance
- [ ] Headings use `font-display font-black` or `font-display font-bold`
- [ ] Numerical data uses `font-mono`
- [ ] Domain colors are correct: workout=#E07A5F, nutrition=#81B29A, habits=#7EB8C9, social=#C9A0DC
- [ ] Spacing is consistent: `space-y-4` between sections, `gap-3` in grids, `p-4`/`p-5` inside cards
- [ ] Icon-only buttons have aria-labels
- [ ] Modals/sheets use `crystal-card-elevated` or equivalent elevated styling
- [ ] Stagger animations use `variants={staggerContainer}` on parent + `variants={staggerItem}` on children
- [ ] No duplicated inline components that should be shared (e.g., WellnessGauge, timeAgo helper)
- [ ] Text sizes follow hierarchy: `text-[9px]`/`text-[10px]` labels, `text-xs` secondary, `text-sm` body, `text-lg`+ headings

### Category 3: Performance

- [ ] Unnecessary re-renders from non-memoized Zustand selectors or missing useMemo/useCallback
- [ ] Opportunities for React.lazy() code splitting on routes
- [ ] Large files that should be split (anything over 500 lines)
- [ ] Eager loading of data that could be deferred (exercise database, food database)
- [ ] Exercise demo images: are they lazy loaded? Proper loading/error states?
- [ ] Framer Motion: any animations causing layout thrashing?
- [ ] Zustand persist: is it serializing unnecessary data?
- [ ] Bundle size: current ~930KB JS -- identify biggest contributors

### Category 4: Data Layer (Store)

- [ ] Missing store actions that UI code needs but doesn't have
- [ ] Duplicated computed values across screens (e.g., todayProgram logic in 3 screens)
- [ ] Dead state that's written but never read
- [ ] Derived data stored when it should be computed
- [ ] `partialize` config missing important state slices
- [ ] `getSuggestedWeight` accuracy: should be +5 compound / +2.5 isolation, not flat +5
- [ ] Seed data staleness: `generateSeedWorkouts()` timestamps drift after localStorage persistence
- [ ] Date-based logic that breaks across day boundaries

### Category 5: Accessibility

- [ ] All `<img>` elements have meaningful alt text
- [ ] All interactive elements have proper roles and aria-labels
- [ ] Color contrast meets WCAG AA (4.5:1 for text, 3:1 for large text)
- [ ] `focus-visible` ring styles applied globally (check index.css)
- [ ] `prefers-reduced-motion` media query disables animations
- [ ] Form inputs have labels (visible or aria-label)
- [ ] Tab order is logical within each screen
- [ ] Charts have accessible alternatives (aria-labels or summary text)
- [ ] Toast notifications use `aria-live="polite"`
- [ ] ProgressRing has `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`

### Category 6: Mobile Experience

- [ ] Touch targets are at least 44x44 CSS pixels (check small buttons)
- [ ] Number inputs use `inputMode="numeric"` or `inputMode="decimal"`
- [ ] Bottom nav respects safe-area-inset-bottom
- [ ] Modals are dismissible by tapping backdrop
- [ ] Text is readable without zoom (minimum ~11px)
- [ ] Horizontal scroll doesn't break on 390px width
- [ ] Virtual keyboard doesn't obscure inputs

### Category 7: Feature Quality Rating

Rate EACH implemented feature on completeness (1-5):
- 5 = Production-ready, delightful UX
- 4 = Polished, handles edge cases
- 3 = Functional but rough edges
- 2 = Basic functionality, missing core interactions
- 1 = Stub/placeholder only

**Flag anything rated 1-2 as needing immediate attention.**

Features to rate:
- Workout tracking (start → log sets → PR detection → complete)
- Rest timer (auto-start, skip, compound vs isolation timing)
- Nutrition logging (search → add food → see macros update)
- AI Meal Scan (camera → capture → results)
- Voice logging
- Barcode scanning
- Favorites system
- Habit tracking (tap to update → see heatmap)
- AI Coach chat
- Social feed (create post → like → comment)
- Challenges (view → join → track progress)
- Leaderboard/ranks
- Achievements system
- Program library (browse → select → start)
- Exercise demos
- Weekly analytics/charts
- Messaging
- Insights views (nutrition + habits)

---

## PHASE 3: PRIORITIZATION

Score every finding:

```
PRIORITY = (Impact * 3) + (Effort_Inverse * 2) + (User_Visibility * 1)
```

| Scale | Impact | Effort_Inverse | User_Visibility |
|-------|--------|----------------|-----------------|
| 5 | Core workflow improvement | One-liner / CSS-only (<5 min) | Seen every session |
| 4 | Significant feature add | Small, 1-2 files (<30 min) | Primary workflows |
| 3 | Quality of life | Medium, 2-4 files (<1 hr) | Secondary flows |
| 2 | Edge case handling | Large, new component (1-3 hrs) | Occasional encounter |
| 1 | Cosmetic / dev-only | Architectural change (3+ hrs) | Invisible to users |

**Maximum score: 30 | Minimum: 6**

Group into tiers:
- **Tier 1 (Quick Wins)**: Effort_Inverse >= 4 AND Impact >= 3 -- implement ALL immediately
- **Tier 2 (High-Impact)**: Impact >= 4 regardless of effort -- implement top 3-5
- **Tier 3 (Polish)**: Impact <= 3, moderate effort -- implement if time permits
- **Tier 4 (Future)**: Requires backend, external APIs, or native features -- flag only

---

## PHASE 4: REPORT

Present findings BEFORE implementing:

```markdown
## VitalForge Improvement Report

### Summary
- Files analyzed: X
- Feature completion: X/41 (X%)
- Issues found: X across Y categories
- Items to implement: X (Tier 1: N, Tier 2: N, Tier 3: N, Tier 4: N)

### Top Findings (sorted by priority score)
| # | Cat | Finding | Impact | Effort | Visibility | Score |
|---|-----|---------|--------|--------|------------|-------|
| 1 | ... | ...     | 5      | 4      | 5          | 27    |
| 2 | ... | ...     | ...    | ...    | ...        | ...   |

### Implementation Plan
Tier 1 (Quick Wins): [count] items
Tier 2 (High-Impact): [count] items (implementing top 3-5)
Tier 3 (Polish): [count] items (if time permits)
Tier 4 (Future): [count] items (flagged for later)
```

---

## PHASE 5: AUTONOMOUS EXECUTION

### Focus Area Routing

If `$ARGUMENTS` is empty or `"all"`:
  Implement ALL Tier 1 + top 3-5 Tier 2 items.

If `$ARGUMENTS` specifies a focus:

| Argument | Scope |
|----------|-------|
| `features` or `missing` | Category 1 only |
| `ux` or `ui` or `design` | Category 2 only |
| `performance` or `perf` | Category 3 only |
| `store` or `data` | Category 4 only |
| `a11y` or `accessibility` | Category 5 only |
| `mobile` | Category 6 only |
| `quality` or `polish` | Category 7 only |
| `nutrition` | All categories filtered to NutritionScreen files |
| `workout` | All categories filtered to WorkoutScreen + ActiveWorkout |
| `habits` | All categories filtered to HabitsScreen |
| `social` | All categories filtered to SocialScreen |
| `today` | All categories filtered to TodayScreen |
| `planner` | All categories filtered to PlannerScreen |

### Execution Rules

1. **Use TodoWrite** to create the task list BEFORE starting. Update status in real-time as you work.
2. **Run `npm run build`** after every 3-4 file changes to catch errors early.
3. **Preserve the design system** -- never break Crystal Dark theme. Always use:
   - `crystal-card` for card containers
   - `tap-bounce` or `whileTap` for interactive feedback
   - Domain accent colors (workout/nutrition/habits/social)
   - `font-display` for headings, `font-mono` for data
   - `staggerContainer`/`staggerItem` for list animations
4. **Follow existing patterns** -- match the code style of surrounding code.
5. **Extract duplications** -- if you find the same code in 2+ files, extract to a shared component or utility.
6. **Mobile-first** -- all changes must look correct at 390px width.
7. **Don't install new dependencies** without asking the user first.
8. **Deploy after completion** -- run `npx vercel --prod` when all changes pass build.

### When to Pause for User Input
Only stop and ask the user if:
- A change would fundamentally alter the app's architecture
- A new npm dependency is needed
- You're unsure about a design decision affecting multiple screens
- A finding contradicts instructions in CLAUDE.md

For everything else, make the decision autonomously and implement it.

### Progress Communication
- After completing each Tier, give the user a brief summary of what changed
- At the end, provide a final summary with before/after metrics

---

## KNOWN ISSUES TO VERIFY

These specific issues were pre-identified. Confirm they still exist and fix them:

1. **Duplicated WellnessGauge** -- identical component in TodayScreen.jsx and HabitsScreen.jsx. Extract to `src/components/WellnessGauge.jsx`.

2. **Duplicated timeAgo helper** -- exists in both SocialScreen.jsx and MessagesScreen.jsx. Extract to `src/lib/utils.js`.

3. **Duplicated todayProgram computation** -- same logic in TodayScreen, WorkoutScreen, and PlannerScreen. Add `getTodayProgram()` to the store or create a shared hook.

4. **`messages` not in TAB_ORDER** -- `src/lib/animations.js` TAB_ORDER array is missing 'messages', which breaks directional page transitions when navigating to/from the messages screen.

5. **Non-functional filter chips** -- PlannerScreen.jsx library view has filter buttons (All, Strength, Hypertrophy, etc.) with no onClick handlers or filtering logic.

6. **NutritionScreen.jsx is ~1700 lines** -- should be split. The ScanModal, VoiceModal, BarcodeModal, FavoritesSheet, InsightsView, and generateRecommendations could each be separate files.

7. **getSuggestedWeight inaccuracy** -- useStore.js always adds +5 lbs. Should use exercise type: +5 for compound, +2.5 for isolation exercises.

8. **Stale seed workout timestamps** -- generateSeedWorkouts() creates timestamps relative to Date.now() at module load. After persisting, these never refresh, making "recent" workouts increasingly old.

---

## COMPETITIVE FEATURE MATRIX (Quick Reference)

### Currently Implemented (20/41 = 49%)
Nutrition: 4/10 | Programming: 3/8 | Tracking: 6/8 | Social: 4/7 | Unique: 4/8

### Highest-Impact Missing Features (Frontend-Implementable)
1. Smart weight progression (auto-suggest based on history) -- Impact: 5, Effort: M
2. Body weight / measurements tracking -- Impact: 4, Effort: M
3. Workout templates (user-created) -- Impact: 4, Effort: L
4. Exercise substitution suggestions -- Impact: 3, Effort: S
5. Warmup set tracking -- Impact: 3, Effort: S
6. Plate calculator -- Impact: 3, Effort: S
7. CSV/JSON data export -- Impact: 3, Effort: M
8. Streaks view for logging consistency -- Impact: 3, Effort: S
9. Drag-and-drop exercise reordering -- Impact: 3, Effort: M
10. Year-in-review / wrapped statistics -- Impact: 4, Effort: L

### Backend-Dependent (Flag Only)
- Real AI meal scan (Claude Vision API)
- Wearable data pipeline (Apple Watch, WHOOP, Fitbit APIs)
- Barcode product database (OpenFoodFacts API)
- Real voice transcription (Web Speech API or Whisper)
- User authentication (Supabase)
- Instacart integration
- Apple Watch companion app
