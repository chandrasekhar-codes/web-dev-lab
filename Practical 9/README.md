# Practical 9 — Study Companion

## Run locally
Use Node.js 18+ and Vercel CLI (`vercel dev`) so `/api/chat` runs as a serverless function. Configure `ANTHROPIC_API_KEY` and `ANTHROPIC_MODEL` in the local environment or hosting dashboard. Never commit a real key.

## Deploy
Import the repository into Vercel and set the project root to `Practical 9`. Add both environment variables in Project Settings and redeploy. Confirm the serverless route works before sharing the public URL.

## Security and limits
The function accepts POST only, validates messages up to 500 characters, reads its key from an environment variable, caps generated tokens, and returns generic upstream errors. The frontend displays reply text through `textContent`. Add rate limiting and abuse monitoring before public production use.

## Evidence
After deploying and testing, add real desktop/mobile screenshots, a chat screenshot and a one-minute screen recording to `outputs/`. Do not include secrets.
## Local tests
Run `npm test` from this folder with Node.js 18 or newer. The tests use a simulated response and do not require an API key. See `outputs/test-results.md` for the recorded local run.

## Study tasks
The capstone extends the Practical 5 to-do app with a study task panel and quick-reply suggestions in the chat widget. A public deployment and screenshots are still pending.
