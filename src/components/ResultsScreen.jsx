import { motion } from 'framer-motion'
import ScoreGauge from './ScoreGauge.jsx'
import RadarChart from './RadarChart.jsx'
import GlowCard from './ui/GlowCard.jsx'
import ShimmerButton from './ui/ShimmerButton.jsx'
import PrimaryButton from './ui/PrimaryButton.jsx'
import {
  useMotion,
  containerVariants,
  childVariants,
  EASE,
} from '../utils/motion.js'

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}

function barPct(iq) {
  return Math.min(100, Math.max(0, ((iq - 55) / (145 - 55)) * 100))
}

export default function ResultsScreen({ result, previousIq, onRetake, onViewHistory }) {
  const delta = previousIq != null ? result.iq - previousIq : null
  const indices = Object.values(result.indices)

  const { reduced } = useMotion()
  const container = containerVariants(reduced)
  const child = childVariants(reduced)

  return (
    <motion.section
      className="flex flex-col gap-8"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.header className="text-center" variants={child}>
        <p className="kicker">Assessment Complete · Confidential Score Report</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-gradient">Your Cognitive Profile</span>
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          The Pellworth Cognitive Assessment · Issued{' '}
          {new Date().toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </motion.header>

      {/* Main score card with spotlight glow */}
      <motion.div variants={child}>
        <GlowCard className="grid items-center gap-8 p-8 shadow-glow-soft sm:grid-cols-[auto_1fr]">
          <div
            className="pointer-events-none absolute -top-1/3 left-1/4 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative w-full max-w-xs">
            <ScoreGauge iq={result.iq} reduced={reduced} />
          </div>

          <div className="relative">
            <span className="inline-flex rounded-full border border-accent-400/30 bg-accent-500/10 px-3 py-1 text-sm font-semibold text-accent-200">
              {result.band}
            </span>
            <p className="mt-3 text-zinc-400">{result.bandNote}</p>
            <p className="mt-4 text-lg text-zinc-200">
              Full Scale <strong className="text-white">IQ {result.iq}</strong>
              <span className="text-sm text-zinc-500">
                {' '}
                (90% confidence interval: {result.ci.low}–{result.ci.high})
              </span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Approximately the{' '}
              <strong className="text-zinc-200">
                {ordinal(result.percentile)} percentile
              </strong>{' '}
              — scoring at or above an estimated {result.percentile}% of the
              standardization reference.
            </p>
            {delta != null && (
              <p
                className={[
                  'mt-3 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-medium',
                  delta >= 0
                    ? 'bg-emerald-500/10 text-emerald-300'
                    : 'bg-rose-500/10 text-rose-300',
                ].join(' ')}
              >
                {delta >= 0 ? '▲' : '▼'} {Math.abs(delta)} point
                {Math.abs(delta) === 1 ? '' : 's'} versus your previous attempt
              </p>
            )}
          </div>
        </GlowCard>
      </motion.div>

      <motion.h3 className="text-xl font-semibold text-white" variants={child}>
        Cognitive Index Profile
      </motion.h3>

      <motion.div variants={child}>
        <GlowCard className="grid items-center gap-8 p-8 lg:grid-cols-[auto_1fr]">
          <div className="mx-auto w-full max-w-sm">
            <RadarChart indices={result.indices} reduced={reduced} />
          </div>

          <div className="flex flex-col gap-4">
            {indices.map((idx, i) => (
              <div key={idx.key}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-300">{idx.label}</span>
                  <span className="font-semibold tabular-nums text-white">{idx.iq}</span>
                </div>
                <div className="relative mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
                    initial={{ width: reduced ? `${barPct(idx.iq)}%` : 0 }}
                    animate={{ width: `${barPct(idx.iq)}%` }}
                    transition={{
                      duration: reduced ? 0 : 0.9,
                      ease: EASE,
                      delay: reduced ? 0 : 0.35 + i * 0.1,
                    }}
                  />
                  <span
                    className="absolute top-0 h-full w-px bg-accent-200/60"
                    style={{ left: `${barPct(100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlowCard>
      </motion.div>

      {result.avgSpeedMs != null && (
        <motion.p className="text-sm text-zinc-400" variants={child}>
          Processing speed readout: average response of{' '}
          <strong className="text-zinc-200">
            {(result.avgSpeedMs / 1000).toFixed(1)} s
          </strong>{' '}
          on speeded items, contributing to a Processing Speed index of{' '}
          <strong className="text-zinc-200">{result.indices.speed?.iq ?? '—'}</strong>.
        </motion.p>
      )}

      {result.narrative && (
        <motion.p className="text-lg leading-relaxed text-zinc-300" variants={child}>
          {result.narrative}
        </motion.p>
      )}

      <motion.p
        className="rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm leading-relaxed text-zinc-500"
        variants={child}
      >
        Each index is reported on the standard scale (mean 100, SD 15). The
        confidence interval reflects the standard error of measurement: a true
        score is most plausibly located within that band. Cognitive performance
        is responsive to rest, focus, and familiarity with item formats.
      </motion.p>

      <motion.div className="flex flex-wrap gap-4" variants={child}>
        <PrimaryButton onClick={onRetake}>Retake Assessment</PrimaryButton>
        <ShimmerButton onClick={onViewHistory}>View Score History</ShimmerButton>
      </motion.div>
    </motion.section>
  )
}
