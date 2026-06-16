/**
 * Original, restrained line-style SVG icons for each cognitive index.
 * Drawn on a 48x48 grid, navy strokes with gold accents, to match the crest.
 * No external icon library — each glyph is hand-built.
 */

const STROKE = '#c7d2fe'
const ACCENT = '#a78bfa'

function Frame({ children, label }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      role="img"
      aria-label={label}
      fill="none"
      stroke={STROKE}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

// Fluid Reasoning — a 3x3 matrix with one inferred cell highlighted (Raven motif).
function Fluid() {
  return (
    <Frame label="Fluid reasoning">
      <rect x="8" y="8" width="32" height="32" rx="2" />
      <line x1="8" y1="18.7" x2="40" y2="18.7" />
      <line x1="8" y1="29.3" x2="40" y2="29.3" />
      <line x1="18.7" y1="8" x2="18.7" y2="40" />
      <line x1="29.3" y1="8" x2="29.3" y2="40" />
      <circle cx="13.3" cy="13.3" r="2.2" fill={STROKE} stroke="none" />
      <circle cx="24" cy="24" r="2.2" fill={STROKE} stroke="none" />
      <rect x="32" y="32.5" width="4" height="4" rx="0.8" fill={ACCENT} stroke="none" />
      <path d="M33 33.5 l3 3 M36 33.5 l-3 3" stroke={ACCENT} strokeWidth="1.2" />
    </Frame>
  )
}

// Verbal Comprehension — an open book / page with a serif initial.
function Verbal() {
  return (
    <Frame label="Verbal comprehension">
      <path d="M24 12 C20 9 13 9 9 11 V37 C13 35 20 35 24 38" />
      <path d="M24 12 C28 9 35 9 39 11 V37 C35 35 28 35 24 38" />
      <line x1="24" y1="12" x2="24" y2="38" stroke={ACCENT} />
      <path d="M13 17 h6 M13 22 h6 M29 17 h6 M29 22 h6" strokeWidth="1.2" opacity="0.8" />
    </Frame>
  )
}

// Working Memory — stacked register / nodes with a retention loop.
function Working() {
  return (
    <Frame label="Working memory">
      <rect x="10" y="10" width="28" height="7" rx="1.5" />
      <rect x="10" y="20.5" width="28" height="7" rx="1.5" />
      <rect x="10" y="31" width="28" height="7" rx="1.5" />
      <circle cx="14.5" cy="13.5" r="1.4" fill={ACCENT} stroke="none" />
      <circle cx="14.5" cy="24" r="1.4" fill={ACCENT} stroke="none" />
      <circle cx="14.5" cy="34.5" r="1.4" fill={ACCENT} stroke="none" />
    </Frame>
  )
}

// Processing Speed — stopwatch with a sweeping hand.
function Speed() {
  return (
    <Frame label="Processing speed">
      <circle cx="24" cy="27" r="13" />
      <line x1="24" y1="9" x2="24" y2="14" />
      <line x1="20" y1="9" x2="28" y2="9" />
      <path d="M24 27 L31 22" stroke={ACCENT} strokeWidth="1.8" />
      <circle cx="24" cy="27" r="1.6" fill={STROKE} stroke="none" />
    </Frame>
  )
}

// Visual-Spatial — a rotating cube / isometric solid.
function Spatial() {
  return (
    <Frame label="Visual-spatial">
      <path d="M24 8 L38 16 V32 L24 40 L10 32 V16 Z" />
      <path d="M10 16 L24 24 L38 16" />
      <path d="M24 24 V40" />
      <path d="M24 24 L24 8" opacity="0" />
      <path d="M24 8 L24 24" stroke={ACCENT} />
    </Frame>
  )
}

const ICONS = {
  fluid: Fluid,
  verbal: Verbal,
  working: Working,
  speed: Speed,
  spatial: Spatial,
}

export default function IndexIcon({ index }) {
  const Glyph = ICONS[index] || Fluid
  return <Glyph />
}
