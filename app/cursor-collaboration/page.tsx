import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Cursor Team Collaboration",
  ogTitle: "Collaborate on a Shared Project Using Cursor — Codiwi",
  description:
    "How multiple developers can collaborate on the same project while working in Cursor alongside OpenAI Codex, Antigravity, or VS Code.",
  path: "/cursor-collaboration",
  ogDescription:
    "Keep Cursor workspaces synchronized with teammates using Cursor, Codex, Antigravity, or VS Code without manual snippet sharing.",
});

const FAQS: FaqEntry[] = [
  {
    question: "How can multiple developers use Cursor on the same project simultaneously?",
    answer:
      "Each developer runs Cursor locally on their own machine and links their project folder in Codiwi. As teammates save compatible updates—whether in Cursor or another editor—Codiwi keeps authorized local folders synchronized.",
  },
  {
    question: "Can one developer use Cursor while another teammate uses Codex or VS Code?",
    answer:
      "Yes. Codiwi works at the shared project folder level, allowing Cursor users to collaborate cleanly with teammates running OpenAI Codex, Google Antigravity, or Visual Studio Code on the same codebase.",
  },
  {
    question: "Is Codiwi officially affiliated with Cursor?",
    answer:
      "No. Codiwi is an independent collaboration and synchronization layer and is not affiliated with, endorsed by, or officially partnered with Cursor (Anysphere).",
  },
];

export default function CursorCollaborationPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Cursor Collaboration", path: "/cursor-collaboration" },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl">
          <p className="text-[13px] font-medium text-zinc-400 mb-2">
            Multi-developer Cursor workflow
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.1]">
            Collaborate on a shared project while working in Cursor.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Cursor speeds up individual coding on your machine. Codiwi connects
            authorized team workspaces so Cursor users and teammates in other
            tools stay aligned on the same project.
          </p>
        </header>

        <section className="mt-10 rounded-xl border border-zinc-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-zinc-950">
            The gap when teams code in Cursor
          </h2>
          <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
            When two or three engineers iterate rapidly with AI-assisted edits in
            Cursor, local files evolve quickly between commits. Without shared
            workspace synchronization, frontend engineers wait on pushed branches,
            paste generated TypeScript interfaces over chat, or hit conflicts
            when merging parallel sessions.
          </p>
        </section>

        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Keep your Cursor setup",
              body: "No workspace lock-in or switching editors. Continue editing and generating changes inside your local Cursor folder.",
            },
            {
              step: "02",
              title: "Connect teammates across tools",
              body: "Collaborate seamlessly whether your teammates also use Cursor or prefer OpenAI Codex, Antigravity, or VS Code.",
            },
            {
              step: "03",
              title: "Guard against silent overwrites",
              body: "Compatible saved files sync cleanly across authorized folders while overlapping edits are caught before local work is lost.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-zinc-200 bg-white p-6"
            >
              <span className="font-mono text-xs text-zinc-400">{item.step}</span>
              <h2 className="text-base font-semibold text-zinc-950 mt-2 mb-1.5">
                {item.title}
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </section>

        <p className="mt-8 text-xs text-zinc-400">
          Note: Codiwi is an independent software product and is not affiliated
          with, sponsored by, or officially partnered with Cursor or Anysphere.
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
            href="/codex-collaboration"
            className="px-4 py-2 rounded-lg border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900"
          >
            See Codex Collaboration →
          </Link>
          <Link
            href="/docs"
            className="px-4 py-2 rounded-lg bg-zinc-950 text-white font-medium hover:bg-zinc-800"
          >
            Setup Guide
          </Link>
        </div>
      </article>
    </SubpageLayout>
  );
}
