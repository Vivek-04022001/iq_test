import { useMemo, useState } from 'react'
import { INDEX } from '../data/questions.js'
import GlowCard from './ui/GlowCard.jsx'
import ShimmerButton from './ui/ShimmerButton.jsx'
import PrimaryButton from './ui/PrimaryButton.jsx'

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  } catch {
    return iso
  }
}

const INDEX_COLORS = {
  fluid: '#818cf8',
  verbal: '#f0abfc',
  working: '#a78bfa',
  speed: '#34d399',
  spatial: '#22d3ee',
}
const COMPOSITE_COLOR = '#c4b5fd'

/**
 * Multi-series sparkline of composite (and optionally per-index) IQ over time.
 * Oldest -> newest. Scales all series to a shared 55..145 axis.
 */
function Trend({ history, showIndices }) {
  const W = 280
  const H = 70
  const PAD = 6
  const AXIS_MIN = 55
  const AXIS_MAX = 145

  const series = useMemo(() => {
    const ordered = [...history].reverse()
    if (ordered.length < 2) return null

    const toPoints = (values) =>
      values
        .map((v, i) => {
          if (v == null) return null
          const x = (i / (values.length - 1)) * (W - PAD * 2) + PAD
          const t = (Math.min(AXIS_MAX, Math.max(AXIS_MIN, v)) - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)
          const y = H - t * (H - PAD * 2) - PAD
          return `${x.toFixed(1)},${y.toFixed(1)}`
        })
        .filter(Boolean)
        .join(' ')

    const out = [{ key: 'composite', label: 'Full Scale', color: COMPOSITE_COLOR, points: toPoints(ordered.map((h) => h.iq)), width: 2.5 }]
    if (showIndices) {
      for (const key of Object.keys(INDEX)) {
        out.push({
          key,
          label: INDEX[key],
          color: INDEX_COLORS[key],
          points: toPoints(ordered.map((h) => h.indices?.[key]?.iq ?? null)),
          width: 1.25,
        })
      }
    }
    return out
  }, [history, showIndices])

  if (!series) return null
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="80" aria-label="IQ trend over time">
        {series.map((s) => (
          <polyline
            key={s.key}
            points={s.points}
            fill="none"
            stroke={s.color}
            strokeWidth={s.width}
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity={s.key === 'composite' ? 1 : 0.75}
          />
        ))}
      </svg>
      {showIndices && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-zinc-400">
          {series.map((s) => (
            <li key={s.key} className="flex items-center gap-1.5">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: s.color }}
              />
              {s.label}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-zinc-600">
        Estimated IQ across attempts (oldest to most recent)
      </p>
    </div>
  )
}

export default function HistoryPanel({ history, onBack, onClear }) {
  const [showIndices, setShowIndices] = useState(false)
  const best = history.length ? Math.max(...history.map((h) => h.iq)) : null
  const latest = history[0]?.iq ?? null
  const avg = history.length
    ? Math.round(history.reduce((s, h) => s + h.iq, 0) / history.length)
    : null

  const stats = [
    { num: latest, label: 'Most Recent' },
    { num: best, label: 'Highest' },
    { num: avg, label: 'Average' },
    { num: history.length, label: 'Attempts' },
  ]

  return (
    <section className="flex flex-col gap-8">
      <header>
        <p className="kicker">Your Record</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-gradient">Score History</span>
        </h1>
      </header>

      {history.length === 0 ? (
        <GlowCard className="flex flex-col items-start gap-5 p-8">
          <p className="text-lg text-zinc-400">
            No completed attempts are stored on this device yet. Your results
            will appear here once you finish the assessment.
          </p>
          <ShimmerButton onClick={onBack}>Return</ShimmerButton>
        </GlowCard>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <GlowCard key={s.label} className="flex flex-col items-center gap-1 p-5 text-center">
                <span className="text-3xl font-bold tabular-nums text-white">
                  {s.num}
                </span>
                <span className="text-xs uppercase tracking-wider text-zinc-500">
                  {s.label}
                </span>
              </GlowCard>
            ))}
          </div>

          {history.length >= 2 && (
            <GlowCard className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Full Scale IQ Trend
                </span>
                <button
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-accent-300 transition-colors hover:border-accent-400/40 hover:text-accent-200"
                  onClick={() => setShowIndices((v) => !v)}
                  aria-pressed={showIndices}
                >
                  {showIndices ? 'Hide index trends' : 'Show index trends'}
                </button>
              </div>
              <Trend history={history} showIndices={showIndices} />
            </GlowCard>
          )}

          <ul className="flex flex-col gap-3">
            {history.map((h) => (
              <li key={h.id}>
                <GlowCard className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <div className="flex items-baseline gap-3 sm:w-32 sm:shrink-0 sm:flex-col sm:items-start sm:gap-0.5">
                    <span className="text-3xl font-bold tabular-nums text-white">
                      {h.iq}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wide text-accent-300/80">
                      {h.band}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-zinc-400">
                    <span className="text-zinc-300">{formatDate(h.date)}</span>
                    <span className="text-zinc-500">
                      {h.correctCount}/{h.totalQuestions} correct ·{' '}
                      {h.percentile}th percentile
                      {h.ci ? ` · 90% CI ${h.ci.low}–${h.ci.high}` : ''}
                    </span>
                    {h.indices && (
                      <span className="flex flex-wrap gap-2">
                        {Object.entries(h.indices).map(([k, v]) => (
                          <span
                            key={k}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-xs text-zinc-400"
                          >
                            {INDEX[k]?.split(' ')[0] ?? k}: {v.iq}
                          </span>
                        ))}
                      </span>
                    )}
                  </div>
                </GlowCard>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <PrimaryButton onClick={onBack}>Return</PrimaryButton>
            <ShimmerButton onClick={onClear}>Clear History</ShimmerButton>
          </div>
        </>
      )}
    </section>
  )
}
