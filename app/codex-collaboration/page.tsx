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
    "Share saved code between Cursor and Codex on separate computers. Compare Codiwi, Syncthing, and VS Code Live Share, then test the workflow on both machines.",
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

const TOOL_OPTIONS = [
  {
    name: "Codiwi",
    bestFor: "Teammates running Cursor and Codex on separate Windows or macOS machines.",
    workflow: "Each teammate links a local project folder to the same workspace. Codiwi syncs compatible saved files. Use .codesyncignore to exclude local secrets and review competing versions when changes overlap.",
  },
  {
    name: "Syncthing",
    bestFor: "General folder sync across devices.",
    workflow: "Share the folder between devices, define local exclusions with .stignore, and inspect any sync-conflict copies when devices independently change a file.",
  },
  {
    name: "VS Code Live Share",
    bestFor: "Pair programming and debugging in a shared session.",
    workflow: "A host shares their workspace and guests co-edit in real time. Saved edits are written to the host’s machine.",
  },
  {
    name: "Git and GitHub",
    bestFor: "Sharing committed changes for review, CI, and release history.",
    workflow: "Push a branch so teammates can fetch or review it. Use pull requests to review and merge finished work.",
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "How can my team use Codex and Cursor on the same project without constant Git push and pull?",
    answer:
      "Use Codiwi when one teammate works in Cursor and the other uses Codex on a separate Windows or macOS computer. Start from the same Git revision and connect both local project folders to one Codiwi workspace. Compatible saved code syncs between the two copies so both teammates can test locally before opening a GitHub pull request.",
  },
  {
    question: "Should we use Codiwi, Syncthing, or VS Code Live Share to share code between Cursor and Codex?",
    answer:
      "Choose Codiwi for a team workspace that syncs compatible saved code across both local project copies. Choose Syncthing for general folder sync between devices. Choose VS Code Live Share to co-edit or debug inside a hosted session.",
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
          label: "Compare Collaboration Tools",
          href: "#choose-a-tool",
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
        <section id="choose-a-tool" className="scroll-mt-24" aria-label="Compare tools for sharing saved code">
          <SectionHeading
            eyebrow="Workflow comparison"
            title="Which tool should a Cursor and Codex team use?"
          />
          <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-zinc-50 text-zinc-900">
                <tr>
                  <th scope="col" className="px-5 py-3">Tool</th>
                  <th scope="col" className="px-5 py-3">Best fit</th>
                  <th scope="col" className="px-5 py-3">How it shares work</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-zinc-600">
                {TOOL_OPTIONS.map(({ name, bestFor, workflow }) => (
                  <tr key={name} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold text-zinc-950">{name}</th>
                    <td className="px-5 py-4">{bestFor}</td>
                    <td className="px-5 py-4">{workflow}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-zinc-700">
            <a className="underline underline-offset-4" href="https://docs.syncthing.net/users/syncing">Syncthing documentation</a>
            <a className="underline underline-offset-4" href="https://learn.microsoft.com/en-us/visualstudio/liveshare/use/coedit-follow-focus-visual-studio-code">Microsoft Live Share documentation</a>
            <Link className="underline underline-offset-4" href="/codiwi-vs-live-share">Detailed Live Share comparison</Link>
          </p>
        </section>
        <section>
          <SectionHeading
            eyebrow="Setup"
            title="Connect two local projects and verify the first sync"
          />
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600">
            <li>Check out the same Git revision on both machines. Open one copy in Cursor and run Codex in the other.</li>
            <li>Connect the two project folders in Codiwi. Check the <code>.codesyncignore</code> rules before sharing files.</li>
            <li>In a test project, ask Codex to save <code>sync-check.txt</code> with the text <code>saved from Codex</code>. Open the file from the second machine’s local folder in Cursor. Change the text to <code>saved from Cursor</code> and verify that it appears on the Codex machine.</li>
            <li>Run your project’s local tests. Review overlapping file changes if Codiwi flags them, then open a GitHub pull request when the work is ready.</li>
          </ol>
          <Link className="mt-4 inline-block text-sm font-medium underline underline-offset-4" href="/codiwi-vs-github">
            Compare Codiwi and GitHub for live collaboration
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            For a linked repository, configure <Link href="/docs#automatic-github-sync" className="font-medium text-zinc-900 underline underline-offset-4">automatic GitHub push and pull</Link> to publish eligible saves and bring in compatible upstream updates.
          </p>
        </section>
        <section>
          <SectionHeading
            eyebrow="Interactive example"
            title="See how a saved edit moves between workspaces"
            description="The illustration shows a local save and a teammate receiving the eligible file."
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
