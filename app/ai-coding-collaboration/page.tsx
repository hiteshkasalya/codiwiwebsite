import type { Metadata } from "next";
import Image from "next/image";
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
  title: "AI Coding Collaboration Platform for Teams",
  ogTitle: "AI Coding Collaboration Platform for Mixed-Editor Teams | Codiwi",
  description:
    "Connect developers using Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code on one shared project. Keep authorized local folders synchronized.",
  path: "/ai-coding-collaboration",
  ogDescription:
    "Codiwi connects developers using different AI coding environments and keeps compatible saved changes synchronized across authorized local folders.",
  keywords: [
    "AI coding collaboration platform",
    "collaborative AI coding",
    "AI coding team collaboration",
    "Codiwi collaboration",
  ],
});

const FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer:
      "Codiwi is a real-time collaboration and code synchronization layer for software teams using different AI coding environments. It connects authorized developers' local project folders so compatible saved changes stay synchronized without replacing Git or GitHub.",
  },
  {
    question:
      "Can multiple developers use Cursor and Codex on the same project?",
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

const TEAM_ROLES = [
  {
    role: "Frontend developer",
    tool: "Cursor",
    logo: "/logos/cursor.svg",
    scope: "src/components/CheckoutModal.tsx",
    detail:
      "Saves component edits locally; backend and API teammates immediately inspect updated interfaces without waiting for temporary WIP commits.",
  },
  {
    role: "Backend developer",
    tool: "OpenAI Codex",
    logo: "/logos/codex.svg",
    scope: "api/routes/sessions.py",
    detail:
      "Generates and saves endpoint logic locally; frontend teammates wire real payload signatures in parallel.",
  },
  {
    role: "Workflow & auth engineer",
    tool: "Google Antigravity",
    logo: "/logos/antigravity.svg",
    scope: "lib/auth-handoff.ts",
    detail:
      "Builds authentication and service modules concurrently while receiving schema updates cleanly from teammates.",
  },
  {
    role: "Database engineer",
    tool: "Visual Studio Code",
    logo: "/logos/vscode.svg",
    scope: "prisma/schema.prisma",
    detail:
      "Updates schema definitions inside VS Code while compatible saved updates flow across authorized peer folders.",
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

      <SubpageHero
        eyebrow="AI coding collaboration platform"
        title="Different AI tools. Different developers."
        titleMuted="One connected project."
        description="Codiwi connects developers using different AI coding environments—Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code—and keeps compatible saved changes synchronized across authorized local folders."
        primaryCta={{
          label: "How Sync Works",
          href: "/real-time-code-sync",
        }}
        secondaryCta={{
          label: "Read Documentation",
          href: "/docs",
        }}
        quickCard={{
          badge: "Direct Answer",
          title: "The collaboration layer below every editor",
          summary:
            "Every AI coding editor writes regular source files to a local folder. Codiwi connects authorized team folders between commits while GitHub preserves permanent commit history.",
          points: [
            { label: "Environments", value: "Cursor, Codex, Antigravity, VS Code" },
            { label: "Sync unit", value: "Compatible saved files" },
            { label: "Conflict rule", value: "Protect local edits (no blind overwrite)" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        {/* Interactive Multi-Tool Topology */}
        <section>
          <SectionHeading
            eyebrow="Interactive architecture"
            title="Inspect how mixed tools stay aligned"
            muted="on one codebase."
            description="Select any environment below to inspect what happens when each developer saves compatible updates to disk."
          />
          <MultiToolTopologyVisual />
        </section>

        {/* What Codiwi IS vs IS NOT Architectural Split */}
        <section>
          <SectionHeading
            eyebrow="Product clarity"
            title="Built strictly for folder-level collaboration,"
            muted="not editor lock-in."
          />
          <div className="rounded-2xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            <div className="bg-white p-7 sm:p-8">
              <h3 className="text-lg font-semibold text-zinc-950 mb-4">
                What Codiwi does
              </h3>
              <ul className="space-y-3 text-sm text-zinc-600 leading-relaxed">
                <li>
                  <strong className="text-zinc-950">
                    Connects authorized local folders:
                  </strong>{" "}
                  Links each teammate&apos;s project folder cleanly without changing
                  how local tools edit files on disk.
                </li>
                <li>
                  <strong className="text-zinc-950">
                    Synchronizes compatible saved changes:
                  </strong>{" "}
                  Propagates non-conflicting updates automatically across peers.
                </li>
                <li>
                  <strong className="text-zinc-950">
                    Protects overlapping edits:
                  </strong>{" "}
                  Detects conflicts before silently overwriting local work.
                </li>
                <li>
                  <strong className="text-zinc-950">Works alongside GitHub:</strong>{" "}
                  Verifies identity with GitHub OAuth while preserving Git branches
                  and pull requests.
                </li>
              </ul>
            </div>

            <div className="bg-surface-subtle p-7 sm:p-8">
              <h3 className="text-lg font-semibold text-zinc-950 mb-4">
                What Codiwi is not
              </h3>
              <ul className="space-y-3 text-sm text-zinc-600 leading-relaxed">
                <li>
                  <strong className="text-zinc-950">
                    Not an AI coding model:
                  </strong>{" "}
                  Codiwi never competes with or replaces coding LLMs.
                </li>
                <li>
                  <strong className="text-zinc-950">
                    Not another AI code editor:
                  </strong>{" "}
                  Teams keep coding inside Cursor, Codex, Antigravity, or VS Code.
                </li>
                <li>
                  <strong className="text-zinc-950">
                    Not a replacement for GitHub:
                  </strong>{" "}
                  Commits, pull requests, and reviews stay inside Git and GitHub.
                </li>
                <li>
                  <strong className="text-zinc-950">
                    Not a project management tool:
                  </strong>{" "}
                  Focused strictly on workspace synchronization.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Architectural Comparison Ledger: AI Tools vs GitHub vs Codiwi */}
        <section>
          <SectionHeading
            eyebrow="Role boundaries"
            title="AI tools, GitHub, and Codiwi"
            muted="compared side by side."
          />
          <div className="rounded-2xl border border-zinc-200/90 bg-white overflow-hidden">
            <div className="hidden md:grid md:grid-cols-3 bg-zinc-50/90 border-b border-zinc-200/80 text-[12px] font-mono uppercase tracking-wider text-zinc-500">
              <div className="px-6 py-3.5">AI Coding Environments</div>
              <div className="px-6 py-3.5 border-l border-zinc-200/80">
                Codiwi Collaboration Layer
              </div>
              <div className="px-6 py-3.5 border-l border-zinc-200/80">
                Git &amp; GitHub
              </div>
            </div>
            <div className="divide-y divide-zinc-200/80 text-sm">
              {[
                {
                  a: "Cursor, OpenAI Codex, Antigravity, VS Code",
                  b: "Desktop sync layer connecting authorized peer folders",
                  c: "Permanent repository host & CI review ledger",
                },
                {
                  a: "Author code & run prompts on one machine",
                  b: "Keep compatible saved files aligned across laptops",
                  c: "Record intentional commits, branches, & PR approvals",
                },
                {
                  a: "Reads and saves standard project files on disk",
                  b: "Flags overlapping changes & isolates .env via .codesyncignore",
                  c: "Enforces release history & team merge gates",
                },
              ].map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80"
                >
                  <div className="px-6 py-4 text-zinc-600">{row.a}</div>
                  <div className="px-6 py-4 text-zinc-950 font-medium bg-zinc-50/40">
                    {row.b}
                  </div>
                  <div className="px-6 py-4 text-zinc-600">{row.c}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Concrete Team Roles */}
        <section>
          <SectionHeading
            eyebrow="Multi-role team example"
            title="Four developers, four environments,"
            muted="one shared project."
          />
          <div className="rounded-2xl border border-zinc-200/90 bg-white divide-y divide-zinc-200/80 overflow-hidden">
            {TEAM_ROLES.map((row) => (
              <div
                key={row.role}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-4.5 items-center text-sm hover:bg-zinc-50/60 transition-colors"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-50 border border-zinc-200/80 flex items-center justify-center p-1.5 shrink-0">
                    <Image
                      src={row.logo}
                      alt={row.tool}
                      width={16}
                      height={16}
                      unoptimized
                      className="w-4 h-4 object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-zinc-950">{row.role}</div>
                    <div className="text-xs text-zinc-400">{row.tool}</div>
                  </div>
                </div>
                <div className="md:col-span-3">
                  <code className="font-mono text-xs text-zinc-700 bg-zinc-100 px-2 py-1 rounded">
                    {row.scope}
                  </code>
                </div>
                <div className="md:col-span-5 text-zinc-600 leading-relaxed">
                  {row.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <SectionHeading
            eyebrow="Answer-first FAQ"
            title="Questions about AI coding collaboration"
          />
          <FaqAccordion items={FAQS} openFirstCount={2} />
        </section>

        {/* Quick Related Links */}
        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/team-vibe-coding"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Team Vibe Coding Guide →
          </Link>
          <Link
            href="/cursor-collaboration"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Cursor Collaboration →
          </Link>
          <Link
            href="/codex-collaboration"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Codex Collaboration →
          </Link>
          <Link
            href="/antigravity-collaboration"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Antigravity Collaboration →
          </Link>
          <Link
            href="/claude-code-collaboration"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Claude Code Collaboration →
          </Link>
          <Link
            href="/codiwi-vs-github"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Codiwi vs GitHub →
          </Link>
          <Link
            href="/use-cases"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Explore Team Use Cases →
          </Link>
        </div>

        <CtaBanner
          eyebrow="Explore further"
          title="Understand the local sync & conflict guard engine."
          description="Inspect how saved files pass through .codesyncignore filtering, compatibility checks, and offline recovery."
          primaryCta={{
            label: "Inspect Real-Time Sync",
            href: "/real-time-code-sync",
          }}
          secondaryCta={{ label: "Read Documentation", href: "/docs" }}
        />
      </article>
    </SubpageLayout>
  );
}
