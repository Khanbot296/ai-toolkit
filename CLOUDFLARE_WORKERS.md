# AI Toolkit

## Cloudflare Workers deployment

This repository now has a Cloudflare Workers entry point at `worker/index.ts`.
The Express API runs through Cloudflare's Node.js HTTP server adapter, while the
React/Vite build is served through the Workers Assets binding.

### Cloudflare build settings

- **Build command:** `npm run build:worker`
- **Deploy command:** `npm run deploy:worker`
- **Root directory:** repository root

The Wrangler configuration is in `wrangler.jsonc`. Do not use the old
Netlify function as the Workers entry point.

### Required Worker secrets

In Cloudflare Dashboard → Workers & Pages → ai-toolkit → Settings → Variables
and Secrets, add these as **secrets** (not plain text variables):

- `GEMINI_API_KEY` — Google Gemini API key.
- `ADMIN_PASSWORD` — password used by the admin login.
- `ADMIN_SECRET` — long, randomly generated signing secret for admin JWTs.

Do not commit secret values to GitHub or put them in `wrangler.jsonc`.
The Worker compatibility settings expose configured Worker variables and
secrets through `process.env` for this project.

### Local commands

- `npm run build:worker` builds the frontend into `dist/`.
- `npm run deploy:worker` deploys the Worker with Wrangler.

### Runtime notes

The rate limiter and admin tool overrides currently use isolate-local memory.
They work as lightweight best-effort controls but are not globally consistent
across all Worker isolates and can reset when an isolate is recycled. Use a
Cloudflare Durable Object or another persistent store before relying on them
for strict global rate limits or durable admin configuration.
