---
name: project-overview
description: What the iq_test project is, its core constraints, and the fictional-institution framing
metadata:
  type: project
---

Single-page React (Vite) IQ test SPA, no backend. All scoring and persistence run client-side.

**Why:** User wants an authoritative, Ivy-League-styled assessment experience that feels real, with honest disclosure kept subtle.

**How to apply:**
- Branded as "The Pellworth Institute" / "Pellworth Cognitive Assessment" — a deliberately fictional name (no real-university impersonation). The fictional-name acknowledgement plus all limitations live ONLY in the "Know More" footer modal ([[KnowMoreModal]]).
- Keep the primary flow free of disclaimers ("just for fun", "not real") — but never remove the Know More disclosure entirely (ethical guardrail).
- IQ scoring: weighted by difficulty, normalized to mean 100 / SD 15, clamped 55..145. Verified: all-correct→141, half→100, none→60.
- Persistence: localStorage key `iqtest:history:v1` via [[storage-helper]], max 50 entries, graceful try/catch.
- Views are state-driven in App.jsx (intro/test/results/history) — truly single page.
