# Indexing, Crawlers, Analytics & 30-Day Execution Plan

## 1. Crawler Policy (`app/robots.ts`) & Security Headers (`next.config.ts`)
- **Allowed on Public Routes** (`/`, `/ai-coding-collaboration`, `/real-time-code-sync`, `/cursor-collaboration`, `/codex-collaboration`, `/use-cases`, `/docs`, `/blog`, `/blog/*`):
  - `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, and `*`.
- **`GPTBot` Decision (Documented):**
  - `OAI-SearchBot` controls ChatGPT Search retrieval/citations; `GPTBot` controls OpenAI model-training crawling.
  - Currently `GPTBot` is allowed on public pages and static assets under the site's training policy, and blocked on `/api/`. This setting is independent of ChatGPT Search.
  - To opt out of model training later while preserving ChatGPT Search discovery, edit the `GPTBot` rule in `app/robots.ts` to `disallow: "/"`.
- **Protected Private/Auth Endpoints (`/api/*`):**
  - Disallowed in `robots.ts` AND enforced via HTTP header `X-Robots-Tag: noindex, nofollow, noarchive` in `next.config.ts`, `app/api/auth/github/route.ts`, and `lib/auth-handoff.ts`.

---

## 2. Deployment & Verification Checklist (External Accounts Required)

### A. Vercel Environment Variables
Set inside **Vercel Dashboard -> Settings -> Environment Variables**:
- The production canonical origin is `https://www.codiwi.com`, matching the apex-to-www redirect. For another domain, configure `NEXT_PUBLIC_SITE_URL` before building.
- `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET` (for GitHub OAuth gateway)
- Optional verification & telemetry:
  - `NEXT_PUBLIC_GSC_VERIFICATION` (Google Search Console HTML tag token)
  - `NEXT_PUBLIC_BING_VERIFICATION` (Bing `msvalidate.01` meta token)
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID` (`G-XXXXXXXXXX`, injects Google Analytics 4 lazily after hydration)

### B. Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console) -> **Add property** (Domain or URL prefix).
2. Add your verification token via DNS TXT or set `NEXT_PUBLIC_GSC_VERIFICATION` in Vercel and redeploy.
3. Submit `https://www.codiwi.com/sitemap.xml`.
4. Use **URL Inspection** on `/` and `/ai-coding-collaboration` to verify live HTML, canonical URL, and mobile usability.

### C. Bing Webmaster Tools & IndexNow
1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) -> import from GSC or verify via `NEXT_PUBLIC_BING_VERIFICATION`.
2. Submit `https://www.codiwi.com/sitemap.xml`.
3. After deploying, submit changed pages through IndexNow. The command checks the live key file and sitemap first:
   ```bash
   node scripts/submit-indexnow.mjs /team-vibe-coding /es/programar-en-equipo-con-ia /hi/team-vibe-coding
   ```
   *(Note: Submitting URLs requests fast discovery; it does not guarantee indexing.)*
4. On a different host, set `NEXT_PUBLIC_SITE_URL` and `INDEXNOW_API_KEY` and publish the matching verification file first. Run without paths only for a site-wide change.

### D. Analytics Events to Compare Over Time (GA4 / Search Console)
- Search Console: Organic impressions, clicks, query mix (branded `"codiwi"` vs non-branded `"AI coding collaboration"`), indexed page count, crawl errors.
- GA4: Referrer filtering for AI referrals (`chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`), plus organic conversion events on download button clicks and `/api/auth/github` clicks.

---

## 3. Recommended 30-Day Growth Execution Plan
- **Days 1–5 (Technical Activation):** Deploy on Vercel with `NEXT_PUBLIC_SITE_URL` set; verify Google Search Console & Bing Webmaster Tools; submit `/sitemap.xml` and run IndexNow; validate rich results and OG cards.
- **Days 6–12 (Credibility Foundation):** Publish signed macOS/Windows beta binaries or clear waitlist/release links in `public/downloads` / GitHub Releases; expand GitHub `README.md` with clear setup steps and short real product GIF/video.
- **Days 13–22 (Developer Distribution):** Publish canonical-linked technical walkthroughs on Dev.to and Hashnode (`/blog` articles); run authentic `Show HN` and relevant subreddit discussions once live binaries/demo can be tested.
- **Days 23–30 (Baseline AEO Audit & Iteration):** Run all 10 evaluation prompts in `docs/seo-aeo/AEO-GEO-MONITORING.md`, log baseline citations in `aeo-geo-tracker.csv`, and inspect Search Console query impressions to refine page titles and FAQ clarity.
