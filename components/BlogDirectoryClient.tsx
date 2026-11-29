"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { BlogArticle } from "@/lib/blog-data";

/** Interactive search + category filtering directory for /blog. */
export function BlogDirectoryClient({
  articles,
}: {
  articles: BlogArticle[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = articles.filter((post) => {
    const matchesCat =
      selectedCategory === "All" || post.category === selectedCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.description.toLowerCase().includes(normalizedQuery) ||
      post.primaryKeyword.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const featured = articles[0];
  const showFeaturedSpotlight =
    selectedCategory === "All" && !normalizedQuery && featured;
  const gridPosts = showFeaturedSpotlight
    ? filtered.filter((p) => p.slug !== featured.slug)
    : filtered;

  return (
    <div className="space-y-8">
      {/* Search + Category Pills Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-zinc-950 text-white"
                    : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides (Cursor, Codex, Git)..."
            aria-label="Search engineering articles"
            className="w-full rounded-full border border-zinc-200 bg-white pl-9 pr-4 py-2 text-[13px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 transition-colors"
          />
        </div>
      </div>

      {/* Featured Guide Spotlight */}
      {showFeaturedSpotlight && (
        <article className="rounded-2xl border border-zinc-200/90 bg-zinc-950 text-white p-7 sm:p-9 shadow-[0_18px_50px_-24px_rgba(9,9,11,0.4)]">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400 mb-4">
            <span className="inline-flex items-center gap-2 font-mono text-zinc-200 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded-full">
              Featured guide · {featured.category}
            </span>
            <span className="font-mono">
              {featured.publishedAt} · {featured.readTime}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-snug max-w-3xl">
            <Link
              href={`/blog/${featured.slug}`}
              className="hover:text-zinc-300 transition-colors"
            >
              {featured.title}
            </Link>
          </h2>
          <p className="mt-3 text-[15px] text-zinc-300 leading-relaxed max-w-3xl">
            {featured.description}
          </p>
          <div className="mt-6 pt-5 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[11.5px] text-zinc-400">
              Topic: {featured.primaryKeyword}
            </span>
            <Link
              href={`/blog/${featured.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-zinc-950 text-[13px] font-medium hover:bg-zinc-200 transition-colors"
            >
              <span>Read complete guide</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      )}

      {/* Articles Architectural Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gridPosts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-900/30 hover:shadow-[0_14px_36px_-18px_rgba(9,9,11,0.12)] transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 font-medium text-[11px]">
                  {post.category}
                </span>
                <span className="font-mono text-[11px]">
                  {post.publishedAt} · {post.readTime}
                </span>
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-950 leading-snug">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group-hover:text-zinc-700 transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-[14px] text-zinc-600 leading-relaxed">
                {post.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-zinc-400 truncate">
                {post.primaryKeyword}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="text-[13px] font-medium text-zinc-950 hover:underline underline-offset-4 shrink-0"
              >
                Read guide →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
          No engineering articles match &ldquo;{query}&rdquo;.{" "}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="text-zinc-950 font-medium underline underline-offset-4 ml-1"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
