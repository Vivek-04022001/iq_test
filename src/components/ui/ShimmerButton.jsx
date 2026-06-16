import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils.js'

/**
 * Ghost / secondary button in the Aceternity style: subtle glass surface with a
 * shimmering sheen on hover and a gentle lift. Reduced-motion users get the
 * static surface with no transform.
 */
export default function ShimmerButton({ children, className, ...props }) {
  const reduced = useReducedMotion() === true
  return (
    <motion.button
      whileHover={reduced ? undefined : { y: -2 }}
      whileTap={reduced ? undefined : { y: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={cn(
        'group relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3 font-semibold text-zinc-100 backdrop-blur-xl transition-colors hover:border-accent-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-accent-400/20 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
      />
      <span className="relative">{children}</span>
    </motion.button>
  )
}
