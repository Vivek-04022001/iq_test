/**
 * Hand-rolled SVG radar/spider chart of the five cognitive indices.
 * No charting library — pure trigonometry. Each axis is scaled so the
 * standard range (55..145) maps to the chart radius, with a reference
 * ring drawn at the mean (100).
 */

import { motion, useReducedMotion } from 'framer-motion'

const MIN = 55
const MAX = 145
const MEAN = 100

export default function RadarChart({ indices, reduced: reducedProp }) {
  const reducedHook = useReducedMotion() === true
  const reduced = reducedProp ?? reducedHook
  const entries = Object.values(indices).filter((i) => i.iq != null)
  if (entries.length < 3) return null

  // The canvas is wider than the plot radius so the longest axis labels
  // (e.g. "Verbal Comprehension") sit fully inside the viewBox instead of
  // being clipped at the edge.
  const W = 380
  const H = 320
  const cx = W / 2
  const cy = H / 2
  const r = 96
  const n = entries.length

  // Angle for axis i (start at top, go clockwise).
  const angleFor = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n
  const radiusFor = (iq) => {
    const t = (Math.min(MAX, Math.max(MIN, iq)) - MIN) / (MAX - MIN)
    return t * r
  }
  const pointAt = (i, radius) => [
    cx + radius * Math.cos(angleFor(i)),
    cy + radius * Math.sin(angleFor(i)),
  ]

  // Concentric reference rings at a few scale points.
  const ringValues = [70, 100, 130]
  const rings = ringValues.map((v) => {
    const rr = radiusFor(v)
    const pts = entries
      .map((_, i) => pointAt(i, rr).map((x) => x.toFixed(1)).join(','))
      .join(' ')
    return { v, pts, isMean: v === MEAN }
  })

  // The data polygon.
  const dataPts = entries
    .map((e, i) => pointAt(i, radiusFor(e.iq)).map((x) => x.toFixed(1)).join(','))
    .join(' ')

  return (
    <div className="radar">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ overflow: 'visible' }} role="img"
        aria-label="Radar chart of cognitive index scores">
        {/* Reference rings */}
        {rings.map((ring) => (
          <polygon
            key={ring.v}
            points={ring.pts}
            fill="none"
            stroke={ring.isMean ? 'rgba(165,180,252,0.5)' : 'rgba(255,255,255,0.1)'}
            strokeWidth={ring.isMean ? 1.5 : 1}
            strokeDasharray={ring.isMean ? '0' : '3 3'}
          />
        ))}

        {/* Axes + labels */}
        {entries.map((e, i) => {
          const [ax, ay] = pointAt(i, r)
          const [lx, ly] = pointAt(i, r + 24)
          return (
            <g key={e.key}>
              <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text
                x={lx} y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="11"
                fontWeight="600"
                fill="#a1a1aa"
              >
                {e.label.split(' ').map((w, k) => (
                  <tspan key={k} x={lx} dy={k === 0 ? 0 : 12}>{w}</tspan>
                ))}
              </text>
            </g>
          )
        })}

        {/* Data polygon — scales out from the centroid on reveal. */}
        <motion.polygon
          points={dataPts}
          fill="rgba(124, 58, 237, 0.22)"
          stroke="#a5b4fc"
          strokeWidth="2"
          strokeLinejoin="round"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          initial={reduced ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : 0.25 }}
        />
        {entries.map((e, i) => {
          const [px, py] = pointAt(i, radiusFor(e.iq))
          return (
            <motion.circle
              key={e.key}
              cx={px} cy={py} r="3.5" fill="#c084fc"
              initial={reduced ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{ transformOrigin: `${px}px ${py}px` }}
              transition={{ duration: reduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : 0.6 + i * 0.07 }}
            />
          )
        })}
      </svg>
    </div>
  )
}
