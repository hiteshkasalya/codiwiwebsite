import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Coding Collaboration Platform",
  description:
    "Connect developers using Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code on one shared project. Keep authorized local folders synchronized.",
  path: "/ai-coding-collaboration",
  ogDescription:
    "Codiwi connects developers using different AI coding environments and keeps compatible saved changes synchronized across authorized local folders.",
});

const FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer:
      "Codiwi is a real-time collaboration and code synchronization layer for software teams using different AI coding environments. It connects authorized developers' local project folders so compatible saved changes stay synchronized without replacing Git or GitHub.",
  },
  {
    question: "Can multiple developers use Cursor and Codex on the same project?",
    answer:
      "Yes. Because Codiwi operates on the shared local project folder rather than forcing a single editor, one teammate can build frontend code in Cursor while another works on backend routes in OpenAI Codex, and both see compatible saved changes locally.",
  },
  {
    question: "How is Codiwi different from Cursor, Codex, and GitHub?",
    answer:
      "Cursor, OpenAI Codex, Antigravity, and VS Code are environments for writing code. GitHub stores commit history, branches, and pull requests. Codiwi connects authorized local project trees across teammates between commits so everyone builds against the current project state.",
  },
  {
    question: "Does Codiwi automatically merge conflicting edits with AI?",
    answer:
      "No. Codiwi synchronizes compatible saved changes automatically and detects overlapping changes to protect local work rather than silently overwriting files or performing speculative merges.",
  },
];

