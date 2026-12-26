# Practical 8 — Viva answers and storage discussion

1. **Why JSON.stringify before saving an array?** localStorage stores strings only. JSON.stringify converts an array/object into a string that can be stored and reconstructed later.
2. **Why try/catch around JSON.parse?** Saved text may be missing, corrupted or edited. JSON.parse can throw; try/catch prevents a crash and allows safe defaults.
3. **Why not store a login token in localStorage?** JavaScript on the page can access it, so an XSS vulnerability can steal it. Prefer safer authentication mechanisms such as appropriately configured HttpOnly, Secure, SameSite cookies.

## Workbook discussion table
| Question | Your answer |
|---|---|
| About how much can one site store? | Limits vary by browser; commonly around 5 MiB per origin for localStorage. |
| What type of data can be stored directly? | Strings. Serialize objects and arrays as JSON. |
| How long does the data last? | Until cleared by the user or browser, or removed by the application. |
| Is it synchronous or asynchronous, and why does that matter? | Synchronous calls can block the main thread, especially with large values. |
| Is it safe for passwords or login tokens? Why or why not? | |
| How is sessionStorage different? | It is scoped to a tab and normally lasts for that tab’s session. |

## Implementation notes

Versioned keys store tasks, quiz scores, theme, weather cache and habits. Storage events refresh shared data across tabs. The tab that writes a value already has the new state, so the browser sends the storage event to other documents sharing that storage area.
