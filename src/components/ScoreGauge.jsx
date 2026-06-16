import { motion, useMotionValue, useTransform, animate, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { IQ_MEAN } from '../utils/scoring.js'

/** Semicircular gauge mapping an IQ (55..145) to a 180° arc. */
export default function ScoreGauge({ iq, reduced: reducedProp }) {
  const reducedHook = useReducedMotion() === true
  const reduced = reducedProp ?? reducedHook
  const MIN = 55
  const MAX = 145
  const pct = Math.min(1, Math.max(0, (iq - MIN) / (MAX - MIN)))

  const R = 90
  const CX = 110
  const CY = 110
  const circumference = Math.PI * R // half circle

  // Animate a 0..pct progress value; the arc sweep and needle both derive from
  // it, and the numeral counts up to the final IQ for a deliberate reveal.
  const progress = useMotionValue(reduced ? pct : 0)
  const dashOffset = useTransform(progress, (p) => circumference * (1 - p))
  const needleAngle = useTransform(progress, (p) => Math.PI - p * Math.PI)
  const nx = useTransform(needleAngle, (a) => CX + R * Math.cos(a))
  const ny = useTransform(needleAngle, (a) => CY - R * Math.sin(a))
  const display = useTransform(progress, (p) => Math.round(MIN + p * (MAX - MIN)))

  useEffect(() => {
    if (reduced) {
      progress.set(pct)
      return
    }
    const controls = animate(progress, pct, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    })
    return () => controls.stop()
  }, [pct, reduced, progress])

  return (
    <div className="relative">
      <svg viewBox="0 0 220 130" width="100%" aria-hidden="true">
        <defs>
          <linearGradient id="gaugeArc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#818cf8" />
            <stop offset="1" stopColor="#c084fc" />
          </linearGradient>
          {/* Soft bloom so the value arc reads as luminous, not flat ink. */}
          <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Track */}
        <path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Value arc */}
        <motion.path
          d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
          fill="none"
          stroke="url(#gaugeArc)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          filter="url(#gaugeGlow)"
        />
        {/* Mean tick (100) */}
        <line
          x1={CX} y1={CY - R - 8} x2={CX} y2={CY - R + 8}
          stroke="#a5b4fc" strokeWidth="2"
        />
        {/* Needle */}
        <motion.line
          x1={CX} y1={CY} x2={nx} y2={ny}
          stroke="#e0e7ff" strokeWidth="3" strokeLinecap="round"
        />
        <circle cx={CX} cy={CY} r="6" fill="#c084fc" />
      </svg>
      <div className="-mt-12 flex flex-col items-center">
        <motion.span className="text-5xl font-bold tabular-nums text-white">
          {reduced ? iq : display}
        </motion.span>
        <span className="mt-1 text-xs uppercase tracking-wider text-zinc-500">
          IQ Estimate
        </span>
      </div>
      <div className="mt-3 flex justify-between text-xs text-zinc-600">
        <span>{MIN}</span>
        <span>{IQ_MEAN}</span>
        <span>{MAX}</span>
      </div>
    </div>
  )
}
