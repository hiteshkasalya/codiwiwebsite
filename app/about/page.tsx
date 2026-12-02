import type { Metadata } from "next";
import Link from "next/link";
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

export const metadata: Metadata = buildPageMetadata({
  title: "About Codiwi — Mission, Team Sync & Pre-Seed Funding",
  ogTitle: "About Codiwi — Company Overview & Pre-Seed Milestone",
  description:
    "Learn about Codiwi, the real-time code collaboration and local synchronization platform for AI coding teams, backed by $100,000 in pre-seed angel funding across the US and India.",
  path: "/about",
  ogDescription:
    "Company mission, product architecture, and pre-seed funding overview ($100,000 for 10% equity from a US- and India-active angel investor).",
  keywords: [
    "About Codiwi",
    "Codiwi company",
    "Codiwi funding",
    "Codiwi pre-seed",
    "Codiwi valuation",
  ],
});

const ABOUT_FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer:
      "Codiwi is a real-time code collaboration and synchronization platform for developers working across different AI coding environments—such as Cursor, OpenAI Codex, Google Antigravity, Claude Code, and Visual Studio Code.",
  },
  {
    question: "Has Codiwi raised funding?",
    answer:
      "Yes. Codiwi raised $100,000 in pre-seed funding for 10% equity from an angel investor active in both the United States and India.",
  },
  {
    question: "What is Codiwi's pre-seed valuation?",
    answer:
      "Based on its $100,000 pre-seed investment for 10% equity, Codiwi's implied post-money pre-seed valuation is $1,000,000.",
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
              "Company overview, product mission, and pre-seed funding details ($100,000 for 10% equity from an angel investor operating in the US and India).",
            path: "/about",
          }),
          buildFaqSchema(ABOUT_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow="Company & Mission"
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
          badge: "Company Snapshot",
          title: "Codiwi Pre-Seed Overview",
          summary:
            "Building the local-first synchronization layer beneath Cursor, OpenAI Codex, Google Antigravity, Claude Code, and VS Code.",
          points: [
            { label: "Stage", value: "Pre-seed (Public Beta)" },
            { label: "Pre-Seed Funding", value: "$100,000 raised" },
            { label: "Equity & Implied Valuation", value: "10% equity ($1,000,000 post-money)" },
            { label: "Backing", value: "Angel investor (US & India)" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        <section>
          <SectionHeading
            eyebrow="Why We Built Codiwi"
            title="Individual AI speed outpaced team coordination."
            description="Modern AI coding tools dramatically speed up solo development, yet team synchronization still relies on slow manual git push/pull handoffs."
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
                label: "03 · Pre-Seed Milestone",
                title: "$100,000 pre-seed round",
                body: "Backed by $100,000 in pre-seed funding for 10% equity from a cross-border angel investor operating across both the United States and India.",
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
          <SectionHeading
            eyebrow="Verified Company Facts"
            title="Public overview & official links."
            description="Official channels and technical documentation for Codiwi."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-1">
              <div className="text-xs font-mono text-zinc-400">Canonical Domain</div>
              <div className="font-medium text-zinc-950">https://codiwi.com</div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-1">
              <div className="text-xs font-mono text-zinc-400">Official Repository</div>
              <a
                href={siteConfig.brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-950 underline underline-offset-4 break-all"
              >
                {siteConfig.brand.githubUrl}
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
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
