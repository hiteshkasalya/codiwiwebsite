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
import { MultiToolTopologyVisual } from "@/components/WorkflowVisuals";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Google Antigravity Collaboration Across Teams",
  ogTitle: "Collaborate Using Google Antigravity on One Project | Codiwi",
  description:
    "How developers using Google Antigravity collaborate in real time with teammates using Cursor, OpenAI Codex, Claude Code, and Visual Studio Code on one local codebase.",
  path: "/antigravity-collaboration",
  ogDescription:
    "Keep local project files created in Google Antigravity synchronized with teammates working in Cursor, Codex, or VS Code without manual git push/pull cycles.",
  keywords: [
    "Google Antigravity collaboration",
    "collaborate using Antigravity and Cursor",
    "Antigravity team workflow",
    "sync Antigravity local changes",
  ],
});

const FAQS: FaqEntry[] = [
  {
    question: "Can I collaborate with a teammate using Google Antigravity?",
    answer:
      "Yes. Because Google Antigravity reads and writes files inside your local project directory, connecting authorized teammates' local folders with Codiwi keeps compatible saved edits synchronized across Antigravity, Cursor, OpenAI Codex, and VS Code.",
  },
  {
    question: "Do all teammates have to switch to Antigravity to work together?",
    answer:
      "No. One engineer can build agentic workflows or service modules in Google Antigravity while others stay in Cursor, OpenAI Codex, or VS Code under their own individual setups.",
  },
  {
    question: "Is Codiwi officially affiliated with Google or Antigravity?",
    answer:
      "No. Codiwi is an independent local project synchronization product and is not affiliated with, sponsored by, or officially partnered with Google.",
  },
];

export default function AntigravityCollaborationPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Antigravity Collaboration",
          path: "/antigravity-collaboration",
        },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <SubpageHero
        eyebrow="Agentic IDE Workflow"
        title="Collaborate with Google Antigravity"
        titleMuted="across mixed team editors."
        description="Build auth, services, and multi-file features in Google Antigravity while teammates work simultaneously in Cursor, OpenAI Codex, or VS Code—with compatible saved changes synced locally."
        primaryCta={{ label: "Team Vibe Coding Guide", href: "/team-vibe-coding" }}
        secondaryCta={{
          label: "Codiwi vs GitHub",
          href: "/codiwi-vs-github",
        }}
        quickCard={{
          badge: "Local Folder Sync",
          title: "No editor migration required",
          summary:
            "Antigravity writes standard source files to disk. Codiwi keeps authorized peer folders aligned between Git commits.",
          points: [
            { label: "Sync Layer", value: "Authorized local project folder" },
            { label: "Teammate Tools", value: "Cursor, Codex, Claude Code, VS Code" },
            { label: "Affiliation", value: "Independent (not Google)" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-14">
        <section>
          <SectionHeading
            eyebrow="Interactive Topology"
            title="See Antigravity align with Cursor, Codex, and VS Code"
            muted="on one shared codebase."
            description="Click any environment below to inspect how local saved edits flow across authorized team folders."
          />
          <MultiToolTopologyVisual />
        </section>

        <div className="rounded-xl border border-zinc-200 bg-surface-subtle px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <span>
            Independence note: Codiwi is an independent software product and is
            not affiliated with, sponsored by, or officially partnered with
            Google.
          </span>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/codiwi-vs-github"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Codiwi vs GitHub →
            </Link>
            <Link
              href="/claude-code-collaboration"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Claude Code workflow →
            </Link>
          </div>
        </div>

        <section>
          <SectionHeading
            eyebrow="Questions & answers"
            title="Frequently asked questions"
          />
          <FaqAccordion items={FAQS} openFirstCount={2} />
        </section>

        <CtaBanner
          eyebrow="Mixed-Editor Teams"
          title="Connect Antigravity, Cursor, Codex, and VS Code in one place."
          description="Read our 4-developer Team Vibe Coding guide or inspect the local sync lifecycle."
          primaryCta={{
            label: "Team Vibe Coding Guide",
            href: "/team-vibe-coding",
          }}
          secondaryCta={{
            label: "Real-Time Code Sync",
            href: "/real-time-code-sync",
          }}
        />
      </article>
    </SubpageLayout>
  );
}
