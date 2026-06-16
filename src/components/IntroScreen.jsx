import { motion } from 'framer-motion'
import Crest from './Crest.jsx'
import HeroArt from './HeroArt.jsx'
import IndexIcon from './IndexIcon.jsx'
import Spotlight from './ui/Spotlight.jsx'
import BackgroundBeams from './ui/BackgroundBeams.jsx'
import GlowCard from './ui/GlowCard.jsx'
import MovingBorderButton from './ui/MovingBorderButton.jsx'
import ShimmerButton from './ui/ShimmerButton.jsx'
import TextGenerateEffect from './ui/TextGenerateEffect.jsx'
import { INDEX, INDEX_BLURB } from '../data/questions.js'
import { ITEMS_PER_INDEX } from '../utils/selectItems.js'
import { useMotion, containerVariants, childVariants } from '../utils/motion.js'

const TOTAL_ITEMS = Object.values(ITEMS_PER_INDEX).reduce((a, b) => a + b, 0)

const PROOF = [
  { num: TOTAL_ITEMS, label: 'Calibrated items' },
  { num: '5', label: 'Cognitive indices' },
  { num: '100 ± 15', label: 'Norm-referenced scale' },
  { num: '90%', label: 'Confidence interval reported' },
]

const METHOD = [
  {
    step: '01',
    title: 'Adaptive item selection',
    body: 'The fluid-reasoning section advances along a difficulty ladder, presenting items near your demonstrated ability so the measurement concentrates where it is most informative.',
  },
  {
    step: '02',
    title: 'Difficulty-weighted scoring',
    body: 'Each item carries difficulty and discrimination parameters. Harder, more diagnostic items contribute more to the raw score than routine ones.',
  },
  {
    step: '03',
    title: 'Norm-referenced conversion',
    body: 'The weighted raw score is mapped onto the conventional scale — a mean of 100 and a standard deviation of 15 — and expressed as a percentile against a reference distribution.',
  },
  {
    step: '04',
    title: 'Confidence interval',
    body: 'Every result is reported with a 90% confidence interval reflecting the standard error of measurement, so the estimate is read as a band rather than a single point.',
  },
]

export default function IntroScreen({ onBegin, hasHistory, onViewHistory }) {
  const { reduced } = useMotion()
  const container = containerVariants(reduced)
  const child = childVariants(reduced)

  const reveal = {
    variants: container,
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: true, amount: 0.25 },
  }

  return (
    <div className="overflow-hidden">
      {/* ---------------- HERO ---------------- */}
      <section className="relative isolate flex min-h-[88vh] items-center">
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#818cf8" />
        <BackgroundBeams />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.span
              variants={child}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium tracking-wide text-accent-300 backdrop-blur-xl"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400 shadow-[0_0_8px_2px_rgba(129,140,248,0.7)]" />
              Office of Cognitive Assessment
            </motion.span>

            <motion.h1
              variants={child}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="text-gradient">The Pellworth</span>
              <br />
              <span className="text-gradient-accent">Cognitive Assessment</span>
            </motion.h1>

            <motion.p
              variants={child}
              className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400"
            >
              <TextGenerateEffect
                words="A structured, norm-referenced measure of general cognitive ability, organised under a five-index model and reported on the conventional scale."
                delay={0.4}
              />
            </motion.p>

            <motion.div variants={child} className="mt-9 flex flex-wrap items-center gap-4">
              <MovingBorderButton onClick={onBegin}>Begin Assessment</MovingBorderButton>
              {hasHistory && (
                <ShimmerButton onClick={onViewHistory}>View Score History</ShimmerButton>
              )}
            </motion.div>

            <motion.ul
              variants={child}
              className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-500"
            >
              <li>
                <strong className="text-zinc-200">{TOTAL_ITEMS}</strong> items
              </li>
              <li>
                <strong className="text-zinc-200">~15</strong> minutes
              </li>
              <li>
                <strong className="text-zinc-200">5</strong> indices
              </li>
            </motion.ul>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-md"
            initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reduced ? 0 : 0.7,
              ease: [0.16, 1, 0.3, 1],
              delay: reduced ? 0 : 0.15,
            }}
          >
            <div className="absolute -inset-6 rounded-3xl bg-accent-500/10 blur-3xl" aria-hidden="true" />
            <div className="glass relative p-6 shadow-glow-soft">
              <HeroArt />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- WHAT IT MEASURES ---------------- */}
      <motion.section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8" {...reveal}>
        <motion.header className="mx-auto max-w-2xl text-center" variants={child}>
          <p className="kicker">The Model</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What the assessment measures
          </h2>
          <p className="mt-4 text-zinc-400">
            Items are distributed across five broad indices drawn from the
            Cattell–Horn–Carroll framework of cognitive abilities.
          </p>
        </motion.header>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.keys(INDEX).map((k) => (
            <motion.div key={k} variants={child}>
              <GlowCard className="h-full p-6">
                <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-accent-500/10 p-3 text-accent-300">
                  <IndexIcon index={k} />
                </div>
                <h3 className="text-lg font-semibold text-white">{INDEX[k]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {INDEX_BLURB[k]}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ---------------- METHODOLOGY ---------------- */}
      <motion.section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8" {...reveal}>
        <motion.header className="mx-auto max-w-2xl text-center" variants={child}>
          <p className="kicker">Methodology</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How a score is produced
          </h2>
          <p className="mt-4 text-zinc-400">
            The instrument is transparent by design. Each result is the product
            of four deliberate steps.
          </p>
        </motion.header>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2">
          {METHOD.map((m) => (
            <motion.li key={m.step} variants={child}>
              <GlowCard as="div" className="flex h-full gap-5 p-6">
                <span className="bg-gradient-to-b from-accent-300 to-accent-600 bg-clip-text text-3xl font-extrabold tabular-nums text-transparent">
                  {m.step}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-white">{m.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {m.body}
                  </p>
                </div>
              </GlowCard>
            </motion.li>
          ))}
        </ol>
      </motion.section>

      {/* ---------------- PROOF BAND ---------------- */}
      <motion.section className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8" {...reveal}>
        <div className="glass grid grid-cols-2 gap-px overflow-hidden bg-white/[0.06] lg:grid-cols-4">
          {PROOF.map((p) => (
            <motion.div
              key={p.label}
              variants={child}
              className="flex flex-col items-center gap-1 bg-ink-950/80 px-6 py-8 text-center"
            >
              <span className="bg-gradient-to-r from-accent-300 to-accent-500 bg-clip-text text-3xl font-bold text-transparent">
                {p.num}
              </span>
              <span className="text-xs uppercase tracking-wider text-zinc-500">
                {p.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ---------------- CTA ---------------- */}
      <motion.section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8" {...reveal}>
        <motion.div
          variants={child}
          className="glass relative overflow-hidden px-6 py-16 text-center"
        >
          <div
            className="pointer-events-none absolute inset-x-0 -top-1/2 mx-auto h-[400px] w-[600px] rounded-full bg-accent-500/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <Crest size={56} />
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Sit the assessment
            </h2>
            <p className="mt-4 text-zinc-400">
              Work without interruption and select the single best answer for each
              item. The fluid-reasoning section adapts to your responses; remaining
              sections may be revisited before submitting. Speeded items are timed.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <MovingBorderButton onClick={onBegin}>Begin Assessment</MovingBorderButton>
              {hasHistory && (
                <ShimmerButton onClick={onViewHistory}>View Score History</ShimmerButton>
              )}
            </div>
          </div>
        </motion.div>
      </motion.section>
    </div>
  )
}
