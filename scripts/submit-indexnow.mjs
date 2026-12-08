#!/usr/bin/env node
/**
 * IndexNow submission script for Codiwi public pages.
 * The verification key is public and must be hosted on the submitted domain.
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs
 *   node scripts/submit-indexnow.mjs /team-vibe-coding /hi/team-vibe-coding
 */

import htmlParser from "next/dist/compiled/node-html-parser/index.js";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.codiwi.com").trim().replace(/\/+$/, "");
const apiKey = (process.env.INDEXNOW_API_KEY || "5938cdd8c2d34aaa4f7e0b7bdb573012").trim();

if (!siteUrl || siteUrl === "https://yourdomain.com") {
  console.error("Error: Set NEXT_PUBLIC_SITE_URL to your live canonical domain before running IndexNow.");
  process.exit(1);
}

const site = new URL(siteUrl);
if (site.protocol !== "https:" || site.origin !== siteUrl || !/^[a-z0-9-]{8,128}$/i.test(apiKey)) {
  throw new Error("Use an HTTPS site origin and a valid IndexNow key.");
}

const keyLocation = `${siteUrl}/${apiKey}.txt`;

const signal = AbortSignal.timeout(20000);
const [keyResponse, sitemapResponse] = await Promise.all([
  fetch(keyLocation, { redirect: "error", signal }),
  fetch(`${siteUrl}/sitemap.xml`, { redirect: "error", signal }),
]);
if (!keyResponse.ok || (await keyResponse.text()).trim() !== apiKey) {
  throw new Error("The IndexNow verification file is missing or incorrect on the live site.");
}
if (!sitemapResponse.ok) throw new Error("Could not read the live sitemap.");

const sitemap = htmlParser.parse(await sitemapResponse.text());
const canonicalUrls = new Map(sitemap.querySelectorAll("url > loc").map((entry) => {
  const url = new URL(entry.text.trim());
  if (url.origin !== site.origin || url.search || url.hash) {
    throw new Error(`Invalid sitemap URL: ${url.href}`);
  }
  return [url.pathname, entry.text.trim()];
}));
if (!canonicalUrls.size) throw new Error("The live sitemap contains no canonical URLs.");

const requestedPaths = process.argv.slice(2);
const urlList = requestedPaths.length
  ? [...new Set(requestedPaths)].map((path) => {
      if (!canonicalUrls.has(path)) throw new Error(`Path is not in the live sitemap: ${path}`);
      return canonicalUrls.get(path);
    })
  : [...canonicalUrls.values()];

const payload = {
  host: site.host,
  key: apiKey,
  keyLocation,
  urlList,
};

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(20000),
});

console.log(`IndexNow response for ${urlList.length} URLs: HTTP ${response.status} ${response.statusText}`);
if (!response.ok) {
  const body = await response.text();
  console.error(body);
  process.exit(1);
}
