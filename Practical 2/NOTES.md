# Practical 2 — Viva answers

1. **justify-content vs align-items:** justify-content aligns along the main axis; align-items aligns along the cross axis. The axes depend on flex-direction.
2. **flex: 1 1 260px:** flex-grow: 1, flex-shrink: 1 and flex-basis: 260px.
3. **Flexbox vs Grid:** Flexbox is suited to one-dimensional rows/columns; Grid is suited to layouts controlled in two dimensions.

## Implementation notes

A responsive Orbit product landing page using Flexbox.

The feature cards use a 260px flex basis and wrap as space runs out. The available content width and 18px gaps determine the column changes. Exact viewport breakpoints depend on the page padding.
