/**
 * Centralised, versioned localStorage access for attempt history.
 *
 * The schema was bumped to v2 when the assessment moved to a multi-index model
 * (composite + five index scores + confidence interval). Old v1 records had a
 * flat shape with no `indices`; they are intentionally ignored on read so the
 * history view never renders half-populated rows. (v1 data is left in place
 * under its own key rather than deleted, in case a user downgrades.)
 *
 * All reads/writes are wrapped in try/catch so a disabled or corrupted store
 * degrades gracefully (the app behaves as if no history exists).
 */

const HISTORY_KEY = 'iqtest:history:v2'
const MAX_ENTRIES = 50

function safeParse(raw) {
  try {
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export function loadHistory() {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    return safeParse(raw).filter(
      (e) =>
        e &&
        typeof e.iq === 'number' &&
        typeof e.date === 'string' &&
        e.indices && typeof e.indices === 'object',
    )
  } catch {
    return []
  }
}

export function saveAttempt(result) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: new Date().toISOString(),
    iq: result.iq,
    band: result.band,
    percentile: result.percentile,
    ci: result.ci,
    correctCount: result.correctCount,
    totalQuestions: result.totalQuestions,
    avgSpeedMs: result.avgSpeedMs ?? null,
    // Compact per-index breakdown for history detail + index trends.
    indices: Object.fromEntries(
      Object.entries(result.indices).map(([k, v]) => [
        k,
        { iq: v.iq, correct: v.correct, total: v.total, label: v.label },
      ]),
    ),
  }
  try {
    const next = [entry, ...loadHistory()].slice(0, MAX_ENTRIES)
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
  } catch {
    /* storage unavailable — attempt is still shown for the current session */
  }
  return entry
}

export function clearHistory() {
  try {
    window.localStorage.removeItem(HISTORY_KEY)
  } catch {
    /* no-op */
  }
}
