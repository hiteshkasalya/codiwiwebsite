import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SubpageLayout } from "@/components/SubpageLayout";
import {
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  SubpageHero,
} from "@/components/SubpageUI";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildAboutPageSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  FaqEntry,
} from "@/lib/schema";

const FOUNDER_INSTAGRAM_URL = "https://www.instagram.com/hiteshkasliya";
const FOUNDER_EMAIL = "hitesh.kasalya@codiwi.com";

export const metadata: Metadata = buildPageMetadata({
  title: "About Codiwi — Real-Time AI Code Collaboration",
  ogTitle: "About Codiwi — Real-Time AI Code Collaboration",
  description:
    "About Codiwi: a real-time code collaboration and local project synchronization platform for teams working across Cursor, Codex, Antigravity, Claude Code, and VS Code.",
  path: "/about",
  ogDescription:
    "About Codiwi: keep compatible saved code changes synchronized across authorized local folders without manual git push/pull interruptions.",
  keywords: [
    "About Codiwi",
    "Codiwi",
    "AI coding collaboration",
    "real-time code synchronization",
  ],
});

const ABOUT_FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer:
      "Codiwi is a real-time code collaboration and synchronization platform for developers working across different AI coding environments—such as Cursor, OpenAI Codex, Google Antigravity, Claude Code, and Visual Studio Code.",
  },
  {
    question: "Does Codiwi replace GitHub?",
    answer:
      "No. Codiwi synchronizes compatible local project changes between Git commits so teams do not have to push throwaway WIP commits, while GitHub remains your source control ledger for commits, branches, and pull requests.",
  },
  {
    question: "Who founded Codiwi?",
    answer:
      "Codiwi was founded by Hitesh Kasalya (hitesh.kasalya@codiwi.com).",
  },
];

export default function AboutPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]}
    >
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildAboutPageSchema({
            name: "About Codiwi",
            description:
              "About Codiwi: a real-time code collaboration and local synchronization platform for developers across different AI coding environments.",
            path: "/about",
          }),
          buildFaqSchema(ABOUT_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow="About Codiwi"
        title="About Codiwi"
        titleMuted="One project. Every AI. Your entire team."
        description="Codiwi is a real-time code collaboration and synchronization platform for developers working across different AI coding environments. It connects authorized local project folders so compatible saved changes stay aligned between Git commits without forcing everyone onto one editor."
        primaryCta={{
          label: "Explore Team Vibe Coding",
          href: "/team-vibe-coding",
        }}
        secondaryCta={{
          label: "Security & Safety",
          href: "/security",
        }}
        quickCard={{
          badge: "Overview",
          title: "Platform at a glance",
          summary:
            "Local-first synchronization across Cursor, OpenAI Codex, Google Antigravity, Claude Code, and Visual Studio Code.",
          points: [
            { label: "Category", value: "AI coding collaboration & sync" },
            { label: "Platforms", value: "macOS & Windows" },
            { label: "Founder", value: "Hitesh Kasalya" },
            { label: "Contact", value: FOUNDER_EMAIL },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-14">
        {/* Website & Product Overview */}
        <section>
          <SectionHeading
            eyebrow="What Codiwi Does"
            title="Built for teams using different AI coding tools."
            description="Keep working in the environment you prefer while compatible saved changes stay synced across your team's local folders."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "01 · Tool Freedom",
                title: "Any AI coding environment",
                body: "Teammates can use Cursor, OpenAI Codex, Google Antigravity, Claude Code, or VS Code side by side on the same shared codebase.",
              },
              {
                label: "02 · Between Commits",
                title: "Zero WIP commit noise",
                body: "Compatible saved edits sync across authorized local project folders automatically, leaving GitHub clean for reviewed pull requests.",
              },
              {
                label: "03 · Local-First Safety",
                title: "Secrets stay on disk",
                body: "Files matching .codesyncignore—such as .env*, *.pem, and credentials.json—never leave each developer's machine.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-200 bg-white p-6 space-y-2"
              >
                <span className="font-mono text-[11px] text-zinc-400 block">
                  {item.label}
                </span>
                <h2 className="text-[16px] font-semibold text-zinc-950 tracking-tight">
                  {item.title}
                </h2>
                <p className="text-[13.5px] text-zinc-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Minimal Founder & Contact Strip */}
        <section className="rounded-2xl border border-zinc-200 bg-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block">
              Founder
            </span>
            <p className="text-[15px] font-semibold text-zinc-950">
              Hitesh Kasalya
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={FOUNDER_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950 text-white text-[13px] font-medium hover:bg-black transition-all active:scale-95"
            >
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@hiteshkasliya</span>
            </a>
            <a
              href={`mailto:${FOUNDER_EMAIL}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 bg-white text-zinc-900 text-[13px] font-medium hover:bg-zinc-50 transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{FOUNDER_EMAIL}</span>
            </a>
          </div>
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <Link
            href="/codiwi-vs-github"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Codiwi vs GitHub →
          </Link>
          <Link
            href="/codiwi-vs-live-share"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Codiwi vs Live Share →
          </Link>
          <Link
            href="/security"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Security &amp; Safety →
          </Link>
          <Link
            href="/docs"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Read Documentation →
          </Link>
        </div>

        <section>
          <SectionHeading
            eyebrow="Questions & Answers"
            title="About Codiwi FAQ"
          />
          <FaqAccordion items={ABOUT_FAQS} openFirstCount={3} />
        </section>

        <CtaBanner
          eyebrow="Get Started"
          title="Connect your team's local project folders."
          description="Sign in with GitHub OAuth or explore how four developers collaborate across different AI coding tools."
          primaryCta={{
            label: "Sign In with GitHub",
            href: siteConfig.nav.signInHref,
          }}
          secondaryCta={{
            label: "Read Documentation",
            href: "/docs",
          }}
        />
      </article>
    </SubpageLayout>
  );
}
