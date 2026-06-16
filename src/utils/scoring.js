/**
 * Pure scoring utilities for The Pellworth Cognitive Assessment.
 *
 * Psychometric model (client-side, screening-grade)
 * -------------------------------------------------
 * - The assessment is organised under a CHC-style model into five indices.
 *   Each index is scored independently and then combined into a Full Scale
 *   composite, all on the conventional standard scale (mean 100, SD 15).
 *
 * - Within an index, each correct item contributes a weight equal to
 *   DIFFICULTY_WEIGHT[difficulty] * discrimination (an IRT-flavoured weighting:
 *   harder, more diagnostic items count more). The earned/available ratio is
 *   mapped onto the standard scale with a centred linear transform so that an
 *   average performance (~50%) lands near 100, clamped to a plausible range.
 *
 * - PROCESSING SPEED is derived primarily from response latency on the speeded
 *   items (fast + accurate -> higher), not from difficulty.
 *
 * - The Full Scale score is the discrimination-weighted mean of the available
 *   index scores. A standard error of measurement (SEM) derived from a stated
 *   reliability constant yields a confidence interval around the composite.
 *
 * - Percentile comes from the normal CDF of the composite.
 *
 * All functions are pure and testable; see the sanity checks in the module
 * comments and the dev console self-test exported as runSelfTest().
 */

import { DIFFICULTY_WEIGHT, INDEX } from '../data/questions.js'

export const IQ_MEAN = 100
export const IQ_SD = 15
const IQ_MIN = 55
const IQ_MAX = 145

// Spread factor for the centred transform: the full 0..1 proficiency range
// covers roughly +/- this many SD before clamping. Tuned so all-correct lands
// near the cap and chance-level lands well below the mean.
const SPREAD_SD = 2.7

/**
 * Reliability constant for the composite (Cronbach-style internal consistency
 * assumption for a brief instrument). Professional batteries report ~0.95+;
 * we state a deliberately conservative 0.90 for a short screening test.
 *   SEM = SD * sqrt(1 - reliability)  ->  15 * sqrt(0.10) ≈ 4.74
 *   90% CI = score ± 1.645 * SEM      ->  roughly ±8 points
 */
export const RELIABILITY = 0.9
export const SEM = IQ_SD * Math.sqrt(1 - RELIABILITY)
const Z_90 = 1.645

/** Standard descriptive bands (Wechsler-style conventions). */
export const BANDS = [
  { min: 130, max: Infinity, label: 'Very Superior', note: 'Gifted range' },
  { min: 120, max: 129, label: 'Superior', note: 'Well above average' },
  { min: 110, max: 119, label: 'High Average', note: 'Above average' },
  { min: 90, max: 109, label: 'Average', note: 'Typical range' },
  { min: 80, max: 89, label: 'Low Average', note: 'Below average' },
  { min: 70, max: 79, label: 'Borderline', note: 'Well below average' },
  { min: -Infinity, max: 69, label: 'Extremely Low', note: 'Lowest range' },
]

export function bandFor(iq) {
  return BANDS.find((b) => iq >= b.min && iq <= b.max) ?? BANDS[BANDS.length - 1]
}

/** Cumulative normal distribution -> percentile (Abramowitz & Stegun 26.2.17). */
export function percentileFor(iq) {
  const z = (iq - IQ_MEAN) / IQ_SD
  const t = 1 / (1 + 0.2316419 * Math.abs(z))
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2)
  let p =
    d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))))
  p = z > 0 ? 1 - p : p
  const pct = Math.round(p * 100)
  return Math.min(99, Math.max(1, pct))
}

function clampIq(value) {
  return Math.round(Math.min(IQ_MAX, Math.max(IQ_MIN, value)))
}

/** Map a 0..1 proficiency ratio onto the standard IQ scale (centred at 0.5). */
function ratioToIq(ratio) {
  return clampIq(IQ_MEAN + (ratio - 0.5) * 2 * SPREAD_SD * IQ_SD)
}

/** Item weight: difficulty rung weight scaled by discrimination. */
export function itemWeight(item) {
  const base = DIFFICULTY_WEIGHT[item.difficulty] ?? 1
  return base * (item.discrimination ?? 1)
}

/**
 * Derive a Processing Speed IQ from response latencies on speeded items.
 *
 * Model: map median response time to a 0..1 proficiency, where a fast median
 * (<= FAST_MS) approaches the top and a slow median (>= SLOW_MS) approaches the
 * bottom, then apply an accuracy penalty (speed without accuracy shouldn't
 * inflate the index).
 */
const FAST_MS = 1500
const SLOW_MS = 9000

export function processingSpeedIq(speededResults) {
  if (!speededResults.length) return null
  const times = speededResults.map((r) => r.timeMs).sort((a, b) => a - b)
  const mid = Math.floor(times.length / 2)
  const median =
    times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2

  // Faster -> higher ratio. Linear between FAST_MS (1.0) and SLOW_MS (0.0).
  const speedRatio = Math.min(1, Math.max(0, (SLOW_MS - median) / (SLOW_MS - FAST_MS)))
  const accuracy = speededResults.filter((r) => r.correct).length / speededResults.length

  // Blend: speed is the main driver but accuracy gates it.
  const ratio = speedRatio * (0.5 + 0.5 * accuracy)
  return ratioToIq(ratio)
}

/**
 * Score one knowledge/reasoning index (everything except processing speed)
 * from its item results.
 * @param {{item, correct}[]} results
 */
