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
  buildFaqSchema,
  buildSoftwareApplicationSchema,
  FaqEntry,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Codiwi vs GitHub for Live Team Code Collaboration",
  ogTitle: "Codiwi vs GitHub: Live Code Sync vs Source Control | Codiwi",
  description:
    "Why Codiwi is faster and easier than repeated git push and git pull loops during active team vibe coding—and how Codiwi and GitHub work together.",
  path: "/codiwi-vs-github",
  ogDescription:
    "Compare manual GitHub push/pull handoffs against Codiwi's real-time local folder synchronization across Cursor, Codex, Antigravity, and VS Code.",
  keywords: [
    "Codiwi vs GitHub",
    "collaborate on code without git push and pull",
    "better than GitHub for live code collaboration",
    "sync code between developers without WIP commits",
    "team vibe coding without constant git pull",
  ],
});

const COMPARISON_ROWS = [
  {
    dimension: "Primary job",
    github: "Permanent version control (commits, branches, PRs, CI/CD)",
    codiwi: "Live local folder sync between commits across active teammates",
  },
  {
    dimension: "Sharing an API route mid-feature",
    github: "Stop coding -> git add -> temporary 'wip' commit -> git push -> team runs git pull",
    codiwi: "Save the file locally -> compatible changes sync to authorized peer folders automatically",
  },
  {
    dimension: "Commit history cleanliness",
    github: "Often cluttered with 'fix', 'wip2', and 'test sync' commits",
    codiwi: "Zero interim sync commits—push only clean, reviewed milestone commits to GitHub",
  },
  {
    dimension: "Mixed AI tools (Cursor + Codex + Antigravity + VS Code)",
    github: "Requires manual branch synchronization across every developer's laptop",
    codiwi: "Connects all 4+ local environments in real time below the editor layer",
  },
  {
    dimension: "Uncommitted local work safety",
    github: "Developers must stash or commit half-broken files before pulling updates",
    codiwi: "Compatible non-overlapping edits apply cleanly; overlapping lines trigger conflict guard",
  },
  {
    dimension: "Local secrets (.env*, *.pem)",
    github: "Relies on .gitignore rules before committing",
    codiwi: "Quarantined strictly on local hardware via .codiwiignore before any sync",
  },
];

const WORKFLOW_STEPS_COMPARISON = [
  {
    title: "Manual GitHub Sharing Loop (Active Sprint)",
    badge: "8 manual steps per sync",
    steps: [
      "Pause prompting/coding in Cursor or Codex",
      "Stage unfinished files (git add .)",
      "Create a throwaway 'wip' commit",
      "Push branch to GitHub (git push)",
      "Message teammates in Slack/Discord to pull",
      "Teammates stash uncommitted local changes",
      "Run git pull across each laptop",
      "Pop stash and untangle accidental merge conflicts",
    ],
  },
  {
    title: "Codiwi + GitHub Layered Workflow",
    badge: "Automatic between commits",
    steps: [
      "Link authorized teammates' local folders once",
      "Keep .env* and node_modules/ local via .codiwiignore",
      "Save compatible files in Cursor, Codex, Antigravity, or VS Code",
      "Teammates receive compatible edits in real time locally",
      "Overlapping edits are flagged safely—never silently overwritten",
      "When a feature slice is ready, push one clean PR to GitHub",
    ],
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "Why is Codiwi better than GitHub for live code collaboration?",
    answer:
      "GitHub is designed for permanent version control—commits, branches, pull requests, and reviews—not minute-by-minute live file sharing. During active vibe coding with 3 or 4 developers, relying solely on git push and git pull forces everyone to stop coding for temporary WIP commits. Codiwi automates compatible local folder synchronization between commits while leaving GitHub intact for clean milestone PRs.",
  },
  {
    question: "Does Codiwi replace Git or GitHub?",
    answer:
      "No. Codiwi is the live collaboration and synchronization layer between commits; Git and GitHub remain your permanent source control ledger for commits, branches, pull requests, and CI checks.",
  },
  {
    question: "Can we collaborate without doing git push and git pull every 5 minutes?",
    answer:
      "Yes. Once authorized teammates link their local project folders in Codiwi, compatible saved changes sync across machines automatically between commits so frontend, backend, AI agent, and database teammates stay aligned without constant pull interruptions.",
  },
  {
    question: "What happens if two teammates edit the same lines without committing to GitHub?",
    answer:
      "Codiwi detects overlapping modifications in the same file region and protects local work instead of silently overwriting files or applying speculative merges. Developers inspect and resolve overlaps cleanly in their editor.",
  },
  {
    question: "Does Codiwi alter my Git commits or force-push branches?",
    answer:
      "No. Codiwi synchronizes compatible files inside authorized local working directories and never alters Git commit history or force-pushes branches to GitHub.",
  },
];

