---
name: iq-test-design-system
description: Stack, design tokens, and motion conventions for the Pellworth Institute IQ test SPA (dark Aceternity theme)
metadata:
  type: project
---

The "Pellworth Institute" IQ test SPA. Stack: Vite + React 18, plain JSX (no TS). Package manager: npm (package-lock.json). framer-motion ^12.

**AESTHETIC (current — dark "Aceternity"):** As of the 2026-06-15 redesign the app was converted from the old Ivy-League parchment/serif look to a dark, sleek Aceternity aesthetic at the user's request.
- Canvas: near-black `ink-950 #08080c` with fixed radial indigo/violet gradient glows (set in `src/styles/tailwind.css` base layer on `body`).
- Accent family: indigo→violet. Tailwind `accent` scale (300 #a5b4fc, 400 #818cf8, 500 #6366f1, 600 #7c3aed). Be consistent — one accent family only.
- Font: Inter (Google Fonts link in index.html), `font-sans`.
- Text: zinc-200 body, gradient headlines via `.text-gradient` / `.text-gradient-accent` component classes.

**Styling system: Tailwind CSS v3** (added 2026-06-15, replaces hand-CSS as the driver).
- Config: `tailwind.config.js` (darkMode class, content globs src/**/*.{js,jsx}; custom colors `ink`/`accent`, boxShadow `glow`/`glow-soft`, keyframes aurora/shimmer/spotlight).
- `postcss.config.js` (tailwindcss + autoprefixer).
- CSS entry: `src/styles/tailwind.css` — @tailwind directives + base (dark body, scrollbar, selection) + components (`.glass`, `.text-gradient`, `.text-gradient-accent`, `.kicker`) + a prefers-reduced-motion block that kills all CSS animation/transition.
- `cn()` util at `src/lib/utils.js` (clsx + tailwind-merge).
- main.jsx imports ONLY `./styles/tailwind.css`. **The old `src/styles/global.css` and `src/styles/app.css` are now UNUSED (no imports) — left on disk as fallback/reference, safe to delete.**
- Old decorative components `Ornament.jsx` and `SealWatermark.jsx` are now UNUSED (parchment-era), left on disk.

**Aceternity UI components** live in `src/components/ui/` (MIT, copied in):
- `Spotlight.jsx` — animated blurred beam (CSS animate-spotlight; reduced-motion safe via CSS block). Used in IntroScreen hero.
- `AuroraBackground.jsx` — drifting gradient sheets (animate-aurora). Available; hero currently uses Spotlight + BackgroundBeams instead.
- `BackgroundBeams.jsx` — static faint accent grid + vignette. Used in hero.
- `GlowCard.jsx` — cursor-follow radial glow + border lights on hover. Pointer tracking skipped under reduced motion. The workhorse card — used in measures grid, method, QuestionCard, ResultsScreen cards, HistoryPanel cards/stats. Accepts `as` prop.
- `MovingBorderButton.jsx` — luminous dot orbits perimeter (primary CTA). Static gradient ring fallback under reduced motion.
- `ShimmerButton.jsx` — glass ghost/secondary button with hover sheen + lift. Standard secondary action.
- `TextGenerateEffect.jsx` — words fade/un-blur in sequence; full text shown immediately under reduced motion. Used on hero lead.
- Primary gradient buttons (Next/Submit/Retake/Return/Understood) are inline Tailwind: `bg-gradient-to-r from-accent-500 to-accent-600 ... shadow-glow`.

**Chart recoloring for dark mode** (SVG strokes were hardcoded navy/gold/crimson; now accent/light):
- ScoreGauge: arc uses `url(#gaugeArc)` indigo→violet gradient; track white/8%; needle #e0e7ff; numerals via Tailwind text classes.
- RadarChart: rings white/10% (mean ring a5b4fc/50%), polygon fill rgba(124,58,237,0.22) stroke #a5b4fc, dots #c084fc, labels #a1a1aa.
- IndexIcon: STROKE #c7d2fe, ACCENT #a78bfa.
- Crest: shield fill #10101a, gradient stops a5b4fc→c084fc.
- Figure: cells rgba(255,255,255,0.03) bg, white/12% strokes; NAVY/GOLD/CRIMSON consts repurposed to #c7d2fe/#a78bfa/#f0abfc.
- HeroArt: heroGold gradient stops c4b5fd→818cf8; hardcoded #d8bd8f → #c4b5fd.
- HistoryPanel Trend: INDEX_COLORS recolored, COMPOSITE_COLOR #c4b5fd.

**Where things live (logic — PRESERVED, do not touch):** `src/utils/` (scoring, selectItems, storage, shuffle, motion) and `src/data/questions.js`. INDEX keys: fluid, verbal, working, speed, spatial.

**Shared Framer Motion presets:** `src/utils/motion.js` — `useMotion()` (reduced flag + d/y helpers), EASE = cubic-bezier(0.16,1,0.3,1), SPRING (stiffness 320, damping 26), variant factories (viewVariants, containerVariants/childVariants, cardVariants, hoverLift, optionHover). Still in use.

**Motion / reduced-motion conventions:**
- App.jsx wraps view switching in AnimatePresence mode="wait".
- Reduced motion is handled TWO ways: (1) CSS block in tailwind.css kills CSS animations (covers Spotlight/Aurora/Shimmer/grid); (2) every Framer JS transform threads `reduced` from useMotion()/useReducedMotion() and zeroes durations/offsets. **Always thread reduced-motion through Framer manually — the CSS block does not cover JS transforms.** New ui/ components each check `useReducedMotion()` internally.
