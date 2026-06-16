/**
 * Small neoclassical flourish used under section headings — a centred lozenge
 * between two tapering rules with terminal dots. Pure inline SVG, offline-safe.
 */
export default function Ornament({ width = 132 }) {
  const w = width
  const mid = w / 2
  return (
    <svg
      className="ornament"
      viewBox={`0 0 ${w} 16`}
      width={w}
      height="16"
      role="presentation"
      aria-hidden="true"
      fill="none"
    >
      {/* tapering rules */}
      <line x1="6" y1="8" x2={mid - 16} y2="8" stroke="var(--color-gold)" strokeWidth="1" />
      <line x1={mid + 16} y1="8" x2={w - 6} y2="8" stroke="var(--color-gold)" strokeWidth="1" />
      {/* terminal dots */}
      <circle cx="4" cy="8" r="1.6" fill="var(--color-gold)" />
      <circle cx={w - 4} cy="8" r="1.6" fill="var(--color-gold)" />
      {/* central lozenge */}
      <path
        d={`M${mid} 2 L${mid + 8} 8 L${mid} 14 L${mid - 8} 8 Z`}
        stroke="var(--color-gold)"
        strokeWidth="1.1"
      />
      <circle cx={mid} cy="8" r="1.6" fill="var(--color-gold)" />
    </svg>
  )
}
