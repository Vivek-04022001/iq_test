/**
 * Faint institutional seal rendered as a watermark behind the proof band — a
 * concentric ring with engraver's ticks, a ring of micro-text marks, and a
 * radiating compass star. Pure inline SVG, drawn in a single low-opacity gold
 * so it reads as a watermark rather than a focal element. Offline-safe.
 */
export default function SealWatermark() {
  const cx = 130
  const cy = 130
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * 2 * Math.PI
    const long = i % 5 === 0
    const r1 = 96 - (long ? 8 : 4)
    const r2 = 96
    return {
      x1: cx + r1 * Math.cos(a),
      y1: cy + r1 * Math.sin(a),
      x2: cx + r2 * Math.cos(a),
      y2: cy + r2 * Math.sin(a),
    }
  })
  // Eight-point compass star.
  const star = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * 2 * Math.PI - Math.PI / 2
    const r = i % 2 === 0 ? 56 : 22
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

  return (
    <svg
      className="seal-watermark"
      viewBox="0 0 260 260"
      role="presentation"
      aria-hidden="true"
      fill="none"
    >
      <g stroke="currentColor">
        <circle cx={cx} cy={cy} r="112" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="104" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r="96" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r="64" strokeWidth="1" />
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth="0.8" />
        ))}
        <polygon points={star} strokeWidth="1" strokeLinejoin="round" />
      </g>
      <circle cx={cx} cy={cy} r="6" fill="currentColor" />
    </svg>
  )
}
