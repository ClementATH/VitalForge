// ═══════════════════════════════════════════════
// VitalForge Animation System
// Spring configs + variants for Framer Motion
// ═══════════════════════════════════════════════

// ── Spring Presets ──
export const SPRING_SNAPPY = { type: 'spring', stiffness: 500, damping: 30, mass: 0.5 }
export const SPRING_SMOOTH = { type: 'spring', stiffness: 260, damping: 25, mass: 0.8 }
export const SPRING_GENTLE = { type: 'spring', stiffness: 80, damping: 15, mass: 1 }
export const SPRING_BOUNCY = { type: 'spring', stiffness: 400, damping: 10, mass: 0.8 }
export const SPRING_TIGHT = { type: 'spring', stiffness: 300, damping: 30, mass: 1 }
export const SPRING_LAYOUT = { type: 'spring', stiffness: 350, damping: 30 }

// ── Ease Curves ──
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]
export const EASE_IN_OUT_CUBIC = [0.65, 0, 0.35, 1]
export const EASE_OUT_BACK = [0.34, 1.56, 0.64, 1]

// ── Page Transition Variants (direction-aware) ──
export const TAB_ORDER = ['today', 'workout', 'nutrition', 'habits', 'social']

export const directionalVariants = {
  initial: (dir) => ({
    x: dir * 50,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  animate: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
      filter: { duration: 0.15 },
    },
  },
  exit: (dir) => ({
    x: dir * -30,
    opacity: 0,
    filter: 'blur(2px)',
    transition: { duration: 0.15, ease: 'easeIn' },
  }),
}

// ── Stagger Container + Item ──
export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
}

export const staggerItem = {
  initial: { opacity: 0, y: 16, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: SPRING_SMOOTH,
  },
}

// ── Fade + Slide variants ──
export const fadeSlideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: SPRING_SMOOTH },
  exit: { opacity: 0, y: -10, transition: { duration: 0.15 } },
}

export const fadeSlideDown = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: SPRING_SMOOTH },
  exit: { opacity: 0, y: 10, transition: { duration: 0.15 } },
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1, transition: SPRING_SMOOTH },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
}

// ── Card expand/collapse ──
export const expandVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: { height: SPRING_TIGHT, opacity: { duration: 0.2, delay: 0.05 } },
  },
}

// ── Sheet/Modal (bottom-up) ──
export const sheetVariants = {
  initial: { y: '100%' },
  animate: { y: 0, transition: { type: 'spring', stiffness: 300, damping: 30, mass: 0.8 } },
  exit: { y: '100%', transition: { type: 'spring', stiffness: 400, damping: 40 } },
}

// ── Confetti particles config ──
export function generateConfetti(count = 24) {
  const colors = ['#00E5A0', '#F59E0B', '#8B5CF6', '#3B82F6', '#FF3366', '#00FFB2']
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 280,
    y: -(Math.random() * 350 + 80),
    rotate: Math.random() * 720 - 360,
    scale: Math.random() * 0.5 + 0.5,
    color: colors[i % colors.length],
    shape: Math.random() > 0.5 ? 'circle' : 'rect',
    delay: Math.random() * 0.3,
  }))
}

// ── Tap/press animation ──
export const tapScale = { scale: 0.96 }
export const tapScaleSmall = { scale: 0.98 }
export const hoverScale = { scale: 1.02 }

// ── Number counter spring config ──
export const counterSpring = { stiffness: 80, damping: 20, mass: 0.5 }

// ── Image base URL for free-exercise-db ──
export const EXERCISE_IMAGE_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'
