# Practical 6 — Viva answers

1. **Two timers at once:** Both may update the countdown or advance a question, causing skipped questions, duplicate scoring and inconsistent UI. Clear the previous interval before starting another.
2. **How is the screen chosen?** Track the current screen/app state and toggle a hidden class so only that screen is visible.
3. **One listener on options container:** Event delegation handles all option buttons, including recreated buttons, with one listener and less repeated setup.

## My implementation notes
- Timer cleanup approach:
- Difficulty/streak/sound feature:
- Testing performed:
