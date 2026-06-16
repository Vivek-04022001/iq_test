import { useState, useCallback, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useMotion, viewVariants, viewTransition } from './utils/motion.js'
import Crest from './components/Crest.jsx'
import IntroScreen from './components/IntroScreen.jsx'
import TestScreen from './components/TestScreen.jsx'
import ResultsScreen from './components/ResultsScreen.jsx'
import HistoryPanel from './components/HistoryPanel.jsx'
import KnowMoreModal from './components/KnowMoreModal.jsx'
import { buildAttempt } from './utils/selectItems.js'
import { computeResult } from './utils/scoring.js'
import { loadHistory, saveAttempt, clearHistory } from './utils/storage.js'

const VIEW = { INTRO: 'intro', TEST: 'test', RESULTS: 'results', HISTORY: 'history' }

function NavLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group relative rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
    >
      {children}
      {/* Underline that wipes in from the centre on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 bottom-1 h-px origin-center scale-x-0 bg-gradient-to-r from-accent-400 to-accent-500 transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
      />
    </button>
  )
}

export default function App() {
  const [view, setView] = useState(VIEW.INTRO)
  const [attempt, setAttempt] = useState(null)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState(() => loadHistory())
  const [knowMoreOpen, setKnowMoreOpen] = useState(false)

  const previousIq = useMemo(() => history[1]?.iq ?? null, [history])

  const startTest = useCallback(() => {
    setAttempt(buildAttempt())
    setResult(null)
    setView(VIEW.TEST)
  }, [])

  const finishTest = useCallback((items, responses) => {
    const res = computeResult(items, responses)
    saveAttempt(res)
    setHistory(loadHistory())
    setResult(res)
    setView(VIEW.RESULTS)
  }, [])

  const handleClear = useCallback(() => {
    clearHistory()
    setHistory([])
  }, [])

  const { reduced } = useMotion()
  const vVariants = viewVariants(reduced)
  const vTransition = viewTransition(reduced)

  return (
    <div className="flex min-h-screen flex-col">
      {/* ---------------- NAVBAR ---------------- */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
        {/* Faint gradient hairline gives the sticky bar a lit underglow as
            content scrolls beneath it. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-500/40 to-transparent"
        />
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <button
            onClick={() => setView(VIEW.INTRO)}
            aria-label="Return to introduction"
            className="group flex items-center gap-2.5"
          >
            <span className="transition-transform duration-300 group-hover:scale-105">
              <Crest size={32} />
            </span>
            <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-[15px] font-semibold tracking-tight text-transparent">
              The Pellworth Institute
            </span>
          </button>
          <nav className="flex items-center gap-1" aria-label="Primary">
            <NavLink onClick={() => setView(VIEW.INTRO)}>The Assessment</NavLink>
            {history.length > 0 && (
              <NavLink onClick={() => setView(VIEW.HISTORY)}>Score History</NavLink>
            )}
            <NavLink onClick={() => setKnowMoreOpen(true)}>Know More</NavLink>
          </nav>
        </div>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        {view === VIEW.INTRO ? (
          <motion.main
            key="intro"
            className="flex-1"
            variants={vVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={vTransition}
          >
            <IntroScreen
              onBegin={startTest}
              hasHistory={history.length > 0}
              onViewHistory={() => setView(VIEW.HISTORY)}
            />
          </motion.main>
        ) : (
          <motion.main
            key={view}
            className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-14"
            variants={vVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={vTransition}
          >
            {view === VIEW.TEST && attempt && (
              <TestScreen attempt={attempt} onComplete={finishTest} />
            )}
            {view === VIEW.RESULTS && result && (
              <ResultsScreen
                result={result}
                previousIq={previousIq}
                onRetake={startTest}
                onViewHistory={() => setView(VIEW.HISTORY)}
              />
            )}
            {view === VIEW.HISTORY && (
              <HistoryPanel
                history={history}
                onBack={() => setView(result ? VIEW.RESULTS : VIEW.INTRO)}
                onClear={handleClear}
              />
            )}
          </motion.main>
        )}
      </AnimatePresence>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="relative mt-auto border-t border-white/5 bg-ink-950/60">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <Crest size={30} />
              <span className="text-sm font-semibold text-zinc-200">
                The Pellworth Institute
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500">
              The Office of Cognitive Assessment maintains the Pellworth Cognitive
              Assessment, a norm-referenced screening instrument administered
              entirely within your browser.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Assessment
            </h4>
            <div className="mt-4 flex flex-col items-start gap-2">
              <button
                className="text-sm text-zinc-500 transition-colors hover:text-accent-300"
                onClick={() => setView(VIEW.INTRO)}
              >
                Overview
              </button>
              {history.length > 0 && (
                <button
                  className="text-sm text-zinc-500 transition-colors hover:text-accent-300"
                  onClick={() => setView(VIEW.HISTORY)}
                >
                  Score History
                </button>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              About
            </h4>
            <div className="mt-4 flex flex-col items-start gap-2">
              <button
                className="text-sm text-zinc-500 transition-colors hover:text-accent-300"
                onClick={() => setKnowMoreOpen(true)}
              >
                Know More
              </button>
              <p className="text-sm text-zinc-600">
                Pellworth is a fictional institute created for this assessment
                experience.
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5">
          <div className="mx-auto w-full max-w-7xl px-5 py-5 sm:px-8">
            <span className="text-xs text-zinc-600">
              © {new Date().getFullYear()} The Pellworth Institute · Office of
              Cognitive Assessment
            </span>
          </div>
        </div>
      </footer>

      <KnowMoreModal open={knowMoreOpen} onClose={() => setKnowMoreOpen(false)} />
    </div>
  )
}
