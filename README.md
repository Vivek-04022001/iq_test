# The Pellworth Institute — Cognitive Assessment

A polished, single-page IQ assessment web app with an Ivy-League-inspired design.
The entire experience — question delivery, scoring, and score history — runs in the
browser. No backend is required to take the test.

> **Note:** *The Pellworth Institute* is a fictional institute created for this
> assessment experience. The test is for entertainment and self-reflection, not a
> clinically validated measure of intelligence.

## Features

- **Norm-referenced scoring** — responses are converted to a scaled IQ estimate
  with rating bands and per-category breakdowns.
- **Client-side only** — questions are selected, shuffled, and scored entirely in
  the browser.
- **Score history** — past attempts are persisted to `localStorage` so you can
  track changes over time.
- **Animated, modern UI** — built with Framer Motion, Tailwind CSS, and custom
  Aceternity-style UI components (aurora backgrounds, spotlights, glow cards).
- **Accessible** — respects `prefers-reduced-motion` and uses semantic, labelled
  navigation.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/) (dev server + build)
- [Tailwind CSS](https://tailwindcss.com/) + PostCSS / Autoprefixer
- [Framer Motion](https://www.framer.com/motion/)
- [@tabler/icons-react](https://tabler.io/icons)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install & run

```bash
npm install
npm run dev
```

Then open the URL printed by Vite (typically http://localhost:5173).

### Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Project Structure

```
src/
├── App.jsx                # App shell, view routing, layout
├── main.jsx               # React entry point
├── components/            # Screens & feature components
│   ├── IntroScreen.jsx
│   ├── TestScreen.jsx
│   ├── ResultsScreen.jsx
│   ├── HistoryPanel.jsx
│   ├── KnowMoreModal.jsx
│   └── ...                # Crest, charts, gauges, decorative art
├── ui/                    # Reusable animated UI primitives
├── data/
│   └── questions.js       # Question bank
├── utils/
│   ├── scoring.js         # IQ computation & rating bands
│   ├── selectItems.js     # Builds a test attempt from the bank
│   ├── shuffle.js
│   ├── storage.js         # localStorage score history
│   └── motion.js          # Motion variants / reduced-motion helpers
└── styles/                # Tailwind entry + global styles
```

## How It Works

1. `buildAttempt()` assembles a set of questions from the question bank.
2. The user answers each item in `TestScreen`.
3. `computeResult()` scores the responses into a scaled IQ estimate and category
   breakdown.
4. The result is saved via `storage.js` and shown in `ResultsScreen`, with prior
   attempts available in `HistoryPanel`.

## Disclaimer

This assessment is a self-directed experience and is **not** a substitute for a
professionally administered, clinically validated intelligence test. Results
should not be used for any diagnostic, academic, or employment decision.
