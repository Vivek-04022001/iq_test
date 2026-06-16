import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import QuestionCard from './QuestionCard.jsx'
import ShimmerButton from './ui/ShimmerButton.jsx'
import PrimaryButton from './ui/PrimaryButton.jsx'
import { INDEX } from '../data/questions.js'
import { useMotion, cardVariants, cardTransition } from '../utils/motion.js'

const SECONDS_PER_ITEM = 50

/**
 * Drives a single sitting.
 *
 * Item flow:
 *   1. ADAPTIVE BLOCK — Fluid Reasoning items, requested one at a time from
 *      the attempt's `adaptive.next(prevWasCorrect)` generator. Because the
 *      next item depends on the running result, answers in this block are
 *      committed on advance and not re-editable (this keeps the difficulty
 *      ladder coherent).
 *   2. FIXED BLOCK — the pre-sampled items for the other four indices, freely
 *      navigable (Previous/Next/jump).
 *
 * Per-item response time is captured (ms from item display to first/last
 * selection) and passed to scoring so the Processing Speed index reflects
 * latency, not just accuracy.
 */
export default function TestScreen({ attempt, onComplete }) {
  // The list of items actually served, built up as the adaptive block unfolds.
  const [served, setServed] = useState(() => {
    const first = attempt.adaptive.next(null) // first Fluid item at medium rung
    return first ? [first] : []
  })
  const [current, setCurrent] = useState(0)
  // responses: itemId -> { choice, timeMs }
  const [responses, setResponses] = useState({})
  const [remaining, setRemaining] = useState(
    (attempt.adaptive.count + attempt.fixed.length) * SECONDS_PER_ITEM,
  )

  const adaptiveCount = attempt.adaptive.count
  const total = adaptiveCount + attempt.fixed.length

  const responsesRef = useRef(responses)
  responsesRef.current = responses
  const servedRef = useRef(served)
  servedRef.current = served

  // Timestamp when the current item was first shown (for latency capture).
  const shownAtRef = useRef(Date.now())
  useEffect(() => {
    shownAtRef.current = Date.now()
  }, [current])

  const finish = useCallback(() => {
    // Combine adaptive-served items with fixed items for scoring.
    const items = [...servedRef.current, ...attempt.fixed]
    onComplete(items, responsesRef.current)
  }, [attempt.fixed, onComplete])

  // Whole-assessment countdown; auto-submits on expiry.
  useEffect(() => {
    if (remaining <= 0) {
      finish()
      return
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [remaining, finish])

  const inAdaptiveBlock = current < adaptiveCount
  const q = current < served.length ? served[current] : attempt.fixed[current - served.length]

  const answeredCount = Object.keys(responses).length
  const progress = Math.round((answeredCount / total) * 100)

  const select = (optIndex) => {
    const timeMs = Date.now() - shownAtRef.current
    setResponses((prev) => ({ ...prev, [q.id]: { choice: optIndex, timeMs } }))
  }

  // Advancing out of an adaptive item triggers selection of the next Fluid item.
  const goNext = () => {
    if (inAdaptiveBlock && current === served.length - 1 && served.length < adaptiveCount) {
      const wasCorrect = responses[q.id]?.choice === q.answer
      const nextItem = attempt.adaptive.next(wasCorrect)
      if (nextItem) setServed((prev) => [...prev, nextItem])
    }
    setCurrent((c) => Math.min(total - 1, c + 1))
  }

  // Back-navigation is only allowed within the freely-navigable fixed block.
  const canGoPrev = !inAdaptiveBlock && current > adaptiveCount
  const goPrev = () => {
    if (canGoPrev) setCurrent((c) => Math.max(adaptiveCount, c - 1))
  }

  const isLast = current === total - 1
  const mustAnswerToProceed = inAdaptiveBlock && responses[q?.id] == null

  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')
  const lowTime = remaining <= 60

  const { reduced } = useMotion()
  const cVariants = cardVariants(reduced)
  const cTransition = cardTransition(reduced)

  if (!q) return null

  return (
    <section className="flex flex-col gap-6">
      <header className="glass p-4 sm:p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-400">
            <span className="font-semibold text-zinc-200">{answeredCount}</span> of{' '}
            {total} answered
            <span className="text-accent-300/80"> · {INDEX[q.index]}</span>
          </span>
          <span
            className={[
              'rounded-lg border px-2.5 py-1 font-mono text-sm tabular-nums transition-colors',
              lowTime
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                : 'border-white/10 bg-white/[0.03] text-zinc-300',
            ].join(' ')}
            aria-live="polite"
          >
            {mm}:{ss}
          </span>
        </div>
        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: reduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </header>

      {/* Each item slides through; mode="wait" keeps one card on screen at a
          time so the layout never jumps during the cross-transition. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={q.id}
          variants={cVariants}
          initial="enter"
          animate="center"
          exit="leave"
          transition={cTransition}
        >
          <QuestionCard
            question={q}
            index={current}
            total={total}
            selected={responses[q.id]?.choice ?? null}
            onSelect={select}
          />
        </motion.div>
      </AnimatePresence>

      <nav className="flex items-center justify-between gap-4">
        <ShimmerButton onClick={goPrev} disabled={!canGoPrev}>
          Previous
        </ShimmerButton>

        {!isLast ? (
          <PrimaryButton
            onClick={goNext}
            disabled={mustAnswerToProceed}
            title={mustAnswerToProceed ? 'Select an answer to continue' : undefined}
          >
            Next
          </PrimaryButton>
        ) : (
          <PrimaryButton
            onClick={finish}
            className="from-accent-500 via-accent-600 to-fuchsia-600"
          >
            Submit Assessment
          </PrimaryButton>
        )}
      </nav>

      {/* Item dots only span the freely-navigable fixed block; the adaptive
          block is sequential by design and rendered as a simple step count. */}
      {inAdaptiveBlock ? (
        <p className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-center text-xs leading-relaxed text-zinc-500">
          Adaptive section · item {current + 1} of {adaptiveCount}. Difficulty
          adjusts to your responses; earlier items in this section cannot be revisited.
        </p>
      ) : (
        <ol className="flex flex-wrap justify-center gap-2" aria-label="Item navigation">
          {attempt.fixed.map((qq, i) => {
            const idx = adaptiveCount + i
            const isCurrent = idx === current
            const isAnswered = responses[qq.id] != null
            return (
              <li key={qq.id}>
                <button
                  className={[
                    'flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium transition-colors',
                    isCurrent
                      ? 'border-accent-400 bg-accent-500/20 text-white shadow-glow'
                      : isAnswered
                        ? 'border-accent-400/30 bg-accent-500/10 text-accent-200'
                        : 'border-white/10 bg-white/[0.02] text-zinc-500 hover:border-white/20 hover:text-zinc-300',
                  ].join(' ')}
                  aria-label={`Go to item ${idx + 1}${isAnswered ? ', answered' : ''}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => setCurrent(idx)}
                >
                  {idx + 1}
                </button>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
