import type { Metadata } from "next";
import { BlogDirectoryClient } from "@/components/BlogDirectoryClient";
import { JsonLd } from "@/components/JsonLd";
import { SubpageLayout } from "@/components/SubpageLayout";
import { CtaBanner, SubpageHero } from "@/components/SubpageUI";
import { BLOG_ARTICLES } from "@/lib/blog-data";
import { buildPageMetadata } from "@/lib/metadata";
import { buildCollectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Blog — AI Coding Collaboration Guides",
  ogTitle: "Codiwi Blog — Engineering Guides for AI Development Teams",
  description:
    "Guides and technical articles on vibe coding with a team, Cursor and Codex collaboration, real-time local code synchronization, and conflict prevention.",
  path: "/blog",
  ogDescription:
    "Practical engineering articles on multi-tool AI collaboration, local code synchronization, and parallel software development.",
  keywords: [
    "Codiwi blog",
    "vibe coding team guide",
    "AI coding collaboration articles",
    "real-time code sync engineering",
  ],
});

export default function BlogIndexPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]}
    >
      <JsonLd
        data={buildCollectionPageSchema({
          name: "Codiwi Engineering Blog",
          description:
            "Technical articles on collaborative vibe coding, local project synchronization, conflict safety, and mixed AI editor teams.",
          path: "/blog",
          items: BLOG_ARTICLES.map((post) => ({
            name: post.title,
            path: `/blog/${post.slug}`,
          })),
        })}
      />

      <SubpageHero
        eyebrow="Engineering & workflows"
        title="Codiwi Engineering Blog."
        titleMuted="Playbooks for collaborative AI coding."
        description="Deep technical guides on real-time local code synchronization, parallel frontend and backend workflows, conflict protection, and collaborating across Cursor, OpenAI Codex, Antigravity, and VS Code."
        primaryCta={{
          label: "AI Coding Collaboration",
          href: "/ai-coding-collaboration",
        }}
        secondaryCta={{ label: "Read Documentation", href: "/docs" }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-12 pb-16 space-y-16">
        <BlogDirectoryClient articles={BLOG_ARTICLES} />

        <CtaBanner
          eyebrow="Explore the platform"
          title="See how Codiwi connects authorized local project folders."
          description="Explore interactive pipeline diagrams, Cursor/Codex bridges, and our GitHub OAuth technical documentation."
          primaryCta={{ label: "Read Documentation", href: "/docs" }}
          secondaryCta={{
            label: "Real-Time Code Sync",
            href: "/real-time-code-sync",
          }}
        />
      </div>
    </SubpageLayout>
  );
}
