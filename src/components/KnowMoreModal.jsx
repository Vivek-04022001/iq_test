import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import PrimaryButton from './ui/PrimaryButton.jsx'

export default function KnowMoreModal({ open, onClose }) {
  const reduced = useReducedMotion() === true
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // Simple focus trap within the dialog.
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 p-4 backdrop-blur-sm"
          onMouseDown={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
        >
          <motion.div
            className="glass relative w-full max-w-lg p-6 shadow-glow-soft sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="km-title"
            ref={dialogRef}
            onMouseDown={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 12, scale: reduced ? 1 : 0.98 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
        <header className="mb-4 flex items-start justify-between gap-4">
          <h2 id="km-title" className="text-xl font-bold text-white">
            About This Assessment
          </h2>
          <button
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-lg text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
            onClick={onClose}
            aria-label="Close"
            ref={closeRef}
          >
            ×
          </button>
        </header>

        <div className="flex flex-col gap-4 text-sm leading-relaxed text-zinc-400">
          <p>
            The Pellworth Cognitive Assessment is a brief, self-administered
            screening instrument. It estimates ability across five indices under
            a CHC-style (Cattell–Horn–Carroll) model — fluid reasoning, verbal
            comprehension, working memory, processing speed, and visual-spatial
            ability — and combines them into a Full Scale composite. Scores are
            norm-referenced to the conventional scale (mean 100, standard
            deviation 15), reported with a 90% confidence interval reflecting the
            standard error of measurement, and computed entirely within your
            browser.
          </p>
          <p>
            Because it is short, unsupervised, and not professionally normed on a
            representative sample, it is best understood as an indicative measure
            rather than a definitive one. It is not a substitute for a clinically
            administered, professionally normed intelligence test (such as the
            Wechsler or Stanford–Binet scales), and its results should not be
            used for diagnostic, educational placement, or employment decisions.
          </p>
          <p>
            The Pellworth Institute is a fictional name used for this exercise
            and is not affiliated with any real university or testing body. Your
            results are stored only on this device and are never transmitted
            anywhere.
          </p>
        </div>

            <footer className="mt-6 flex justify-end">
              <PrimaryButton className="px-6 py-2.5" onClick={onClose}>
                Understood
              </PrimaryButton>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
