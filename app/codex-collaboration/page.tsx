import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "OpenAI Codex Team Collaboration",
  ogTitle: "Collaborate Using OpenAI Codex Across Your Team — Codiwi",
  description:
    "How teams synchronize code between OpenAI Codex workflows and teammates using Cursor, Google Antigravity, or Visual Studio Code.",
  path: "/codex-collaboration",
  ogDescription:
    "Connect local project folders so backend and CLI edits created with OpenAI Codex stay aligned with teammates using Cursor or VS Code.",
});

const FAQS: FaqEntry[] = [
  {
    question: "How can I synchronize code between OpenAI Codex and Cursor?",
    answer:
      "Connect each teammate's local project directory to the same Codiwi workspace. When a backend developer saves changes created in OpenAI Codex, compatible updates flow to the Cursor user's local project folder without manual copy-paste or temporary commits.",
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

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl">
          <p className="text-[13px] font-medium text-zinc-400 mb-2">
            Cross-environment Codex workflow
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.1]">
            Collaborate with OpenAI Codex alongside any editor.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed">
            When backend or infrastructure engineers use OpenAI Codex while
            frontend teammates build in Cursor or VS Code, Codiwi bridges their
            authorized local project folders in real time.
          </p>
        </header>

        <section className="mt-10 rounded-xl border border-zinc-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-zinc-950">
            Connecting CLI &amp; agent outputs with the rest of your team
          </h2>
          <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
            Developers using CLI-first or task-based workflows like OpenAI Codex
            frequently generate endpoints, services, or schema updates directly
            inside their local repository folder. Without a shared local
            synchronization layer, teammates in GUI editors remain out of sync
            until branches are pushed. Codiwi observes compatible saved files in
            your connected project tree and delivers updates straight to
            teammates&apos; local folders.
          </p>
        </section>

        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-zinc-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-zinc-950 mb-2">
              Mixed-tool collaboration without migration
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Backend developers do not have to abandon Codex workflows, and UI
              developers do not have to leave Cursor, Antigravity, or VS Code.
              Everyone keeps their preferred tool while contributing to the same
              live local codebase.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-zinc-950 mb-2">
              GitHub stays your permanent history
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Once a feature is ready, review diffs, run tests, and commit
              normally to GitHub without cluttering history with interim sync
              commits.
            </p>
          </div>
        </section>

        <p className="mt-8 text-xs text-zinc-400">
          Note: Codiwi is an independent product and is not affiliated with,
          endorsed by, or officially partnered with OpenAI.
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-5">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <div
                key={item.question}
                className="rounded-xl border border-zinc-200 bg-white p-6"
              >
                <h3 className="text-base font-semibold text-zinc-950">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3 text-sm">
          <Link
            href="/cursor-collaboration"
            className="px-4 py-2 rounded-lg border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900"
          >
            See Cursor Collaboration →
          </Link>
          <Link
            href="/real-time-code-sync"
            className="px-4 py-2 rounded-lg border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900"
          >
            How Local Sync Works →
          </Link>
        </div>
      </article>
    </SubpageLayout>
  );
}
