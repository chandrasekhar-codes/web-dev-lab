# Practical 4 — Viva answers

1. **Transition vs animation:** A transition smoothly changes a property between two states, often after interaction. An animation uses keyframes and can run automatically, repeat and have multiple stages.
2. **Mobile-first CSS:** Starts with narrow-screen styles and adds enhancements as space grows, prioritising essential content and keeping responsive rules simpler.
3. **prefers-reduced-motion:** Some users experience discomfort from motion; this preference lets a site remove or reduce non-essential animation.

## Implementation notes

The Orbit landing page with transitions, animations, responsive styles and motion preferences.

Transforms and opacity can often be animated without recalculating page layout. At 360px navigation wraps, at 768px it sits in one row, and at 1280px the card area is capped. Confirm these views in device mode.
