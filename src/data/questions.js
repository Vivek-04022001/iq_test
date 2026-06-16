/**
 * Calibrated item bank for The Pellworth Cognitive Assessment.
 *
 * The assessment is organised under a CHC-style (Cattell–Horn–Carroll) model
 * into five broad cognitive indices. Each item carries IRT-flavoured metadata
 * so that scoring can weight items by difficulty and discrimination, and so an
 * adaptive routine can select items near the test-taker's ability level.
 *
 * Item fields
 * -----------
 *   id            unique stable identifier
 *   index         one of INDEX keys (cognitive index the item loads on)
 *   difficulty    b-parameter analogue, 1 (easy) .. 5 (very hard); also the
 *                 rung used by the adaptive ladder
 *   discrimination a-parameter analogue, ~0.7 .. 1.6; how sharply the item
 *                 separates ability levels -> used as a scoring weight
 *   prompt        question text
 *   figure        optional SVG-renderable spec (see Figure.jsx)
 *   options       array of answer strings
 *   answer        index into options of the correct answer
 *   speeded       optional; if true the item also feeds the Processing Speed
 *                 index (fast, simple items answered against the clock)
 *
 * The bank is intentionally larger than any single sitting: a subset is sampled
 * per attempt (see sampleItems / adaptive selection) so retakes differ and
 * practice effects are reduced.
 */

// ---- Five CHC-style cognitive indices -------------------------------------
export const INDEX = {
  fluid: 'Fluid Reasoning',
  verbal: 'Verbal Comprehension',
  working: 'Working Memory',
  speed: 'Processing Speed',
  spatial: 'Visual-Spatial',
}

// Short descriptions surfaced in the intro / results narrative.
export const INDEX_BLURB = {
  fluid: 'Novel problem solving — matrices, series, and abstract pattern logic (Gf).',
  verbal: 'Acquired knowledge — analogies, vocabulary, and verbal reasoning (Gc).',
  working: 'Holding and manipulating information in mind — span and sequencing.',
  speed: 'Speed and accuracy on simple decisions under time pressure.',
  spatial: 'Mental rotation, visualisation, and matrix reasoning with figures.',
}

/**
 * Difficulty rung -> base point weight. Combined multiplicatively with each
 * item's discrimination so harder, more diagnostic items contribute more.
 */
export const DIFFICULTY_WEIGHT = { 1: 1.0, 2: 1.35, 3: 1.75, 4: 2.2, 5: 2.7 }

