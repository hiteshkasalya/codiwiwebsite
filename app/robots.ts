import type { MetadataRoute } from "next";
import { getCanonicalOrigin } from "@/lib/site-url";

/**
 * Crawler access policy for Codiwi:
 * - Public marketing pages, guides, documentation, and blog posts are open to major search engines
 *   and answer-engine retrieval bots (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot).
 * - OAI-SearchBot (ChatGPT Search live retrieval) and GPTBot (OpenAI model-training crawler)
 *   are intentionally configured as distinct user agents:
 *     - OAI-SearchBot is explicitly allowed on public content so Codiwi can be retrieved and cited
 *       in ChatGPT Search answers.
 *     - GPTBot is also currently allowed on public marketing & documentation pages (never on /api/)
 *       to maximize early category visibility for a new product. Set `disallow: "/"` on GPTBot if
 *       you later choose to opt out of model training while preserving OAI-SearchBot discovery.
 * - Private/auth endpoints (/api/auth/*) are disallowed across all agents.
 * - Next.js static assets (/_next/static/*) remain crawlable so Googlebot and Bingbot can render CSS/JS.
 */
export default function robots(): MetadataRoute.Robots {
  const origin = getCanonicalOrigin();

  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
