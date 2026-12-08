import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyableCodeBlock } from "@/components/InteractiveControls";
import { JsonLd } from "@/components/JsonLd";
import { SubpageLayout } from "@/components/SubpageLayout";
import { CtaBanner, FaqAccordion } from "@/components/SubpageUI";
import { BLOG_ARTICLES, getBlogArticle } from "@/lib/blog-data";
import { buildPageMetadata } from "@/lib/metadata";
import { buildArticleSchema, buildFaqSchema } from "@/lib/schema";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const metaTitle = article.seoTitle ?? article.title;

  return buildPageMetadata({
    title: metaTitle,
    ogTitle: `${metaTitle} | Codiwi`,
    description: article.description,
    path: `/blog/${article.slug}`,
    ogImagePath: `/blog/${article.slug}/opengraph-image`,
    type: "article",
    publishedTime: article.publishedAt,
    keywords: [article.primaryKeyword, "Codiwi", article.category],
  });
}

export default async function BlogArticlePage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const currentIdx = BLOG_ARTICLES.findIndex((p) => p.slug === slug);
  const article = getBlogArticle(slug);
  if (!article || currentIdx === -1) {
    notFound();
  }

  const prevPost = currentIdx > 0 ? BLOG_ARTICLES[currentIdx - 1] : null;
  const nextPost =
    currentIdx < BLOG_ARTICLES.length - 1
      ? BLOG_ARTICLES[currentIdx + 1]
      : null;

  const schemaBlocks: Record<string, unknown>[] = [
    buildArticleSchema({
      title: article.title,
      description: article.description,
      path: `/blog/${article.slug}`,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      articleSection: article.category,
      keywords: [article.primaryKeyword, article.category, "Codiwi"],
    }),
  ];

  if (article.faqs.length > 0) {
    schemaBlocks.push(buildFaqSchema(article.faqs));
  }

  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: article.title, path: `/blog/${article.slug}` },
      ]}
    >
      <JsonLd data={schemaBlocks} />

      {/* Architectural Article Header */}
      <div className="relative border-b border-border-hairline bg-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_75%_80%_at_50%_0%,#000_55%,transparent_100%)] opacity-65"
        />
        <div className="relative max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-12">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-500 mb-4">
              <span className="px-2.5 py-0.5 rounded-full border border-zinc-200 bg-white font-medium text-zinc-900">
                {article.category}
              </span>
              <span>·</span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <span>·</span>
              <span className="font-mono">{article.readTime}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-zinc-950 leading-[1.1]">
              {article.title}
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed">
              {article.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content + Sticky Table of Contents */}
      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Article Body */}
          <div className="lg:col-span-8 space-y-10">
            {/* Direct Answer Callout */}
            <section className="rounded-2xl border border-zinc-200/90 bg-zinc-950 text-white p-6 sm:p-7 shadow-[0_14px_40px_-18px_rgba(9,9,11,0.35)]">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-800 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                <span>Direct Answer Summary</span>
                <span className="text-zinc-300">{article.primaryKeyword}</span>
              </div>
              <p className="text-[14.5px] sm:text-[15.5px] text-zinc-200 leading-relaxed">
                {article.summary}
              </p>
            </section>

            {/* Body Sections */}
            {article.sections.map((section, idx) => {
              const sectionId = `sec-${idx + 1}`;
              return (
                <section
                  key={section.heading}
                  id={sectionId}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-[15.5px] text-zinc-600 leading-relaxed">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="rounded-xl border border-zinc-200/80 bg-surface-subtle p-5 space-y-2 text-[14px] text-zinc-700">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-950 mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.codeExample && (
                    <div className="pt-1">
                      <CopyableCodeBlock
                        filename={section.codeExample.filename}
                        label={section.codeExample.label}
                        code={section.codeExample.code}
                        variant="dark"
                      />
                    </div>
                  )}
                </section>
              );
            })}

            {/* Embedded Article FAQs */}
            {article.faqs.length > 0 && (
              <section className="pt-8 border-t border-zinc-200/80">
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-4">
                  Frequently asked questions
                </h2>
                <FaqAccordion items={article.faqs} openFirstCount={2} />
              </section>
            )}

            {/* Prev / Next Navigation */}
            <nav
              aria-label="Article navigation"
              className="pt-8 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="rounded-xl border border-zinc-200/90 bg-white p-4 hover:border-zinc-900/30 transition-colors"
                >
                  <span className="text-[11px] font-mono text-zinc-400 block mb-1">
                    ← Previous guide
                  </span>
                  <span className="text-sm font-semibold text-zinc-950 line-clamp-2">
                    {prevPost.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="rounded-xl border border-zinc-200/90 bg-white p-4 text-left sm:text-right hover:border-zinc-900/30 transition-colors"
                >
                  <span className="text-[11px] font-mono text-zinc-400 block mb-1">
                    Next guide →
                  </span>
                  <span className="text-sm font-semibold text-zinc-950 line-clamp-2">
                    {nextPost.title}
                  </span>
                </Link>
              )}
            </nav>
          </div>

          {/* Sticky Right Sidebar: Outline + Related Hub Links */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_10px_30px_-18px_rgba(9,9,11,0.08)]">
                <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  On this article
                </p>
                <ul className="space-y-2 text-[13px]">
                  {article.sections.map((section, idx) => (
                    <li key={section.heading}>
                      <a
                        href={`#sec-${idx + 1}`}
                        className="text-zinc-600 hover:text-zinc-950 transition-colors block leading-snug"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-zinc-200/90 bg-surface-subtle p-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  Related Codiwi guides
                </p>
                <div className="space-y-2">
                  {article.relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block rounded-lg border border-zinc-200/90 bg-white px-3.5 py-2.5 text-[13px] font-medium text-zinc-900 hover:border-zinc-900 transition-colors"
                    >
                      {link.label} →
                    </Link>
                  ))}
                  <Link
                    href="/blog"
                    className="block px-1 pt-2 text-[12.5px] font-medium text-zinc-500 hover:text-zinc-950"
                  >
                    View all engineering articles
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-16">
          <CtaBanner
            eyebrow="Collaborate across tools"
            title="Vibe coding, together."
            description="See how Codiwi connects authorized local project folders across Cursor, OpenAI Codex, Antigravity, and VS Code."
            primaryCta={{
              label: "AI Coding Collaboration",
              href: "/ai-coding-collaboration",
            }}
            secondaryCta={{ label: "Read Documentation", href: "/docs" }}
          />
        </div>
      </article>
    </SubpageLayout>
  );
}
