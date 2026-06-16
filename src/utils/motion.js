/**
 * Shared Framer Motion presets for the Pellworth assessment.
 *
 * Every component pulls its variants/transitions from here so motion stays
 * cohesive and restrained — editorial, not flashy. The springs are tuned soft
 * (low stiffness, generous damping) so things settle without bounce.
 *
 * Reduced motion: components call `useMotion()` to get a flag; when the user
 * prefers reduced motion we collapse durations/offsets to zero rather than
 * removing animation entirely, so AnimatePresence still resolves correctly.
 */
import { useReducedMotion } from 'framer-motion'

/** Soft institutional easing — matches the CSS cubic-bezier(0.16,1,0.3,1). */
export const EASE = [0.16, 1, 0.3, 1]

/** Gentle spring for hover/tap micro-interactions. */
export const SPRING = { type: 'spring', stiffness: 320, damping: 26, mass: 0.7 }

/**
 * Returns motion config derived from the user's reduced-motion preference.
 * `reduced` is null on the very first SSR-less render then resolves; we treat
 * null as "allow motion".
 */
export function useMotion() {
  const reduced = useReducedMotion() === true
  return {
    reduced,
    // A duration helper that zeroes out when motion is reduced.
    d: (s) => (reduced ? 0 : s),
    // A vertical offset helper that zeroes out when motion is reduced.
    y: (px) => (reduced ? 0 : px),
  }
}

/* ---------- View (screen) transitions ---------- */
export function viewVariants(reduced) {
  return {
    initial: { opacity: 0, y: reduced ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduced ? 0 : -8 },
  }
}
export function viewTransition(reduced) {
  return { duration: reduced ? 0 : 0.42, ease: EASE }
}

/* ---------- Staggered container + child for landing sections ---------- */
export function containerVariants(reduced) {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduced ? 0 : 0.09,
        delayChildren: reduced ? 0 : 0.04,
      },
    },
  }
}
export function childVariants(reduced) {
  return {
    hidden: { opacity: 0, y: reduced ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.5, ease: EASE },
    },
  }
}

/* ---------- Per-question card transitions ---------- */
export function cardVariants(reduced) {
  return {
    enter: { opacity: 0, x: reduced ? 0 : 24 },
    center: { opacity: 1, x: 0 },
    leave: { opacity: 0, x: reduced ? 0 : -24 },
  }
}
export function cardTransition(reduced) {
  return { duration: reduced ? 0 : 0.32, ease: EASE }
}

/* ---------- Button / interactive hover + tap ---------- */
export function hoverLift(reduced) {
  if (reduced) return {}
  return { whileHover: { y: -2 }, whileTap: { y: 1 }, transition: SPRING }
}
export function optionHover(reduced) {
  if (reduced) return {}
  return { whileHover: { x: 3 }, whileTap: { scale: 0.99 }, transition: SPRING }
}
