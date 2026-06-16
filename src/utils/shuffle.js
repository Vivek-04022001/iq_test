/** Fisher–Yates shuffle (returns a new array; does not mutate input). */
export function shuffle(input) {
  const arr = [...input]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Shuffle the option order of a single item while preserving the
 * correct-answer mapping. Returns a new item object.
 */
export function shuffleOptions(q) {
  const indices = shuffle(q.options.map((_, i) => i))
  return {
    ...q,
    options: indices.map((i) => q.options[i]),
    // New index of the originally-correct option after shuffling.
    answer: indices.indexOf(q.answer),
  }
}
