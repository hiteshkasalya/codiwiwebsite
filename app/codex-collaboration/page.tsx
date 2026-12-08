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
import { EditorBridgeInteractive } from "@/components/WorkflowVisuals";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Codex Team Collaboration with Cursor and VS Code",
  ogTitle: "Collaborate Using OpenAI Codex Across Your Team | Codiwi",
  description:
    "Use Codex and Cursor on the same team project. Share compatible local changes with Codiwi without constant Git push and pull, then review the PR on GitHub.",
  path: "/codex-collaboration",
  ogDescription:
    "Connect local project folders so backend and CLI edits created with OpenAI Codex stay aligned with teammates using Cursor or VS Code.",
  keywords: [
    "OpenAI Codex collaboration",
    "collaborate using Codex and Cursor",
    "sync Codex local changes",
    "Codex team workflow",
  ],
});

const FAQS: FaqEntry[] = [
  {
    question: "How can my team use Codex and Cursor on the same project without constant Git push and pull?",
    answer:
      "Start from the same Git revision and connect both local project folders to one Codiwi workspace. Codiwi syncs compatible saved files between the Codex and Cursor users so each teammate can test locally before opening a GitHub pull request.",
  },
  {
    question: "Does Codiwi integrate with OpenAI servers or replace Codex?",
    answer:
      "No. Codiwi is a local workspace synchronization layer, not an AI model or OpenAI product. You run Codex as usual on your machine, and Codiwi handles project folder synchronization between authorized teammates.",
  },
  {
    question: "Is Codiwi officially partnered with OpenAI?",
    answer:
      "No. Codiwi is an independent developer tool and has no official partnership, sponsorship, or affiliation with OpenAI.",
  },
];

export default function CodexCollaborationPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Codex Collaboration", path: "/codex-collaboration" },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <SubpageHero
        eyebrow="Cross-environment Codex workflow"
        title="Codex team collaboration"
        titleMuted="with Cursor and VS Code"
        description={FAQS[0].answer}
        primaryCta={{
          label: "Download Codiwi",
          href: "/#download",
        }}
        secondaryCta={{
          label: "See Cursor Workflow",
          href: "/cursor-collaboration",
        }}
        quickCard={{
          badge: "CLI & GUI Alignment",
          title: "Bridge CLI task outputs to GUI editors",
          summary:
            "Keep terminal-first workflows running cleanly while UI teammates import newly saved API endpoints and typed schemas locally.",
          points: [
            { label: "Sync model", value: "Local directory level" },
            { label: "Compatible UI", value: "Cursor, Antigravity, VS Code" },
            { label: "Affiliation", value: "Independent (not OpenAI)" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-14">
        <section>
          <SectionHeading
            eyebrow="Setup"
            title="Connect two local projects and verify the first sync"
          />
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600">
            <li>Check out the same Git revision on both machines. Open one copy in Cursor and run Codex in the other.</li>
            <li>Connect the two project folders in Codiwi. Check the <code>.codesyncignore</code> rules before sharing files.</li>
            <li>Have Codex update and save a test file. Check that the new content appears in Cursor’s local copy.</li>
            <li>Run your project’s local tests. Review overlapping file changes if Codiwi flags them, then open a GitHub pull request when the work is ready.</li>
          </ol>
          <Link className="mt-4 inline-block text-sm font-medium underline underline-offset-4" href="/codiwi-vs-github">
            Compare Codiwi and GitHub for live collaboration
          </Link>
        </section>
        <section>
          <SectionHeading
            eyebrow="Interactive split bridge"
            title="Watch Codex outputs align cleanly"
            muted="with teammate workspaces."
            description="Inspect how saved Python, API, or service code generated with Codex becomes immediately testable locally."
          />
          <EditorBridgeInteractive initialScenarioId="codex-vscode" />
        </section>

        <section className="rounded-2xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="bg-white p-7 sm:p-8">
            <span className="font-mono text-[11px] text-zinc-400 block mb-2">
              MIXED WORKFLOWS
            </span>
            <h2 className="text-lg font-semibold text-zinc-950 mb-2">
              Mixed-tool collaboration without migration
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Backend developers keep terminal and CLI Codex workflows intact,
              and UI developers stay inside Cursor, Antigravity, or VS Code.
              Everyone contributes cleanly to the same synchronized project.
            </p>
          </div>
          <div className="bg-surface-subtle p-7 sm:p-8">
            <span className="font-mono text-[11px] text-zinc-400 block mb-2">
              VERSION CONTROL
            </span>
            <h2 className="text-lg font-semibold text-zinc-950 mb-2">
              GitHub stays your permanent history
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Once a slice passes local testing across teammates, stage clean
              commits, review diffs, and open GitHub pull requests without
              cluttering history with interim sync commits.
            </p>
          </div>
        </section>

        <div className="rounded-xl border border-zinc-200 bg-surface-subtle px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <span>
            Independence note: Codiwi is an independent developer tool and is
            not affiliated with, endorsed by, or officially partnered with
            OpenAI.
          </span>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/team-vibe-coding"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Team vibe coding →
            </Link>
            <Link
              href="/docs"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Setup docs →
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
          eyebrow="Explore mixed teams"
          title="Connect Cursor frontend and Codex backend in one folder."
          description="Read our engineering guide on mixed-tool parallel collaboration or check real team use cases."
          primaryCta={{
            label: "Download Codiwi",
            href: "/#download",
          }}
          secondaryCta={{
            label: "AI Coding Collaboration",
            href: "/ai-coding-collaboration",
          }}
        />
      </article>
    </SubpageLayout>
  );
}
