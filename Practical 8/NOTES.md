# Practical 8 — Viva answers and storage discussion

1. **Why JSON.stringify before saving an array?** localStorage stores strings only. JSON.stringify converts an array/object into a string that can be stored and reconstructed later.
2. **Why try/catch around JSON.parse?** Saved text may be missing, corrupted or edited. JSON.parse can throw; try/catch prevents a crash and allows safe defaults.
3. **Why not store a login token in localStorage?** JavaScript on the page can access it, so an XSS vulnerability can steal it. Prefer safer authentication mechanisms such as appropriately configured HttpOnly, Secure, SameSite cookies.

## Workbook discussion table
| Question | Your answer |
|---|---|
| About how much can one site store? | |
| What type of data can be stored directly? | |
| How long does the data last? | |
| Is it synchronous or asynchronous, and why does that matter? | |
| Is it safe for passwords or login tokens? Why or why not? | |
| How is sessionStorage different? | |

## My implementation notes
- Storage keys and versions:
- Cross-tab test:
- Weather cache test:
