---
name: ui-structure
description: The landing-page / site-chrome UI structure after the credibility revamp (hero, sections, footer, SVG art)
metadata:
  type: project
---

The intro/landing is a multi-section page, not a single centered column. Done as a credibility revamp ("looked like a toy site").

**Why:** Professional cognitive-assessment sites convey credibility via structured sectioning, honest methodology transparency, and restrained original imagery — not social proof.

**How to apply:**
- App.jsx renders the INTRO view full-bleed (`<main className="main main--landing">`, no container), while test/results/history stay in a contained `.main.container` (widened to 880px). Sticky navy topbar with nav links (The Assessment / Score History / Know More). Multi-column navy footer with brand blurb, links, the honest "Pellworth is a fictional institute" note, and Know More — Know More disclosure is reachable from topbar AND footer.
- [[IntroScreen]] sections in order: HERO (navy band, [[HeroArt]] SVG) → "What it measures" card grid (per-index [[IndexIcon]] SVGs) → Methodology 4-step explainer → CREDIBILITY/PROOF navy band (truthful stats only: item count, 5 indices, 100±15, 90% CI — NO fabricated testimonials/endorsements/review counts per ethical guardrail) → CTA.
- Original inline SVG only (no external images / no icon libs): `HeroArt.jsx` (abstract Raven-style matrix lattice with inferred "?" cell), `IndexIcon.jsx` (one line-icon per CHC index), existing `Crest.jsx`.
- New CSS tokens/classes: `.btn--gold`, `.btn--hero-ghost`, `.eyebrow--light` in global.css; `.hero`, `.section`, `.measures__grid`, `.measure-card`, `.method-step`, `.proof`, `.cta__*`, `.footer__grid`, `.report-head` in app.css. Gold hairline rules separate sections.
- ResultsScreen has a `.report-head` formal score-report header (confidential report eyebrow + issue date + gold rule).
- Engine untouched: question bank, scoring, adaptive ladder, persistence, RadarChart all preserved. See [[project-overview]].
