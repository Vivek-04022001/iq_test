import { motion, AnimatePresence } from 'framer-motion'
import Figure from './Figure.jsx'
import GlowCard from './ui/GlowCard.jsx'
import { useMotion, optionHover } from '../utils/motion.js'

const LETTERS = ['A', 'B', 'C', 'D', 'E']

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function QuestionCard({ question, index, total, selected, onSelect }) {
  const { reduced } = useMotion()
  const optHover = optionHover(reduced)

  return (
    <GlowCard as="div" className="p-6 sm:p-8">
      <div className="mb-4">
        <span className="text-xs font-medium uppercase tracking-wider text-accent-300/80">
          Item {index + 1} <span className="text-zinc-600">of {total}</span>
        </span>
      </div>

      <h2 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
        {question.prompt}
      </h2>

      {question.figure && <Figure spec={question.figure} />}

      <fieldset className="mt-6 flex flex-col gap-3">
        <legend className="sr-only">Answer choices</legend>
        {question.options.map((opt, i) => {
          const id = `${question.id}-opt-${i}`
          const isSelected = selected === i
          return (
            <motion.label
              key={id}
              htmlFor={id}
              {...optHover}
              className={[
                'group flex cursor-pointer items-center gap-4 rounded-xl border px-4 py-3.5 transition-all duration-200',
                isSelected
                  ? 'border-accent-400/60 bg-accent-500/10 shadow-glow'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]',
              ].join(' ')}
            >
              <input
                type="radio"
                id={id}
                name={question.id}
                checked={isSelected}
                onChange={() => onSelect(i)}
                className="sr-only"
              />
              <span
                className={[
                  'relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border text-sm font-semibold transition-colors',
                  isSelected
                    ? 'border-accent-400 bg-accent-500 text-white'
                    : 'border-white/15 bg-white/[0.03] text-zinc-400 group-hover:text-zinc-200',
                ].join(' ')}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isSelected ? (
                    <motion.span
                      key="check"
                      initial={reduced ? false : { scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={reduced ? undefined : { scale: 0.5, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className="flex items-center justify-center"
                    >
                      <CheckIcon />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="letter"
                      initial={reduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.15 }}
                    >
                      {LETTERS[i]}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span className={isSelected ? 'text-white' : 'text-zinc-300'}>{opt}</span>
            </motion.label>
          )
        })}
      </fieldset>
    </GlowCard>
  )
}
