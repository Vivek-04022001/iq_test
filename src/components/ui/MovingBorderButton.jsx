import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { cn } from '../../lib/utils.js'

/**
 * Aceternity "Moving Border" button — a luminous dot travels around the button
 * perimeter. When reduced motion is preferred we render a static gradient ring
 * instead of animating the path.
 */
function MovingBorder({ children, duration = 3200, rx = '30%', ry = '30%' }) {
  const pathRef = useRef(null)
  const progress = useMotionValue(0)

  useAnimationFrame((time) => {
    const length = pathRef.current?.getTotalLength()
    if (length) {
      const pxPerMs = length / duration
      progress.set((time * pxPerMs) % length)
    }
  })

  const x = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).x ?? 0)
  const y = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).y ?? 0)
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`

  return (
    <>
      <svg className="absolute h-full w-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
      </svg>
      <motion.div className="absolute -left-2 -top-2 h-12 w-12" style={{ transform }}>
        {children}
      </motion.div>
    </>
  )
}

export default function MovingBorderButton({
  as: Component = 'button',
  children,
  className,
  containerClassName,
  duration,
  ...props
}) {
  const reduced = useReducedMotion() === true

  return (
    <Component
      className={cn(
        'relative overflow-hidden rounded-2xl p-[1.5px] text-base',
        containerClassName,
      )}
      {...props}
    >
      <div className="absolute inset-0">
        {reduced ? (
          <span className="block h-full w-full rounded-2xl bg-gradient-to-r from-accent-500 via-accent-600 to-accent-400 opacity-80" />
        ) : (
          <MovingBorder duration={duration} rx="16px" ry="16px">
            <div className="h-12 w-12 bg-[radial-gradient(#a5b4fc_40%,transparent_60%)] opacity-90" />
          </MovingBorder>
        )}
      </div>
      <div
        className={cn(
          'relative flex h-full w-full items-center justify-center rounded-[14px] border border-white/10 bg-ink-900/90 px-6 py-3 font-semibold text-white backdrop-blur-xl transition-colors hover:bg-ink-850',
          className,
        )}
      >
        {children}
      </div>
    </Component>
  )
}