export const QUESTIONS = [
  // ================= FLUID REASONING (Gf) =================
  {
    id: 'gf-seq-1', index: 'fluid', difficulty: 1, discrimination: 0.9,
    prompt: 'Which number completes the sequence?  2, 4, 8, 16, ___',
    options: ['18', '24', '32', '20'], answer: 2,
  },
  {
    id: 'gf-fib-1', index: 'fluid', difficulty: 2, discrimination: 1.0,
    prompt: 'Find the next term:  1, 1, 2, 3, 5, 8, ___',
    options: ['11', '12', '13', '15'], answer: 2,
  },
  {
    id: 'gf-gap-1', index: 'fluid', difficulty: 2, discrimination: 1.1,
    prompt: 'Sequence:  3, 6, 11, 18, 27, ___  (consider the gaps between terms)',
    options: ['36', '38', '40', '34'], answer: 1,
  },
  {
    id: 'gf-odd-1', index: 'fluid', difficulty: 2, discrimination: 1.0,
    prompt: 'Which number does NOT belong?  2, 3, 5, 7, 9, 11',
    options: ['3', '9', '7', '11'], answer: 1,
  },
  {
    id: 'gf-syll-1', index: 'fluid', difficulty: 3, discrimination: 1.2,
    prompt: 'If every A is a B, and no B is a C, which conclusion is valid?',
    options: ['Some A is a C.', 'No A is a C.', 'All C are A.', 'Some C is a B.'],
    answer: 1,
  },
  {
    id: 'gf-syll-2', index: 'fluid', difficulty: 3, discrimination: 1.1,
    prompt: 'All scholars read Latin. Some who read Latin also read Greek. Which must be true?',
    options: [
      'All scholars read Greek.',
      'Some scholars may read Greek.',
      'No scholar reads Greek.',
      'Everyone who reads Greek is a scholar.',
    ], answer: 1,
  },
  {
    id: 'gf-seq-2', index: 'fluid', difficulty: 3, discrimination: 1.2,
    prompt: 'Find the next term:  2, 6, 12, 20, 30, ___',
    options: ['40', '42', '44', '38'], answer: 1,
  },
  {
    id: 'gf-seq-3', index: 'fluid', difficulty: 4, discrimination: 1.3,
    prompt: 'Find the next term:  1, 4, 9, 16, 25, ___',
    options: ['30', '34', '36', '49'], answer: 2,
  },
  {
    id: 'gf-seq-4', index: 'fluid', difficulty: 4, discrimination: 1.4,
    prompt: 'Find the next term:  1, 2, 6, 24, 120, ___',
    options: ['600', '720', '840', '480'], answer: 1,
  },
  {
    id: 'gf-seq-5', index: 'fluid', difficulty: 5, discrimination: 1.5,
    prompt: 'Find the next term:  2, 3, 5, 9, 17, ___  (each step adds a doubling amount)',
    options: ['31', '33', '34', '29'], answer: 1,
  },
  {
    id: 'gf-pat-1', index: 'fluid', difficulty: 5, discrimination: 1.4,
    prompt: 'If 1→1, 2→8, 3→27, 4→64, then 5→ ?',
    options: ['100', '125', '120', '150'], answer: 1,
  },

  // ================= VERBAL / CRYSTALLISED (Gc) =================
  {
    id: 'gc-ana-1', index: 'verbal', difficulty: 1, discrimination: 0.9,
    prompt: 'PHYSICIAN is to PATIENT as TUTOR is to ___',
    options: ['Lecture', 'Pupil', 'School', 'Lesson'], answer: 1,
  },
  {
    id: 'gc-odd-1', index: 'verbal', difficulty: 2, discrimination: 1.0,
    prompt: 'Choose the word that does NOT belong with the others.',
    options: ['Sonnet', 'Elegy', 'Ballad', 'Quartet'], answer: 3,
  },
  {
    id: 'gc-voc-1', index: 'verbal', difficulty: 2, discrimination: 1.1,
    prompt: 'EPHEMERAL most nearly means:',
    options: ['Everlasting', 'Fleeting', 'Spacious', 'Hidden'], answer: 1,
  },
  {
    id: 'gc-voc-2', index: 'verbal', difficulty: 2, discrimination: 1.0,
    prompt: '"The committee was sanguine about the proposal." The committee was:',
    options: ['Doubtful', 'Optimistic', 'Indifferent', 'Hostile'], answer: 1,
  },
  {
    id: 'gc-ana-2', index: 'verbal', difficulty: 3, discrimination: 1.2,
    prompt: 'OBDURATE is to YIELDING as PARSIMONIOUS is to ___',
    options: ['Frugal', 'Generous', 'Cautious', 'Wealthy'], answer: 1,
  },
  {
    id: 'gc-voc-3', index: 'verbal', difficulty: 3, discrimination: 1.1,
    prompt: 'PERFUNCTORY most nearly means:',
    options: ['Thorough', 'Cursory', 'Hostile', 'Deliberate'], answer: 1,
  },
  {
    id: 'gc-ana-3', index: 'verbal', difficulty: 3, discrimination: 1.2,
    prompt: 'AUGMENT is to DIMINISH as LAUD is to ___',
    options: ['Praise', 'Disparage', 'Announce', 'Honour'], answer: 1,
  },
  {
    id: 'gc-voc-4', index: 'verbal', difficulty: 4, discrimination: 1.3,
    prompt: 'PELLUCID most nearly means:',
    options: ['Opaque', 'Transparent', 'Forceful', 'Curved'], answer: 1,
  },
  {
    id: 'gc-voc-5', index: 'verbal', difficulty: 4, discrimination: 1.3,
    prompt: 'INCHOATE most nearly means:',
    options: ['Fully formed', 'Just begun, undeveloped', 'Harmonious', 'Repetitive'], answer: 1,
  },
  {
    id: 'gc-ana-4', index: 'verbal', difficulty: 5, discrimination: 1.4,
    prompt: 'EQUIVOCAL is to CLEAR as APOCRYPHAL is to ___',
    options: ['False', 'Authentic', 'Ancient', 'Sacred'], answer: 1,
  },

  // ================= WORKING MEMORY =================
  // Span/sequence items: the stimulus is held in the prompt; the task is to
  // reconstruct or transform it. (No external display needed; these read as
  // "reverse / reorder / arithmetic-on-held-values" tasks.)
  {
    id: 'wm-rev-1', index: 'working', difficulty: 1, discrimination: 0.9,
    prompt: 'Read this digit string, then choose it in REVERSE order:  4 7 2',
    options: ['2 7 4', '4 7 2', '7 2 4', '2 4 7'], answer: 0,
  },
  {
    id: 'wm-rev-2', index: 'working', difficulty: 2, discrimination: 1.0,
    prompt: 'Choose this string in REVERSE order:  3 9 1 6',
    options: ['6 1 9 3', '6 9 1 3', '3 1 9 6', '6 1 3 9'], answer: 0,
  },
  {
    id: 'wm-sort-1', index: 'working', difficulty: 2, discrimination: 1.1,
    prompt: 'Sort these into ascending order, then pick the result:  5 2 8 1',
    options: ['1 2 5 8', '1 2 8 5', '2 1 5 8', '1 5 2 8'], answer: 0,
  },
  {
    id: 'wm-rev-3', index: 'working', difficulty: 3, discrimination: 1.2,
    prompt: 'Choose this string in REVERSE order:  8 1 5 9 2',
    options: ['2 9 5 1 8', '2 9 1 5 8', '8 2 9 5 1', '2 5 9 1 8'], answer: 0,
  },
  {
    id: 'wm-op-1', index: 'working', difficulty: 3, discrimination: 1.2,
    prompt: 'Hold 14. Add 9, then subtract 6, then add 3. What is the result?',
    options: ['18', '20', '17', '22'], answer: 1,
  },
  {
    id: 'wm-sort-2', index: 'working', difficulty: 4, discrimination: 1.3,
    prompt: 'Sort into DESCENDING order, then pick the result:  6 2 9 4 7',
    options: ['9 7 6 4 2', '9 6 7 4 2', '9 7 4 6 2', '7 9 6 4 2'], answer: 0,
  },
  {
    id: 'wm-op-2', index: 'working', difficulty: 4, discrimination: 1.3,
    prompt: 'Hold the numbers 7 and 4. Multiply them, then subtract the smaller original number. Result?',
    options: ['24', '21', '28', '25'], answer: 0,
  },
  {
    id: 'wm-rev-4', index: 'working', difficulty: 5, discrimination: 1.4,
    prompt: 'Choose this string in REVERSE order:  3 7 1 9 4 6',
    options: ['6 4 9 1 7 3', '6 4 1 9 7 3', '6 9 4 1 7 3', '3 6 4 9 1 7'], answer: 0,
  },

  // ================= PROCESSING SPEED =================
  // Deliberately easy; accuracy is near-ceiling so the index is driven mostly
  // by RESPONSE TIME (see scoring.js). Tagged speeded:true.
  {
    id: 'ps-cmp-1', index: 'speed', difficulty: 1, discrimination: 0.8, speeded: true,
    prompt: 'Quickly: which is largest?',
    options: ['47', '74', '17', '71'], answer: 1,
  },
  {
    id: 'ps-cmp-2', index: 'speed', difficulty: 1, discrimination: 0.8, speeded: true,
    prompt: 'Quickly: which is smallest?',
    options: ['38', '83', '33', '88'], answer: 2,
  },
  {
    id: 'ps-sum-1', index: 'speed', difficulty: 1, discrimination: 0.8, speeded: true,
    prompt: 'Quickly:  6 + 7 = ?',
    options: ['12', '13', '14', '11'], answer: 1,
  },
  {
    id: 'ps-sum-2', index: 'speed', difficulty: 1, discrimination: 0.8, speeded: true,
    prompt: 'Quickly:  9 + 8 = ?',
    options: ['16', '17', '18', '15'], answer: 1,
  },
  {
    id: 'ps-match-1', index: 'speed', difficulty: 1, discrimination: 0.8, speeded: true,
    prompt: 'Quickly: which pair is IDENTICAL?',
    options: ['ABCD / ABDC', 'XYZ / XYZ', '1234 / 1243', 'KLM / KML'], answer: 1,
  },
  {
    id: 'ps-cmp-3', index: 'speed', difficulty: 2, discrimination: 0.9, speeded: true,
    prompt: 'Quickly: which is largest?',
    options: ['0.9', '0.19', '0.91', '0.099'], answer: 2,
  },
  {
    id: 'ps-sum-3', index: 'speed', difficulty: 2, discrimination: 0.9, speeded: true,
    prompt: 'Quickly:  13 + 19 = ?',
    options: ['31', '32', '33', '29'], answer: 1,
  },
  {
    id: 'ps-odd-1', index: 'speed', difficulty: 2, discrimination: 0.9, speeded: true,
    prompt: 'Quickly: which is the only ODD number?',
    options: ['24', '36', '47', '50'], answer: 2,
  },

  // ================= VISUAL-SPATIAL =================
  {
    id: 'vs-rot-1', index: 'spatial', difficulty: 1, discrimination: 0.9,
    prompt: 'A square is rotated 90° clockwise four times. Its final orientation relative to the start is:',
    options: ['Mirrored', 'Identical to start', 'Rotated 90°', 'Rotated 180°'], answer: 1,
  },
  {
    id: 'vs-dots-1', index: 'spatial', difficulty: 2, discrimination: 1.0,
    figure: { type: 'dots-progression' },
    prompt: 'In the matrix above the dot count increases by a fixed step. How many dots belong in the missing cell?',
    options: ['4', '5', '6', '7'], answer: 1,
  },
  {
    id: 'vs-arrow-1', index: 'spatial', difficulty: 2, discrimination: 1.0,
    figure: { type: 'rotation' },
    prompt: 'The arrow rotates by an equal angle each step. Which way should the final (missing) arrow point?',
    options: ['Up', 'Right', 'Down', 'Left'], answer: 2,
  },
  {
    id: 'vs-shade-1', index: 'spatial', difficulty: 3, discrimination: 1.1,
    figure: { type: 'shading' },
    prompt: 'The shaded region advances one cell clockwise each step. Which cell is shaded in the final figure?',
    options: ['Top-left', 'Top-right', 'Bottom-right', 'Bottom-left'], answer: 2,
  },
  {
    id: 'vs-cube-1', index: 'spatial', difficulty: 3, discrimination: 1.2,
    prompt: 'A cube is painted on all faces, then cut into 27 equal smaller cubes. How many have paint on exactly two faces?',
    options: ['8', '12', '6', '4'], answer: 1,
  },
  {
    id: 'vs-grow-1', index: 'spatial', difficulty: 3, discrimination: 1.1,
    figure: { type: 'size-progression' },
    prompt: 'The inner square grows by a fixed amount each cell. What size belongs in the missing cell?',
    options: ['Smaller than cell 3', 'One step larger than cell 3', 'Same as cell 1', 'Empty'], answer: 1,
  },
  {
    id: 'vs-cube-2', index: 'spatial', difficulty: 4, discrimination: 1.3,
    prompt: 'In that same painted 3×3×3 cube, how many of the 27 small cubes have NO paint at all?',
    options: ['0', '1', '6', '8'], answer: 1,
  },
  {
    id: 'vs-fold-1', index: 'spatial', difficulty: 4, discrimination: 1.3,
    prompt: 'A flat cross of 6 squares is folded into a cube. Two squares on opposite arms of the cross become:',
    options: ['Adjacent faces', 'Opposite faces', 'The same face', 'Edges only'], answer: 1,
  },
  {
    id: 'vs-rot-2', index: 'spatial', difficulty: 5, discrimination: 1.4,
    prompt: 'A shape is rotated 90° clockwise, then reflected across a vertical axis. This is equivalent to a single:',
    options: [
      'Reflection across a horizontal axis',
      'Reflection across a diagonal axis',
      '180° rotation',
      '90° counter-clockwise rotation',
    ], answer: 1,
  },
]

// Convenience: items grouped by index (used by the adaptive selector).
export const ITEMS_BY_INDEX = Object.keys(INDEX).reduce((acc, key) => {
  acc[key] = QUESTIONS.filter((q) => q.index === key)
  return acc
}, {})