export default function AiCodingCollaborationPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "AI Coding Collaboration", path: "/ai-coding-collaboration" },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl">
          <p className="text-[13px] font-medium text-zinc-400 mb-2">
            AI coding collaboration platform
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.1]">
            Different AI tools. Different developers. One connected project.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Codiwi connects developers using different AI coding environments
            and keeps their shared local project synchronized—without forcing
            your entire team onto the same editor.
          </p>
        </header>

        {/* Answer-first summary */}
        <section className="mt-12 rounded-xl border border-zinc-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
            What is an AI coding collaboration layer?
          </h2>
          <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
            Modern software teams rarely standardize on one AI coding tool.
            One engineer builds UI in{" "}
            <strong className="text-zinc-900">Cursor</strong>, another writes
            API handlers with{" "}
            <strong className="text-zinc-900">OpenAI Codex</strong>, a third
            works in <strong className="text-zinc-900">Google Antigravity</strong>,
            and another inspects schemas in{" "}
            <strong className="text-zinc-900">Visual Studio Code</strong>. Because
            each tool operates on an isolated local directory, changes stay stuck
            on one laptop until someone commits, pushes, and tells teammates to
            run <code className="font-mono text-zinc-900">git pull</code>.
          </p>
          <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
            Codiwi sits underneath those workflows as a dedicated collaboration
            and synchronization layer. It connects authorized local folders so
            compatible saved edits reach teammates automatically, while Git and
            GitHub remain your permanent source of truth for commits, branches,
            and pull requests.
          </p>
        </section>

        {/* What Codiwi IS and IS NOT */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-zinc-950">
              What Codiwi does
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-600 leading-relaxed">
              <li>
                <strong className="text-zinc-900">Connects authorized local folders:</strong>{" "}
                Links each developer&apos;s chosen project folder cleanly without
                changing how editors read or write files on disk.
              </li>
              <li>
                <strong className="text-zinc-900">Synchronizes compatible saved changes:</strong>{" "}
                Delivers non-conflicting updates across connected team members.
              </li>
              <li>
                <strong className="text-zinc-900">Protects overlapping edits:</strong>{" "}
                Detects conflicting file edits before overwriting local work.
              </li>
              <li>
                <strong className="text-zinc-900">Works alongside GitHub:</strong>{" "}
                Connects via GitHub OAuth while keeping your Git history and PR
                process intact.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-zinc-950">
              What Codiwi is not
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-600 leading-relaxed">
              <li>
                <strong className="text-zinc-900">Not an AI coding model:</strong>{" "}
                Codiwi does not generate code or compete with LLMs.
              </li>
              <li>
                <strong className="text-zinc-900">Not another AI code editor:</strong>{" "}
                You continue writing code in Cursor, Codex, Antigravity, or VS Code.
              </li>
              <li>
                <strong className="text-zinc-900">Not a replacement for GitHub:</strong>{" "}
                Commits, pull requests, code review, and release history still live in Git/GitHub.
              </li>
              <li>
                <strong className="text-zinc-900">Not a project management suite:</strong>{" "}
                Built strictly around local workspace synchronization.
              </li>
            </ul>
          </div>
        </section>

        {/* Concrete multi-tool team example */}
        <section className="mt-12 rounded-xl border border-zinc-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200 bg-zinc-50/80">
            <h2 className="text-base font-semibold text-zinc-950">
              Example: Four developers, four coding environments, one codebase
            </h2>
          </div>
          <div className="divide-y divide-zinc-200/80">
            {[
              {
                role: "Frontend developer",
                tool: "Cursor",
                scope: "UI components & checkout modals",
                detail:
                  "Saves component edits locally; backend and API teammates immediately see updated interfaces without waiting for WIP commits.",
              },
              {
                role: "Backend developer",
                tool: "OpenAI Codex",
                scope: "API routes & session endpoints",
                detail:
                  "Generates and saves endpoint logic locally; frontend teammates can integrate against real route signatures immediately.",
              },
              {
                role: "Auth & workflow engineer",
                tool: "Google Antigravity",
                scope: "Authentication & service logic",
                detail:
                  "Works concurrently on auth handoffs and service modules while receiving schema updates from database teammates.",
              },
              {
                role: "Database engineer",
                tool: "Visual Studio Code",
                scope: "Schema & migrations",
                detail:
                  "Updates schema definitions in VS Code while Codiwi propagates compatible saved updates across authorized project folders.",
              },
            ].map((row) => (
              <div
                key={row.role}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-4 text-sm"
              >
                <div className="md:col-span-3 font-medium text-zinc-950">
                  {row.role} · <span className="text-zinc-500">{row.tool}</span>
                </div>
                <div className="md:col-span-3 font-mono text-xs text-zinc-600 flex items-center">
                  {row.scope}
                </div>
                <div className="md:col-span-6 text-zinc-600 leading-relaxed">
                  {row.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related workflow comparison table */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-4">
            How Codiwi compares to existing parts of your stack
          </h2>
          <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50/80 border-b border-zinc-200 text-zinc-600">
                  <tr>
                    <th className="py-3 px-5 font-medium">Category</th>
                    <th className="py-3 px-5 font-medium">Primary Role</th>
                    <th className="py-3 px-5 font-medium">Examples</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/80 text-zinc-600">
                  <tr>
                    <td className="py-3.5 px-5 font-medium text-zinc-950">
                      AI Code Editors &amp; Agents
                    </td>
                    <td className="py-3.5 px-5">
                      Write, refactor, and test code locally
                    </td>
                    <td className="py-3.5 px-5">
                      Cursor, OpenAI Codex, Antigravity, VS Code
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-medium text-zinc-950">
                      Local Collaboration Layer
                    </td>
                    <td className="py-3.5 px-5">
                      Synchronize compatible saved edits across authorized teammates&apos; folders
                    </td>
                    <td className="py-3.5 px-5 font-medium text-zinc-950">
                      Codiwi
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-medium text-zinc-950">
                      Version Control &amp; Hosting
                    </td>
                    <td className="py-3.5 px-5">
                      Store commit history, branches, PRs, and CI/CD
                    </td>
                    <td className="py-3.5 px-5">Git, GitHub</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Direct FAQ Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-5">
            Common questions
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

        {/* Internal Cross-Links */}
        <section className="mt-12 rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-zinc-950">
              Explore Codiwi workflows in detail
            </h2>
            <p className="text-sm text-zinc-500 mt-0.5">
              See how file sync, conflict checks, Cursor, and Codex workflows operate.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 text-sm">
            <Link
              href="/real-time-code-sync"
              className="px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
            >
              Real-Time Sync →
            </Link>
            <Link
              href="/cursor-collaboration"
              className="px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
            >
              Cursor Teams →
            </Link>
            <Link
              href="/codex-collaboration"
              className="px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
            >
              Codex Teams →
            </Link>
            <Link
              href="/docs"
              className="px-3.5 py-2 rounded-lg bg-zinc-950 text-white font-medium hover:bg-zinc-800 transition-colors"
            >
              Read Docs
            </Link>
          </div>
        </section>
      </article>
    </SubpageLayout>
  );
}
