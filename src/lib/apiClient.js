/**
 * Thin client for the IQ test backend (server/). Optional: the SPA still works
 * fully offline with localStorage. Point VITE_API_URL at the running API to
 * additionally persist attempts server-side and read aggregate stats.
 *
 *   // .env (frontend)
 *   VITE_API_URL=http://localhost:4000
 *
 * All calls fail soft: if the API is unreachable, they resolve to null rather
 * than throwing, so the offline experience is never broken.
 */
const BASE = import.meta.env?.VITE_API_URL || ''

async function request(path, { method = 'GET', body, token } = {}) {
  if (!BASE) return null
  try {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (!res.ok) return null
    if (res.status === 204) return true
    return await res.json()
  } catch {
    return null
  }
}

/** True when a backend base URL is configured. */
export const apiEnabled = Boolean(BASE)

/** POST a completed attempt (the object returned by saveAttempt / computeResult). */
export function submitResult(result) {
  return request('/api/results', { method: 'POST', body: result })
}

/** Fetch public aggregate stats + leaderboard. */
export function fetchStats() {
  return request('/api/stats')
}

/** Fetch the active question bank from the server (answers stripped). */
export function fetchQuestions(index) {
  const q = index ? `?index=${encodeURIComponent(index)}` : ''
  return request(`/api/questions${q}`)
}
