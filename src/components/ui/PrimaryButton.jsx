import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils.js'

/**
 * The single primary call-to-action used across the app (Next, Submit, Retake,
 * Return, Understood). Consolidates what was previously a long gradient
 * className duplicated in several screens, and adds a more premium interaction:
 * a spring lift plus a glow that intensifies on hover. Reduced-motion users get
 * the static surface with no transform.
 *
 * Renders a real <motion.button>; pass any button props (onClick, disabled,
 * title, type, aria-*). Use `className` to tweak padding/width per placement.
 */
export default function PrimaryButton({ children, className, disabled, ...props }) {
  const reduced = useReducedMotion() === true

  return (
    <motion.button
      disabled={disabled}
      whileHover={reduced || disabled ? undefined : { y: -2 }}
      whileTap={reduced || disabled ? undefined : { y: 1, scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={cn(
        'group relative inline-flex items-center justify-center overflow-hidden rounded-2xl',
        'bg-gradient-to-r from-accent-500 to-accent-600 px-7 py-3 font-semibold text-white',
        'shadow-glow transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(124,58,237,0.35),0_18px_50px_-12px_rgba(99,102,241,0.7)]',
        'disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none',
        className,
      )}
      {...props}
    >
      {/* Sheen that sweeps across on hover for a premium, tactile feel. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
      />
      <span className="relative">{children}</span>
    </motion.button>
  )
}
