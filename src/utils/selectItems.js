/**
 * Per-attempt item selection and a lightweight adaptive ladder.
 *
 * Two concerns live here:
 *
 * 1. SAMPLING (all indices): from the larger bank we draw a fixed number of
 *    items per index, with option order shuffled. Random sampling means
 *    retakes differ, which reduces practice/memorisation effects.
 *
 * 2. ADAPTIVE DIFFICULTY (Fluid Reasoning only — simplified CAT):
 *    Rather than a single random draw, the Fluid items are delivered through a
 *    difficulty "ladder". The engine starts at a medium rung and, after each
 *    answer, steps the rung up on a correct response and down on an incorrect
 *    one — homing in on the test-taker's level with fewer items. This is a
 *    principled heuristic stand-in for full IRT/maximum-likelihood ability
 *    estimation, which would be overkill for a brief screening instrument.
 */

import { INDEX, ITEMS_BY_INDEX } from '../data/questions.js'
import { shuffle, shuffleOptions } from './shuffle.js'

// How many items to serve per index in a single sitting.
export const ITEMS_PER_INDEX = {
  fluid: 5,
  verbal: 4,
  working: 4,
  speed: 5,
  spatial: 4,
}

export const START_RUNG = 3 // medium difficulty entry point for adaptive index
const MIN_RUNG = 1
const MAX_RUNG = 5

/**
 * Sample a fixed count of items from a pool, preferring spread across the
 * difficulty range, then shuffle option order on each.
 */
function sampleStatic(pool, count) {
  const picked = shuffle(pool).slice(0, count)
  return picked.map(shuffleOptions)
}

/**
 * Pick the nearest available item to a target difficulty rung from a pool,
 * excluding already-used ids. Falls back to the closest rung that still has
 * items. Returns null if the pool is exhausted.
 */
function pickNearRung(pool, targetRung, usedIds) {
  const available = pool.filter((q) => !usedIds.has(q.id))
  if (available.length === 0) return null
  available.sort((a, b) => {
    const da = Math.abs(a.difficulty - targetRung)
    const db = Math.abs(b.difficulty - targetRung)
    if (da !== db) return da - db
    return Math.random() - 0.5 // jitter among equally-close items
  })
  return available[0]
}

/**
 * Build a complete attempt.
 *
 * For non-adaptive indices we pre-select all items up front. For the adaptive
 * Fluid index we cannot know the full set in advance (it depends on responses),
 * so we emit a generator-style plan: the TestScreen requests the next Fluid
 * item by calling `nextFluidItem(correctSoFar)`.
 *
 * Returned shape:
 *   {
 *     fixed:        [{ ...item, options, answer }]  // verbal/working/speed/spatial, shuffled
 *     adaptive:     { index: 'fluid', count, next(prevWasCorrect) }
 *     order:        ['fluid','verbal',...]          // index presentation order
 *   }
 */
export function buildAttempt() {
  // ---- Fixed (non-adaptive) indices ----
  const fixed = []
  for (const key of Object.keys(INDEX)) {
    if (key === 'fluid') continue
    fixed.push(...sampleStatic(ITEMS_BY_INDEX[key], ITEMS_PER_INDEX[key]))
  }

  // ---- Adaptive Fluid ladder ----
  const fluidPool = ITEMS_BY_INDEX.fluid
  const fluidCount = Math.min(ITEMS_PER_INDEX.fluid, fluidPool.length)
  const usedFluid = new Set()
  let rung = START_RUNG

  /**
   * Return the next Fluid item, adjusting the rung from the previous result.
   * @param {boolean|null} prevWasCorrect  result of the prior Fluid item
   *        (null for the very first item).
   */
  function nextFluidItem(prevWasCorrect) {
    if (prevWasCorrect === true) rung = Math.min(MAX_RUNG, rung + 1)
    else if (prevWasCorrect === false) rung = Math.max(MIN_RUNG, rung - 1)

    const item = pickNearRung(fluidPool, rung, usedFluid)
    if (!item) return null
    usedFluid.add(item.id)
    return shuffleOptions(item)
  }

  return {
    fixed: shuffle(fixed), // interleave the fixed indices for variety
    adaptive: { index: 'fluid', count: fluidCount, next: nextFluidItem },
    order: ['fluid', ...Object.keys(INDEX).filter((k) => k !== 'fluid')],
  }
}
