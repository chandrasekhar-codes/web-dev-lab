# Practical 5 — Viva answers

1. **Event delegation:** One listener is placed on a stable parent and checks the clicked child using event.target or closest(). It also handles items created later without per-item listeners.
2. **Why keep task data in an array?** The array is the single source of truth; it is easier to add, update, filter and delete data, then redraw the DOM from current state.
3. **Why is innerHTML dangerous for user text?** It interprets text as HTML and can enable script injection or event-handler execution. Create elements and set user text with textContent.

## My implementation notes
- Security test result and fix:
- Drag behaviour tested:
- Testing performed:
