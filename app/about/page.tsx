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

const FOUNDER_INSTAGRAM_URL = "https://www.instagram.com/hiteshkasalya";
const FOUNDER_EMAIL = "hitesh.kasalya@codiwi.com";

export const metadata: Metadata = buildPageMetadata({
  title: "About Codiwi — Founder & Product Overview",
  ogTitle: "About Codiwi — Founded by Hitesh Kasalya",
  description:
    "Learn about Codiwi, the real-time code collaboration and local synchronization platform for AI coding teams, founded by Hitesh Kasalya.",
  path: "/about",
  ogDescription:
    "About Codiwi and founder Hitesh Kasalya: building local-first real-time code synchronization across Cursor, Codex, Antigravity, Claude Code, and VS Code.",
  keywords: [
    "About Codiwi",
    "Hitesh Kasalya",
    "Codiwi founder",
    "AI coding collaboration",
  ],
});

const ABOUT_FAQS: FaqEntry[] = [
  {
    question: "Who founded Codiwi?",
    answer:
      "Codiwi was founded by Hitesh Kasalya to help developers working across different AI coding environments keep their local projects synchronized without manual git push and pull interruptions.",
  },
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
              "Company and product overview for Codiwi, founded by Hitesh Kasalya to synchronize local codebases across different AI coding environments.",
            path: "/about",
          }),
          buildFaqSchema(ABOUT_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow="About Codiwi"
        title="About Codiwi"
        titleMuted="Collaboration built for mixed AI teams."
        description="Codiwi is a real-time code collaboration and synchronization platform for developers working across different AI coding environments. We help engineering teams keep compatible local changes aligned between commits without locking anyone into one editor."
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
          title: "Built for multi-tool developer teams",
          summary:
            "Connecting authorized local project folders across Cursor, OpenAI Codex, Google Antigravity, Claude Code, and Visual Studio Code.",
          points: [
            { label: "Founder", value: "Hitesh Kasalya" },
            { label: "Contact", value: FOUNDER_EMAIL },
            { label: "Stage", value: "Public Beta" },
            { label: "Git & GitHub", value: "Clean PRs stay intact" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        {/* Founder Section */}
        <section>
          <SectionHeading
            eyebrow="Founder"
            title="Hitesh Kasalya"
            description="Builder of Codiwi."
          />

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_10px_30px_-20px_rgba(9,9,11,0.12)]">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-[15px] text-zinc-700 leading-relaxed">
                I built Codiwi after running into a simple problem while building
                software with teammates: everyone writes code faster in their
                own AI coding tool—whether that&apos;s Cursor, Codex,
                Antigravity, or VS Code—but keeping local folders synced between
                commits still meant constant git push/pull handoffs or pasting
                snippets in chat.
              </p>
              <p className="text-[14px] text-zinc-500 leading-relaxed">
                Codiwi keeps compatible saved edits aligned across authorized
                local project folders while keeping GitHub clean for real
                commits and pull requests.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`mailto:${FOUNDER_EMAIL}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-200 bg-white text-zinc-900 text-[13.5px] font-medium hover:bg-zinc-50 transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{FOUNDER_EMAIL}</span>
              </a>
              <a
                href={FOUNDER_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-[13.5px] font-medium hover:bg-black transition-all shadow-sm active:scale-95"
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
                <span>Instagram · @hiteshkasalya</span>
              </a>
              <a
                href={siteConfig.brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-200 bg-white text-zinc-900 text-[13.5px] font-medium hover:bg-zinc-50 transition-colors"
              >
                <span>GitHub Repo</span>
              </a>
            </div>
          </div>
        </section>

        {/* Product Principles */}
        <section>
          <SectionHeading
            eyebrow="Why We Built Codiwi"
            title="Individual AI speed outpaced team coordination."
            description="Modern AI coding tools speed up solo development; Codiwi keeps the team working on the same project together."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "01 · Tool Freedom",
                title: "Any AI coding environment",
                body: "Developers shouldn't have to abandon Cursor, OpenAI Codex, Google Antigravity, Claude Code, or VS Code just to collaborate on the same codebase.",
              },
              {
                label: "02 · Between Commits",
                title: "Zero WIP commit noise",
                body: "Codiwi keeps compatible saved edits synchronized across authorized local project folders while leaving GitHub clean for reviewed pull requests.",
              },
              {
                label: "03 · Local-First Safety",
                title: "Secrets stay on disk",
                body: "Sensitive configuration files matching .codiwiignore—such as .env*, *.pem, and credentials.json—stay strictly on each developer's machine.",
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

        <section className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8">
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
        </section>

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