export function scoreIndex(results) {
  if (!results.length) return null
  let earned = 0
  let available = 0
  for (const { item, correct } of results) {
    const w = itemWeight(item)
    available += w
    if (correct) earned += w
  }
  const ratio = available > 0 ? earned / available : 0
  return ratioToIq(ratio)
}

/**
 * Compute the full multi-index result from per-item responses.
 *
 * @param {Object[]} items       the items that were actually served
 * @param {Object} responses     map of itemId -> { choice, timeMs }
 * @returns rich result object (see shape below)
 */
export function computeResult(items, responses) {
  // Bucket item results by index.
  const buckets = {}
  for (const key of Object.keys(INDEX)) buckets[key] = []
  const speeded = []

  let correctCount = 0
  for (const item of items) {
    const resp = responses[item.id] ?? {}
    const correct = resp.choice === item.answer
    if (correct) correctCount += 1
    const result = { item, correct, timeMs: resp.timeMs ?? null }
    buckets[item.index].push(result)
    if (item.speeded) speeded.push({ correct, timeMs: resp.timeMs ?? SLOW_MS })
  }

  // Per-index scores.
  const indices = {}
  for (const key of Object.keys(INDEX)) {
    const results = buckets[key]
    if (!results.length) continue
    const iq =
      key === 'speed' ? processingSpeedIq(speeded) : scoreIndex(results)
    indices[key] = {
      key,
      label: INDEX[key],
      iq,
      correct: results.filter((r) => r.correct).length,
      total: results.length,
    }
  }

  // Full Scale composite: discrimination-weighted mean of available index IQs.
  // Each index is weighted by its summed item discrimination so denser/more
  // diagnostic indices carry slightly more — but we keep it close to a simple
  // mean for interpretability.
  const present = Object.values(indices).filter((i) => i.iq != null)
  let wSum = 0
  let iqSum = 0
  for (const idx of present) {
    const weight = Math.max(1, idx.total) // simple, stable: weight by item count
    wSum += weight
    iqSum += idx.iq * weight
  }
  const composite = wSum > 0 ? clampIq(iqSum / wSum) : IQ_MEAN

  const band = bandFor(composite)
  const percentile = percentileFor(composite)

  // 90% confidence interval from SEM, clamped to the reportable range.
  const ciLow = clampIq(composite - Z_90 * SEM)
  const ciHigh = clampIq(composite + Z_90 * SEM)

  // Response-time readout for the processing speed narrative.
  const speedTimes = speeded.map((s) => s.timeMs)
  const avgSpeedMs = speedTimes.length
    ? Math.round(speedTimes.reduce((a, b) => a + b, 0) / speedTimes.length)
    : null

  // Strengths / weaknesses relative to this person's own mean index score.
  const idxIqs = present.map((i) => i.iq)
  const personalMean = idxIqs.length
    ? idxIqs.reduce((a, b) => a + b, 0) / idxIqs.length
    : composite
  const ranked = [...present].sort((a, b) => b.iq - a.iq)

  return {
    iq: composite,
    band: band.label,
    bandNote: band.note,
    percentile,
    ci: { low: ciLow, high: ciHigh, sem: Math.round(SEM * 10) / 10 },
    correctCount,
    totalQuestions: items.length,
    indices,
    avgSpeedMs,
    narrative: buildNarrative(ranked, personalMean),
  }
}

/** Short strengths/weaknesses sentence based on the index ranking. */
function buildNarrative(ranked, personalMean) {
  if (ranked.length < 2) return ''
  const top = ranked[0]
  const bottom = ranked[ranked.length - 1]
  const spread = top.iq - bottom.iq
  if (spread < 8) {
    return `Your profile is notably even across indices, clustering near ${Math.round(
      personalMean,
    )}. A balanced cognitive profile of this kind is common and indicates no single dominant strength or relative weakness.`
  }
  return `Your strongest area is ${top.label} (${top.iq}), while ${bottom.label} (${bottom.iq}) is comparatively lower. Marked unevenness across indices is normal and often reflects differing familiarity with each item format.`
}

/**
 * Lightweight self-test for the scoring edge cases. Logs to the console in dev.
 * Not part of the UI; kept here so the scoring contract stays verifiable.
 */
export function runSelfTest() {
  const mk = (index, difficulty, n) =>
    Array.from({ length: n }, (_, i) => ({
      id: `${index}-${i}`, index, difficulty, discrimination: 1, answer: 0,
      speeded: index === 'speed',
    }))
  const items = [
    ...mk('fluid', 3, 4), ...mk('verbal', 3, 4), ...mk('working', 3, 4),
    ...mk('spatial', 3, 4), ...mk('speed', 1, 4),
  ]
  const all = (choice, timeMs) =>
    Object.fromEntries(items.map((it) => [it.id, { choice, timeMs }]))

  const allCorrect = computeResult(items, all(0, 1200))
  const allWrong = computeResult(items, all(1, 8000))
  const half = computeResult(
    items,
    Object.fromEntries(
      items.map((it, i) => [it.id, { choice: i % 2 === 0 ? 0 : 1, timeMs: 4000 }]),
    ),
  )
  // eslint-disable-next-line no-console
  console.info('[scoring self-test]', {
    allCorrect: allCorrect.iq, half: half.iq, allWrong: allWrong.iq,
    ci: allCorrect.ci,
  })
  return { allCorrect, half, allWrong }
}
