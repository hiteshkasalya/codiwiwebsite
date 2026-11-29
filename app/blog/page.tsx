import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Blog — AI Coding Collaboration Guides",
  ogTitle: "Codiwi Blog — Engineering Guides for AI Development Teams",
  description:
    "Guides and technical articles on vibe coding with a team, Cursor and Codex collaboration, real-time local code synchronization, and conflict prevention.",
  path: "/blog",
  ogDescription:
    "Practical engineering articles on multi-tool AI collaboration, local code synchronization, and parallel software development.",
});

export default function BlogIndexPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]}
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl pb-10 border-b border-zinc-200/80">
          <p className="text-[13px] font-medium text-zinc-400 mb-2">
            Engineering &amp; workflows
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.1]">
            Codiwi Blog
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Technical guides on real-time local code synchronization, parallel
            frontend and backend workflows, and collaborating across Cursor,
            OpenAI Codex, Antigravity, and VS Code.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_ARTICLES.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-900/30 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                  <span>{post.category}</span>
                  <span>
                    {post.publishedAt} · {post.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-zinc-950 leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:underline underline-offset-4"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                  {post.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm font-medium text-zinc-950 hover:underline underline-offset-4"
                >
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SubpageLayout>
  );
}
