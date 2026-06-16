---
name: verify-live-theme-first
description: On this repo, always confirm which CSS entry is actually imported before trusting any "current look" description
metadata:
  type: feedback
---

Before redesigning, confirm what is ACTUALLY rendering by checking `src/main.jsx` imports — do not trust a task brief's "current look" description.

**Why:** A task brief (and an earlier in-context note) described this app as a light Ivy-League parchment/serif theme with "no animation library, no Tailwind." Reality: `main.jsx` imports only `src/styles/tailwind.css`; the app is a fully dark Aceternity theme with framer-motion + Tailwind already installed. `src/styles/global.css` and `app.css` are dead files (the parchment era, unimported). Acting on the stale brief would have destructively reverted a finished redesign. See [[iq-test-design-system]].

**How to apply:** First read `src/main.jsx`, `tailwind.config.js`, and `src/styles/tailwind.css` to establish ground truth. Refine the live dark/indigo Aceternity system; only resurrect the parchment look if the user explicitly asks.
