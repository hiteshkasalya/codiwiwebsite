# Codiwi — Vibe coding, together.

**Real-time collaboration and local project synchronization for software development teams using different AI coding environments.**

Codiwi connects developers working across **Cursor**, **OpenAI Codex**, **Google Antigravity**, **Visual Studio Code**, and other local workflows—keeping compatible saved code changes synchronized across authorized local project folders without replacing Git or GitHub.

## Product Scope & Boundaries

- **What Codiwi is:** A collaboration and local workspace synchronization layer connecting authorized project folders across teammates between Git commits.
- **What Codiwi is not:** Codiwi is not an AI coding model, not a standalone code editor, not a replacement for GitHub, and not a project management suite.
- **Conflict protection:** Compatible saved edits propagate automatically; overlapping edits are detected and flagged cleanly rather than silently overwriting local files.
- **Git & GitHub:** Commits, branch history, pull requests, and reviews remain unchanged inside Git and GitHub.

## Public Website & Documentation Architecture

Built with Next.js App Router (`app/`), featuring static/SSG HTML rendering, JSON-LD structured data, dynamic Open Graph social images (including per-article `/blog/[slug]/opengraph-image`), custom `not-found.tsx`, `/blog/rss.xml` RSS feed, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `public/llms.txt`, and `public/llms-full.txt`:

- `/` — Product overview, interactive workspace visualization, comparison ledger, security model, desktop targets, and FAQ (`https://codiwi.com`)
- `/team-vibe-coding` — Step-by-step guide for four developers building one project across Cursor, OpenAI Codex, Google Antigravity, and VS Code
- `/codiwi-vs-github` — Side-by-side comparison of Codiwi live sync between commits vs manual `git push` / `git pull` WIP loops
- `/codiwi-vs-live-share` — Side-by-side comparison of cross-editor local folder sync vs host-coupled VS Code Live Share
- `/ai-coding-collaboration` — Multi-tool collaboration platform overview & interactive topology
- `/real-time-code-sync` — Sync lifecycle simulator, `.codiwiignore` path rules, conflict protection, and Git coexistence
- `/how-it-works` — 4-step workflow from GitHub OAuth to local folder sync and conflict protection
- `/cursor-collaboration` — Workflows for teams collaborating in Cursor alongside mixed editors *(independent; not affiliated with Anysphere)*
- `/codex-collaboration` — Workflows for teams using OpenAI Codex alongside GUI editors *(independent; not affiliated with OpenAI)*
- `/antigravity-collaboration` — Workflows for teams using Google Antigravity alongside mixed editors *(independent; not affiliated with Google)*
- `/claude-code-collaboration` — Workflows for bridging Claude Code CLI edits to GUI editor teammates *(independent; not affiliated with Anthropic)*
- `/use-cases` — College capstones, 24–48 hour hackathons, startups, frontend/backend pairs, and AI-native teams
- `/security` — Local-first data boundaries, `.codiwiignore` secret isolation, OAuth scopes, and beta installer verification
- `/about` — Company overview, mission, and pre-seed funding milestone ($100,000 for 10% equity)
- `/docs` — Documentation, GitHub OAuth gateway protocol, `.codiwiignore`, security boundaries, troubleshooting, and FAQ
- `/blog` & `/blog/[slug]` — Engineering guides on collaborative vibe coding, local sync, conflict prevention, and security

## GitHub Cloud Auth Gateway

This web repository also serves Codiwi's stateless GitHub OAuth 2.0 gateway:

- `GET /api/auth/github` — Generates CSRF state cookie (`codesync_oauth_state`), sends `X-Robots-Tag: noindex, nofollow, noarchive`, and redirects to GitHub OAuth (`read:user user:email repo`).
- `GET /api/auth/callback` — Exchanges the authorization code server-side using `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`, fetches verified user profile details, and hands off the session via deep link (`codiwi://auth`).

See [DEPLOYMENT.md](./DEPLOYMENT.md) and [.env.example](./.env.example) for Vercel deployment and environment variable configuration (`NEXT_PUBLIC_SITE_URL`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and optional search/analytics verification keys).
