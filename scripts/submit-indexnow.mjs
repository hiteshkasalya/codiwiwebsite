#!/usr/bin/env node
/**
 * IndexNow submission script for Codiwi public pages.
 * Reads credentials purely from environment variables (no hardcoded keys).
 *
 * Usage:
 *   NEXT_PUBLIC_SITE_URL=https://yourdomain.com INDEXNOW_API_KEY=your-key node scripts/submit-indexnow.mjs
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
const apiKey = (process.env.INDEXNOW_API_KEY || "").trim();

if (!siteUrl || siteUrl === "https://yourdomain.com") {
  console.error("Error: Set NEXT_PUBLIC_SITE_URL to your live canonical domain before running IndexNow.");
  process.exit(1);
}

if (!apiKey) {
  console.error(
    "Error: Set INDEXNOW_API_KEY in environment variables and verify https://<domain>/<key>.txt is deployed."
  );
  process.exit(1);
}

const host = new URL(siteUrl).host;
const keyLocation = `${siteUrl}/${apiKey}.txt`;

const PUBLIC_PATHS = [
  "/",
  "/ai-coding-collaboration",
  "/team-vibe-coding",
  "/codiwi-vs-github",
  "/codiwi-vs-live-share",
  "/real-time-code-sync",
  "/how-it-works",
  "/cursor-collaboration",
  "/codex-collaboration",
  "/antigravity-collaboration",
  "/claude-code-collaboration",
  "/use-cases",
  "/docs",
  "/security",
  "/privacy",
  "/about",
  "/blog",
  "/blog/what-is-vibe-coding-and-how-can-teams-collaborate",
  "/blog/collaborate-when-developers-use-different-ai-coding-tools",
  "/blog/cursor-vs-codex-vs-antigravity-ai-coding-workflows",
  "/blog/build-software-faster-with-parallel-ai-assisted-development",
  "/blog/why-local-code-sync-matters-for-ai-native-teams",
  "/blog/how-frontend-and-backend-developers-work-on-same-project",
  "/blog/how-real-time-code-synchronization-works",
  "/blog/git-pull-vs-automatic-local-project-synchronization",
  "/blog/prevent-conflicts-when-multiple-developers-edit-same-project",
  "/blog/future-of-team-collaboration-in-ai-assisted-development",
  "/blog/is-codiwi-safe-security-privacy-and-local-first-sync",
];

const payload = {
  host,
  key: apiKey,
  keyLocation,
  urlList: PUBLIC_PATHS.map((p) => (p === "/" ? siteUrl : `${siteUrl}${p}`)),
};

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);
if (!response.ok) {
  const body = await response.text();
  console.error(body);
  process.exit(1);
}
