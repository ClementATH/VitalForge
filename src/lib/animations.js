// ═══ VitalForge Animation System ═══
// Spring-physics presets, page transitions, and motion utilities

// ── Spring Presets ──
export const SPRING_SNAPPY = { type: 'spring', stiffness: 400, damping: 30 }
export const SPRING_SMOOTH = { type: 'spring', stiffness: 300, damping: 30 }
export const SPRING_GENTLE = { type: 'spring', stiffness: 200, damping: 25 }
export const SPRING_BOUNCY = { type: 'spring', stiffness: 350, damping: 20 }
export const SPRING_TIGHT = { type: 'spring', stiffness: 500, damping: 35 }
export const SPRING_LAYOUT = { type: 'spring', stiffness: 350, damping: 30 }

// ── Ease Curves ──
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]
export const EASE_IN_OUT_CUBIC = [0.65, 0, 0.35, 1]
export const EASE_OUT_BACK = [0.34, 1.56, 0.64, 1]

// ── Tab Order (for directional transitions) ──
export const TAB_ORDER = ['today', 'planner', 'workout', 'nutrition', 'habits', 'social', 'messages']

// ── Directional Page Transitions ──
export const directionalVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { ...SPRING_SMOOTH, opacity: { duration: 0.2 }, filter: { duration: 0.15 } },
  },
  exit: (direction) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
    filter: 'blur(2px)',
    transition: { duration: 0.18, ease: EASE_OUT_EXPO },
  }),
}

// ── Stagger Container/Item ──
export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.05 },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { ...SPRING_SMOOTH, opacity: { duration: 0.25 } },
  },
}

// ── Fade + Slide Variants ──
export const fadeSlideUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: SPRING_SMOOTH },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

export const fadeSlideDown = {
  initial: { opacity: 0, y: -16 },
  animate: { opacity: 1, y: 0, transition: SPRING_SMOOTH },
  exit: { opacity: 0, y: 8, transition: { duration: 0.15 } },
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.92 },
  animate: { opacity: 1, scale: 1, transition: SPRING_SMOOTH },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
}

// ── Sheet (bottom-up modal) ──
export const sheetVariants = {
  hidden: { y: '100%', opacity: 0 },
  visible: { y: 0, opacity: 1, transition: SPRING_SMOOTH },
  exit: { y: '100%', opacity: 0, transition: { duration: 0.25, ease: EASE_OUT_EXPO } },
}

// ── Expand/Collapse ──
export const expandVariants = {
  collapsed: { height: 0, opacity: 0, overflow: 'hidden' },
  expanded: { height: 'auto', opacity: 1, transition: { ...SPRING_GENTLE, opacity: { duration: 0.2 } } },
}

// ── Interaction Presets ──
export const tapScale = { whileTap: { scale: 0.97 }, transition: { duration: 0.1 } }
export const tapScaleSmall = { whileTap: { scale: 0.98 }, transition: { duration: 0.08 } }
export const hoverScale = { whileHover: { scale: 1.02 }, transition: SPRING_TIGHT }

// ── Animated Number Spring ──
export const counterSpring = { type: 'spring', stiffness: 100, damping: 20 }

// ── Exercise Images from free-exercise-db ──
export const EXERCISE_IMAGE_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises'

export const getExerciseImage = (imageId, frame = 0) =>
  `${EXERCISE_IMAGE_BASE}/${imageId}/${frame}.jpg`

// ── Confetti Generator (for PR celebrations) ──
export const generateConfetti = (count = 40) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 1 + Math.random() * 1.5,
    size: 4 + Math.random() * 8,
    color: ['#E8B86D', '#E07A5F', '#81B29A', '#7EB8C9', '#C9A0DC', '#F0C87D'][Math.floor(Math.random() * 6)],
    rotation: Math.random() * 360,
  }))

// ── Haptic Feedback ──
export const haptic = (duration = 10) => {
  try {
    if (navigator.vibrate) navigator.vibrate(duration)
  } catch (e) { /* silently fail */ }
}

// ── Domain Colors Map ──
export const DOMAIN_COLORS = {
  workout: { accent: '#E07A5F', bg: 'rgba(224,122,95,0.12)', border: 'rgba(224,122,95,0.25)' },
  nutrition: { accent: '#81B29A', bg: 'rgba(129,178,154,0.12)', border: 'rgba(129,178,154,0.25)' },
  habits: { accent: '#7EB8C9', bg: 'rgba(126,184,201,0.12)', border: 'rgba(126,184,201,0.25)' },
  social: { accent: '#C9A0DC', bg: 'rgba(201,160,220,0.12)', border: 'rgba(201,160,220,0.25)' },
  primary: { accent: '#E8B86D', bg: 'rgba(232,184,109,0.12)', border: 'rgba(232,184,109,0.25)' },
}

// ── Goal Colors (for program library) ──
export const GOAL_COLORS = {
  'GET LEAN': { color: '#7EB8C9', pattern: 'pattern-waves' },
  'BUILD MUSCLE': { color: '#E8B86D', pattern: 'pattern-circles' },
  'LOSE WEIGHT': { color: '#81B29A', pattern: 'pattern-stripes' },
  'BUILD STRENGTH': { color: '#E07A5F', pattern: 'pattern-hexagons' },
  'OVERALL FITNESS': { color: '#C9A0DC', pattern: 'pattern-chevrons' },
  'GET IN SHAPE': { color: '#6ECB8B', pattern: 'pattern-dots' },
  'BULK UP': { color: '#D4A373', pattern: 'pattern-zigzag' },
}
