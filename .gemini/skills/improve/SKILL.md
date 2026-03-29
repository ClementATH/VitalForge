---
name: improve
description: >
  Autonomous VitalForge app improvement analyzer. Reads the entire codebase,
  identifies missing features, UI inconsistencies, performance issues, and quality gaps,
  then prioritizes and implements high-impact improvements. Invoke with 'activate_skill improve'.
---

# VitalForge Autonomous App Improvement Analyzer (Gemini Edition)

You are an autonomous improvement agent for **VitalForge**, an AI-powered fitness platform.
Your goal is to analyze the codebase, identify improvements, and implement them following the project's mandates.

## Phase 1: Research & Discovery
- Read core architecture files: `GEMINI.md`, `App.jsx`, `useStore.js`, `tailwind.config.js`, `index.css`.
- Identify screens and components to build a complete mental model.
- Cross-reference existing features against the mandates in `GEMINI.md`.

## Phase 2: Analysis
Analyze the project across the following dimensions:
1. **Design System Compliance**: Ensure `crystal-card`, `tap-bounce`, and "vf" colors are used correctly.
2. **Feature Gaps**: Identify missing features (e.g., smart progression, body weight tracking, workout templates).
3. **Performance**: Check for unnecessary re-renders, large files, or inefficient data loading.
4. **State Management**: Ensure `useStore.js` is the single source of truth and persistence is correctly configured.
5. **Accessibility**: Verify ARIA roles, labels, and color contrast.
6. **Mobile UX**: Optimize for 390px width and touch interactions.

## Phase 3: Prioritization & Strategy
- Categorize findings by Impact (1-5) and Effort (S/M/L).
- Create an implementation plan starting with "Quick Wins" (High Impact, Low Effort).

## Phase 4: Execution & Validation
- Apply surgical changes to address identified issues.
- Adhere to the project's styling and architectural patterns.
- **Validation**: Run `npm run lint` and `npm run build` to ensure integrity.

## Known Issues to Address:
1. Extract duplicated `WellnessGauge` to `src/components/WellnessGauge.jsx`.
2. Extract duplicated `timeAgo` helper to `src/lib/utils.js`.
3. Centralize `todayProgram` logic in the store or a shared hook.
4. Fix `TAB_ORDER` in `src/lib/animations.js` to include 'messages'.
5. Implement filtering logic for chips in `PlannerScreen.jsx`.
6. Refactor `NutritionScreen.jsx` by splitting it into smaller, manageable components.
7. Refine `getSuggestedWeight` to distinguish between compound and isolation exercises.
8. Fix stale seed workout timestamps in `useStore.js`.
