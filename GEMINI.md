# VitalForge Foundation Mandates

This document defines the foundational mandates and engineering standards for VitalForge. These rules take precedence over general workflows.

## 🎨 Visual Identity & Design System

VitalForge is a **dark-theme only** application. Never introduce light backgrounds or standard white surfaces.

### Core Palette (Tailwind `vf` colors)
- **Background**: `#08080E` (Deep Black)
- **Surface/Card**: `#111119` (Glass Base)
- **Elevated**: `#1A1A26` (Higher Z-index surface)
- **Accent**: `#00E5A0` (Green Glow/Action color)
- **Text**: `#EAEAF0` (Primary text)
- **Dim/Muted**: `#8888A0` / `#55556A`

### Typography
- **Display**: `Plus Jakarta Sans` (Headings, Stats)
- **Body**: `DM Sans` (General content)
- **Data/Mono**: `JetBrains Mono` (Technical data, alignment-sensitive numbers)

### Design Primitives
- **Glass Effects**: Use `.crystal-card` for containers.
- **Interactive Feedback**: Apply `.tap-bounce` to all buttons and tappable elements.
- **Glows**: Use `.accent-glow` for primary CTAs or active states.
- **Mobile First**: All layouts must be optimized for **390px width** (iPhone 14 standard) and scale up.

## 🏗️ Architecture & Component Standards

### Layout & Navigation
- **Screen Shell**: Every screen must have a `<div className="h-24" />` at the bottom to prevent content from being hidden behind the fixed `BottomNav`.
- **Scrolling**: Screens should scroll independently inside the `<main>` element of `App.jsx`.
- **Transitions**: Use Framer Motion `AnimatePresence` for page transitions (fade + slide-up, 200-400ms).

### Accessibility (A11y)
- **Interactive Elements**: All buttons must support `focus-visible` ring styles.
- **Progress**: Use `ProgressRing` with `role="progressbar"` and correct `aria-valuenow` attributes.
- **Notifications**: Toasts must use `aria-live="polite"`.

## 🧠 State Management (Zustand)

The application uses a centralized store (`src/hooks/useStore.js`) with the `persist` middleware.

- **Single Source of Truth**: Business logic (macro calculations, workout logging, PR detection) belongs in `useStore.js` actions, not in components.
- **Persistence**: All user data (profile, history, logs) must be included in the `partialize` filter of the `persist` middleware to ensure it survives page refreshes.
- **Syncing**: UI state (like `activeTab`) should remain synced with the router.

## 🛠️ Implementation Guidelines

- **Tailwind First**: Avoid writing raw CSS. Use the extended theme in `tailwind.config.js`.
- **Component Anatomy**:
  - Use `lucide-react` for icons.
  - Use `framer-motion` for micro-interactions.
  - Use `recharts` for all data visualizations.
- **Performance**: Ensure animations are hardware-accelerated (use `transform` and `opacity`).
- **Data Integrity**: Use `date-fns` for all date manipulations to ensure consistency across the history.

## 🚀 Commands
- `npm run dev`: Start dev server (host flag enabled for mobile testing).
- `npm run lint`: Run ESLint check.
- `npm run build`: Production build.
