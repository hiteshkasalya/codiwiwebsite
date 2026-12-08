import type { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { canonicalUrl } from "@/lib/site-url";
import { TEAM_GUIDE_LANGUAGES, TEAM_GUIDE_UPDATED } from "@/lib/team-guide";

const LAST_MODIFIED = new Date("2026-11-30T00:00:00Z");
const DISCOVERY_PAGES_UPDATED = new Date("2026-12-09T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("/"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: canonicalUrl("/ai-coding-collaboration"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...Object.entries(TEAM_GUIDE_LANGUAGES).map(([language, { path }]) => ({
      url: canonicalUrl(path),
      lastModified: language === "en" ? DISCOVERY_PAGES_UPDATED : new Date(`${TEAM_GUIDE_UPDATED}T00:00:00Z`),
    })),
    {
      url: canonicalUrl("/codiwi-vs-github"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/codiwi-vs-live-share"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/real-time-code-sync"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/how-it-works"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/cursor-collaboration"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/codex-collaboration"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/antigravity-collaboration"),
      lastModified: new Date("2026-12-02T00:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/claude-code-collaboration"),
      lastModified: new Date("2026-12-02T00:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/use-cases"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: canonicalUrl("/docs"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/security"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/privacy"),
      lastModified: new Date("2026-12-06T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/about"),
      lastModified: DISCOVERY_PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: canonicalUrl("/blog"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const blogEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.map((post) => ({
    url: canonicalUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.updatedAt ?? post.publishedAt}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...blogEntries];
}
