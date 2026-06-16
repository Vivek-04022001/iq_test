import { useEffect } from 'react'
import { motion, stagger, useAnimate, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils.js'

/**
 * Aceternity "Text Generate Effect" — words fade + un-blur in sequence. Under
 * reduced motion the full text is shown immediately with no per-word animation.
 */
export default function TextGenerateEffect({ words, className, delay = 0 }) {
  const [scope, animate] = useAnimate()
  const reduced = useReducedMotion() === true
  const wordList = words.split(' ')

  useEffect(() => {
    if (reduced) return
    animate(
      'span',
      { opacity: 1, filter: 'blur(0px)' },
      { duration: 0.5, delay: stagger(0.08, { startDelay: delay }) },
    )
  }, [animate, reduced, delay])

  return (
    <span ref={scope} className={cn('inline', className)}>
      {wordList.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block"
          style={
            reduced
              ? undefined
              : { opacity: 0, filter: 'blur(8px)' }
          }
        >
          {word}
          {i < wordList.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </span>
  )
}
