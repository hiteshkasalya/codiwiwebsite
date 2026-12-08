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
import { SyncEngineSimulator } from "@/components/WorkflowVisuals";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Claude Code Team Collaboration & Local Sync",
  ogTitle: "Collaborate Using Claude Code CLI Alongside GUI Editors | Codiwi",
  description:
    "How engineers using Claude Code in the terminal synchronize saved local edits with teammates working in Cursor, OpenAI Codex, Antigravity, or VS Code.",
  path: "/claude-code-collaboration",
  ogDescription:
    "Keep CLI edits generated with Claude Code aligned across authorized local project folders without constant temporary commits or manual git pull cycles.",
  keywords: [
    "Claude Code collaboration",
    "Claude Code team workflow",
    "sync Claude Code with Cursor",
    "CLI AI coding team sync",
  ],
});

const FAQS: FaqEntry[] = [
  {
    question: "How can Claude Code CLI users collaborate with Cursor or VS Code teammates?",
    answer:
      "Because Claude Code writes standard edits directly to files in your local repository folder, linking that local folder in Codiwi keeps compatible saved changes synchronized with teammates using Cursor, OpenAI Codex, Google Antigravity, or VS Code.",
  },
  {
    question: "What happens if Claude Code and a teammate edit the same file?",
    answer:
      "Non-overlapping compatible edits synchronize cleanly. If edits overlap in the same lines or region before syncing, Codiwi detects the overlap and protects local changes rather than silently overwriting anyone's work.",
  },
  {
    question: "Is Codiwi officially affiliated with Anthropic or Claude?",
    answer:
      "No. Codiwi is an independent developer tool and is not affiliated with, sponsored by, or partnered with Anthropic.",
  },
];

export default function ClaudeCodeCollaborationPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Claude Code Collaboration",
          path: "/claude-code-collaboration",
        },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <SubpageHero
        eyebrow="Terminal Agent + Team Sync"
        title="Collaborate with Claude Code"
        titleMuted="without blocking your team."
        description="When an engineer drives refactors or backend endpoints via Claude Code in the terminal, Codiwi syncs compatible saved edits across teammates' local folders in Cursor, Antigravity, Codex, and VS Code."
        primaryCta={{ label: "Codiwi vs GitHub", href: "/codiwi-vs-github" }}
        secondaryCta={{
          label: "Codiwi vs Live Share",
          href: "/codiwi-vs-live-share",
        }}
        quickCard={{
          badge: "CLI-to-GUI Sync",
          title: "Bridge terminal saves to GUI workspaces",
          summary:
            "Every terminal save passes through .codesyncignore filtering and overlap verification before applying to authorized peer folders.",
          points: [
            { label: "Sync Model", value: "Local directory watching" },
            { label: "Secrets Rule", value: ".codesyncignore keeps .env* local" },
            { label: "Affiliation", value: "Independent (not Anthropic)" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-14">
        <section>
          <SectionHeading
            eyebrow="Lifecycle & Safety"
            title="Inspect how CLI file writes sync safely"
            muted="with conflict protection."
            description="Switch between compatible saves, overlapping edit protection, .codesyncignore isolation, and offline reconnect."
          />
          <SyncEngineSimulator />
        </section>

        <div className="rounded-xl border border-zinc-200 bg-surface-subtle px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <span>
            Independence note: Codiwi is an independent developer tool and is
            not affiliated with, sponsored by, or officially partnered with
            Anthropic.
          </span>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/antigravity-collaboration"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Antigravity collaboration →
            </Link>
            <Link
              href="/team-vibe-coding"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Team vibe coding →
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
          eyebrow="Terminal & GUI Aligned"
          title="Keep CLI agents and visual editors synced on one project."
          description="Explore how Codiwi complements GitHub or review our security and .codesyncignore controls."
          primaryCta={{
            label: "Codiwi vs GitHub",
            href: "/codiwi-vs-github",
          }}
          secondaryCta={{
            label: "Security & Safety",
            href: "/security",
          }}
        />
      </article>
    </SubpageLayout>
  );
}
