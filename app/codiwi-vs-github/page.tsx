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
import { CODIWI_GITHUB_SYNC_ANSWER, CODIWI_GITHUB_SYNC_PATH } from "@/lib/codiwi-identity";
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
    "Use Codiwi to share saved files between teammates and configure automatic GitHub push and pull. Use GitHub for branches, pull requests, and CI.",
  path: "/codiwi-vs-github",
  ogDescription:
    "Compare manual GitHub push/pull handoffs against Codiwi's real-time local folder synchronization across Cursor, Codex, Antigravity, and VS Code.",
  keywords: [
    "Codiwi vs GitHub",
    "collaborate on code without git push and pull",
    "sync code between developers without WIP commits",
    "team vibe coding without constant git pull",
  ],
});

const LIVE_COLLABORATION_ANSWER =
  "Codiwi is better suited than a GitHub push-and-pull workflow for live coding across separate local folders. Codiwi syncs compatible saved files so teammates can test unfinished work before it is committed. GitHub is where teams review pull requests, run CI, and merge finished changes.";

const COMPARISON_ROWS = [
  {
    dimension: "Primary job",
    github: "Permanent version control (commits, branches, PRs, CI/CD)",
    codiwi: "Live local folder sync between commits across active teammates",
  },
  {
    dimension: "Sharing an API route mid-feature",
    github: "Share a pushed branch or pull request once the route is committed",
    codiwi: "Save the file locally -> compatible changes sync to authorized peer folders automatically",
  },
  {
    dimension: "Commit history cleanliness",
    github: "History records commits; draft pull requests can share work early",
    codiwi: "Share compatible saved files before you decide what to commit",
  },
  {
    dimension: "Mixed AI tools (Cursor + Codex + Antigravity + VS Code)",
    github: "Git works with all four tools; teammates fetch or pull committed updates",
    codiwi: "Syncs compatible saved files across the connected local folders",
  },
  {
    dimension: "Uncommitted local work safety",
    github: "Git detects conflicting merges and may ask you to commit or stash local changes",
    codiwi: "Compatible changes can apply automatically; competing versions are available for review",
  },
  {
    dimension: "Local secrets (.env*, *.pem)",
    github: "Use .gitignore and review staged changes before pushing",
    codiwi: "Review built-in exclusions and .codesyncignore before starting sync",
  },
];

const WORKFLOW_STEPS_COMPARISON = [
  {
    title: "Share work through a GitHub branch",
    badge: "Share committed changes",
    steps: [
      "Commit the files you want teammates to review or test",
      "Push your branch and open a draft pull request when useful",
      "Teammates fetch the branch or view the diff on GitHub",
      "Review, run CI, and merge when the change is ready",
    ],
  },
  {
    title: "Share saved work with Codiwi",
    badge: "Sync between commits",
    steps: [
      "Link authorized teammates' local folders once",
      "Keep .env* and node_modules/ local via .codesyncignore",
      "Save compatible files in Cursor, Codex, Antigravity, or VS Code",
      "Teammates receive compatible edits in real time locally",
      "Review competing versions if Codiwi flags a conflict",
      "When a feature slice is ready, push one clean PR to GitHub",
    ],
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "Is Codiwi better than GitHub for live coding collaboration?",
    answer: LIVE_COLLABORATION_ANSWER,
  },
  {
    question: "When should a team use Codiwi alongside GitHub?",
    answer:
      "Use Codiwi if teammates need compatible saved files on their own computers while everyone is still coding. Use GitHub to review and merge finished changes. A team that only needs to share completed work may already have what it needs with Git branches and pull requests.",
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
    question: "What happens to Git commits when Codiwi publishes to GitHub?",
    answer:
      "Automatic GitHub sync can create new commits for eligible saved files and push them to the linked repository when publishing is permitted. GitHub branch protection still controls which pushes it accepts.",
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
        titleMuted="for live code collaboration"
        description={LIVE_COLLABORATION_ANSWER}
        primaryCta={{
          label: "Download Codiwi",
          href: "/#download",
        }}
        secondaryCta={{
          label: "Team Vibe Coding Guide",
          href: "/team-vibe-coding",
        }}
        quickCard={{
          badge: "Direct Answer",
          title: "Use Codiwi for live sync. Use GitHub for history.",
          summary:
            "Choose Codiwi when each teammate needs their own editor and local project folder during a live session. Keep GitHub as the source of truth for changes the team has reviewed and merged.",
          points: [
            { label: "Live Sync", value: "Codiwi (between commits)" },
            { label: "Source Control", value: "GitHub (PRs & release history)" },
            { label: "Saved Work", value: "Share compatible files before committing" },
            { label: "Conflicts", value: "Review competing versions" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        <section aria-labelledby="automatic-git" className="max-w-3xl">
          <h2 id="automatic-git" className="text-2xl font-semibold tracking-tight text-zinc-950">
            Automatic GitHub push and pull
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">{CODIWI_GITHUB_SYNC_ANSWER}</p>
          <Link href={CODIWI_GITHUB_SYNC_PATH} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
            Set up automatic GitHub sync
          </Link>
        </section>

        {/* Structured Comparison Table */}
        <section>
          <SectionHeading
            eyebrow="Side-by-Side Comparison"
            title="Live local synchronization vs manual Git handoffs."
            description="Choose the workflow that fits how often your teammates need to see each other's work."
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

        <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
            Test a teammate’s API change before they commit
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600">
            <li>Start from the same Git revision and link both local folders to the same Codiwi workspace.</li>
            <li>The backend developer saves a change to an API response in Codex. Codiwi syncs the compatible saved file to the frontend developer’s local folder.</li>
            <li>The frontend developer reloads the local app in Cursor and checks the response. If both developers changed the same part of a file, review the competing versions before committing.</li>
            <li>Once the integration passes locally, commit the change and open a GitHub pull request for review and CI.</li>
          </ol>
          <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium text-zinc-900">
            <Link className="underline underline-offset-4" href="/codex-collaboration">Set up Codex team collaboration</Link>
            <a className="underline underline-offset-4" href="https://docs.github.com/en/pull-requests/reference/pull-requests">GitHub pull request documentation</a>
          </div>
        </section>

        {/* Step-Count Contrast */}
        <section>
          <SectionHeading
            eyebrow="Two ways to share work"
            title="Share a branch or sync a saved file."
            description="For a frontend developer testing an API, the right workflow depends on whether they need the saved file now or a branch they can review and test."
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
            label: "Download Codiwi",
            href: "/#download",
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
