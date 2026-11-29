import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubpageLayout } from "@/components/SubpageLayout";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_ARTICLES, getBlogArticle } from "@/lib/blog-data";
import { buildPageMetadata } from "@/lib/metadata";
import { buildArticleSchema } from "@/lib/schema";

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

  return buildPageMetadata({
    title: article.title,
    ogTitle: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    keywords: [article.primaryKeyword, "Codiwi", article.category],
  });
}

export default async function BlogArticlePage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) {
    notFound();
  }

  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: article.title, path: `/blog/${article.slug}` },
      ]}
    >
      <JsonLd
        data={buildArticleSchema({
          title: article.title,
          description: article.description,
          path: `/blog/${article.slug}`,
          datePublished: article.publishedAt,
          keywords: [article.primaryKeyword, article.category, "Codiwi"],
        })}
      />

      <article className="max-w-[780px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="pb-8 border-b border-zinc-200/80">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-3">
            <span className="font-medium text-zinc-600">{article.category}</span>
            <span>·</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.15]">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            {article.description}
          </p>
        </header>

        {/* Direct Answer Summary */}
        <section className="mt-8 rounded-xl border border-zinc-200 bg-surface-subtle p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
            Direct summary
          </p>
          <p className="text-sm sm:text-[15px] text-zinc-800 leading-relaxed">
            {article.summary}
          </p>
        </section>

        {/* Article Body */}
        <div className="mt-10 space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                {section.heading}
              </h2>
              <div className="space-y-3 text-[15px] text-zinc-600 leading-relaxed">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.codeExample && (
                <pre className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-800 overflow-x-auto leading-relaxed">
                  {section.codeExample}
                </pre>
              )}
            </section>
          ))}
        </div>

        {/* Related Links */}
        <footer className="mt-12 pt-8 border-t border-zinc-200/80">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-3">
            Related Codiwi guides
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            {article.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-lg border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
              >
                {link.label} →
              </Link>
            ))}
            <Link
              href="/blog"
              className="px-3.5 py-2 rounded-lg text-zinc-500 hover:text-zinc-950"
            >
              All articles
            </Link>
          </div>
        </footer>
      </article>
    </SubpageLayout>
  );
}
