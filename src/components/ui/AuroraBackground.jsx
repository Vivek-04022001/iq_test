import { cn } from '../../lib/utils.js'

/**
 * Aceternity-style Aurora background — slowly drifting gradient sheets behind
 * content. The drift is a CSS `animation` so the global prefers-reduced-motion
 * block freezes it automatically.
 */
export default function AuroraBackground({ className, children, showRadialGradient = true }) {
  return (
    <div className={cn('relative flex flex-col overflow-hidden', className)}>
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className={cn(
            'pointer-events-none absolute -inset-[10px] opacity-50 blur-[10px] will-change-transform',
            'animate-aurora',
            showRadialGradient &&
              '[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]',
          )}
          style={{
            backgroundImage:
              'repeating-linear-gradient(100deg,#08080c 0%,#08080c 7%,transparent 10%,transparent 12%,#08080c 16%),repeating-linear-gradient(100deg,#6366f1 10%,#a5b4fc 15%,#818cf8 20%,#c4b5fd 25%,#7c3aed 30%)',
            backgroundSize: '300%, 200%',
            backgroundPosition: '50% 50%, 50% 50%',
          }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}
