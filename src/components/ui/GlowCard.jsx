import { useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils.js'

/**
 * Aceternity-style glowing card: a radial spotlight follows the cursor and the
 * border lights up on hover. Built on a plain div with a pointer-driven
 * CSS variable so it stays cheap. Pointer tracking is skipped under reduced
 * motion (the static glass surface remains).
 */
export default function GlowCard({ as: Tag = 'div', children, className, ...props }) {
  const ref = useRef(null)
  const reduced = useReducedMotion() === true
  const [pos, setPos] = useState({ x: 50, y: 50, active: false })

  const onMove = (e) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors duration-300 hover:border-accent-400/40',
        className,
      )}
      {...props}
    >
      {/* Premium glass edge: a faint highlight along the top that catches the
          light, reinforcing the layered-glass feel without a heavy border. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      {/* Cursor-follow glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          opacity: pos.active ? 1 : undefined,
          background: `radial-gradient(480px circle at ${pos.x}% ${pos.y}%, rgba(124,58,237,0.18), transparent 45%)`,
        }}
      />
      <div className="relative">{children}</div>
    </Tag>
  )
}
