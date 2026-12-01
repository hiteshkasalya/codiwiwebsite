import { BLOG_ARTICLES } from "@/lib/blog-data";
import { canonicalUrl, getCanonicalOrigin } from "@/lib/site-url";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const origin = getCanonicalOrigin();
  const feedUrl = canonicalUrl("/blog/rss.xml");
  const blogUrl = canonicalUrl("/blog");

  const itemsXml = BLOG_ARTICLES.map((post) => {
    const postUrl = canonicalUrl(`/blog/${post.slug}`);
    const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(postUrl)}</link>
      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.description)}</description>
    </item>`;
  }).join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Codiwi Engineering Blog</title>
    <link>${escapeXml(blogUrl)}</link>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <description>Technical guides on team vibe coding, real-time local code synchronization, Cursor/Codex/Antigravity collaboration, conflict protection, and security.</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <generator>Next.js (${escapeXml(origin)})</generator>
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
