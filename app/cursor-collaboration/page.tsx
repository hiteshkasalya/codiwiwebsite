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
import { CODIWI_GITHUB_SYNC_PATH } from "@/lib/codiwi-identity";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "How to Work on the Same Cursor Project With a Friend",
  ogTitle: "Collaborate on a Shared Project Using Cursor | Codiwi",
  description:
    "Code on the same project with a friend in Cursor. Share compatible saved code across both computers with Codiwi and configure automatic GitHub push and pull.",
  path: "/cursor-collaboration",
  ogDescription:
    "Keep Cursor workspaces synchronized with teammates using Cursor, Codex, Antigravity, or VS Code without manual snippet sharing.",
  keywords: [
    "Cursor collaboration",
    "collaborate using Cursor",
    "Cursor team workflow",
    "Cursor and Codex together",
  ],
});

const FAQS: FaqEntry[] = [
  {
    question:
      "How can I code on the same Cursor project with a friend?",
    answer:
      "Start from the same project on both computers. Install Codiwi, invite your friend to the workspace, and have them connect their local folder. Each of you can keep working in Cursor or another editor. Codiwi syncs compatible saved files across both copies, and you can configure automatic GitHub sync for a linked repository.",
  },
  {
    question:
      "Can one developer use Cursor while another teammate uses Codex or VS Code?",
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

      <SubpageHero
        eyebrow="Multi-developer Cursor workflow"
        title="How to code with a friend in Cursor"
        description={FAQS[0].answer}
        primaryCta={{ label: "Download Codiwi", href: "/#download" }}
        secondaryCta={{
          label: "See Codex Workflow",
          href: "/codex-collaboration",
        }}
        quickCard={{
          badge: "Workflow Compatibility",
          title: "Independent local folder sync for Cursor",
          summary:
            "Keep your local extensions, shortcuts, and prompts in Cursor while compatible saved updates sync directly with teammates.",
          points: [
            { label: "Integration mode", value: "Local directory sync" },
            { label: "Mixed teams", value: "Cursor + Codex / VS Code" },
            { label: "Affiliation", value: "Independent (not Anysphere)" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-14">
        <section>
          <SectionHeading eyebrow="Two-person setup" title="Share your first saved change" />
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600">
            <li>Open the same starting revision in a local project folder on each computer.</li>
            <li>Create a Codiwi workspace, invite your friend, and have them connect their project folder. Review file exclusions before sharing.</li>
            <li>Save a small change in one editor and check that the other person can open it in their local copy.</li>
            <li>For repository updates, link GitHub and check the <Link href={CODIWI_GITHUB_SYNC_PATH} className="font-medium text-zinc-900 underline underline-offset-4">automatic GitHub sync settings</Link>.</li>
          </ol>
        </section>
        {/* Interactive Split Bridge */}
        <section>
          <SectionHeading
            eyebrow="Interactive bridge"
            title="See Cursor connect with mixed-editor teammates"
            muted="between commits."
            description="Toggle scenarios to inspect how files saved inside Cursor appear cleanly in teammates' workspaces."
          />
          <EditorBridgeInteractive initialScenarioId="cursor-codex" />
        </section>

        {/* 3 Architectural Steps */}
        <section className="rounded-2xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 md:grid-cols-3 overflow-hidden">
          {[
            {
              step: "STEP 01",
              title: "Keep your Cursor setup",
              body: "No cloud container or forced editor migration. Continue writing and iterating inside your native Cursor folder on disk.",
            },
            {
              step: "STEP 02",
              title: "Sync across any teammate tool",
              body: "Collaborate seamlessly whether your teammates also use Cursor or prefer OpenAI Codex, Google Antigravity, or VS Code.",
            },
            {
              step: "STEP 03",
              title: "Guard against silent overwrites",
              body: "Compatible saved files sync cleanly across authorized folders while overlapping edits are caught safely before local work is lost.",
            },
          ].map((item) => (
            <div key={item.step} className="bg-white p-6 sm:p-7">
              <span className="font-mono text-[11px] text-zinc-400">
                {item.step}
              </span>
              <h2 className="text-[16.5px] font-semibold text-zinc-950 mt-2 mb-1.5">
                {item.title}
              </h2>
              <p className="text-[13.5px] text-zinc-600 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </section>

        <div className="rounded-xl border border-zinc-200 bg-surface-subtle px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <span>
            Independence note: Codiwi is an independent software product and is
            not affiliated with, sponsored by, or officially partnered with
            Cursor or Anysphere.
          </span>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/team-vibe-coding"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Team vibe coding →
            </Link>
            <Link
              href="/real-time-code-sync"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              How sync works →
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
          eyebrow="Compare workflows"
          title="Pairing Cursor frontend with Codex backend?"
          description="See how teams coordinate OpenAI Codex CLI tasks alongside Cursor and VS Code."
          primaryCta={{
            label: "Codex Collaboration Guide",
            href: "/codex-collaboration",
          }}
          secondaryCta={{ label: "Team Use Cases", href: "/use-cases" }}
        />
      </article>
    </SubpageLayout>
  );
}