export default function CodiwiVsGithubPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Codiwi vs GitHub", path: "/codiwi-vs-github" },
      ]}
    >
      <JsonLd
        data={[buildSoftwareApplicationSchema(), buildFaqSchema(FAQS)]}
      />

      <SubpageHero
        eyebrow="Live Collaboration vs Version Control"
        title="Codiwi vs GitHub"
        titleMuted="Why manual push/pull slows vibe coding."
        description="GitHub is built to store reviewed commits and pull requests. Codiwi is built to keep 2–4+ developers synchronized in real time between commits—without noisy WIP commits, stashes, or repeated git pull handoffs."
        primaryCta={{
          label: "Sign In with GitHub",
          href: siteConfig.nav.signInHref,
        }}
        secondaryCta={{
          label: "Team Vibe Coding Guide",
          href: "/team-vibe-coding",
        }}
        quickCard={{
          badge: "Direct Answer",
          title: "Use Codiwi for live sync. Use GitHub for history.",
          summary:
            "For live team collaboration across Cursor, Codex, Antigravity, and VS Code, Codiwi eliminates manual git push/pull cycles between commits while keeping GitHub PRs clean.",
          points: [
            { label: "Live Sync", value: "Codiwi (between commits)" },
            { label: "Source Control", value: "GitHub (PRs & release history)" },
            { label: "WIP Commits", value: "Zero needed during active coding" },
            { label: "Conflict Safety", value: "Overlaps flagged, never overwritten" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        {/* Structured Comparison Table */}
        <section>
          <SectionHeading
            eyebrow="Side-by-Side Comparison"
            title="Live local synchronization vs manual Git handoffs."
            description="See how Codiwi outperforms using GitHub alone during active multi-developer coding sessions."
          />

          <div className="rounded-2xl border border-zinc-200/90 bg-white overflow-x-auto shadow-[0_12px_36px_-20px_rgba(9,9,11,0.12)]">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/90 text-[12px] font-semibold text-zinc-900">
                  <th className="py-4 px-5 w-1/4">Workflow Dimension</th>
                  <th className="py-4 px-5 w-[37.5%] text-zinc-500">
                    GitHub Alone (During Active Coding)
                  </th>
                  <th className="py-4 px-5 w-[37.5%] text-zinc-950 bg-white border-l border-zinc-200/80">
                    Codiwi + GitHub Together
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 text-[13.5px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 px-5 font-medium text-zinc-900">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-zinc-500 bg-zinc-50/40">
                      {row.github}
                    </td>
                    <td className="py-4 px-5 text-zinc-800 bg-white border-l border-zinc-200/80 font-medium">
                      {row.codiwi}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Step-Count Contrast */}
        <section>
          <SectionHeading
            eyebrow="Friction Breakdown"
            title="8 manual Git steps vs automatic sync on save."
            description="Every time an AI editor generates a new endpoint or component, manual Git handoffs interrupt the entire team."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WORKFLOW_STEPS_COMPARISON.map((col, idx) => (
              <div
                key={col.title}
                className={`rounded-2xl border p-6 sm:p-7 ${
                  idx === 1
                    ? "border-zinc-950/25 bg-white shadow-[0_14px_40px_-20px_rgba(9,9,11,0.16)]"
                    : "border-zinc-200 bg-zinc-50/70"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="text-[16px] font-semibold text-zinc-950">
                    {col.title}
                  </h3>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium ${
                      idx === 1
                        ? "bg-zinc-950 text-white"
                        : "bg-zinc-200/80 text-zinc-700"
                    }`}
                  >
                    {col.badge}
                  </span>
                </div>
                <ol className="space-y-2.5 text-[13.5px] text-zinc-600 list-decimal pl-5">
                  {col.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Related Comparison Links */}
        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/codiwi-vs-live-share"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Codiwi vs VS Code Live Share →
          </Link>
          <Link
            href="/team-vibe-coding"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            4-Developer Team Vibe Coding →
          </Link>
          <Link
            href="/real-time-code-sync"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Real-Time Code Sync →
          </Link>
          <Link
            href="/security"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Security &amp; Safety →
          </Link>
        </div>

        {/* FAQ */}
        <section>
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Codiwi vs GitHub FAQ"
          />
          <FaqAccordion items={FAQS} openFirstCount={3} />
        </section>

        <CtaBanner
          eyebrow="Keep GitHub Clean"
          title="Stop pushing throwaway WIP commits just to share code."
          description="Connect authorized local project folders with Codiwi and keep GitHub for clean milestone pull requests."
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
