import type { Metadata } from "next";
import Link from "next/link";
import { CopyableCodeBlock } from "@/components/InteractiveControls";
import { JsonLd } from "@/components/JsonLd";
import { SubpageLayout } from "@/components/SubpageLayout";
import {
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  SubpageHero,
} from "@/components/SubpageUI";
import { SyncEngineSimulator } from "@/components/WorkflowVisuals";
import { CODIWI_GITHUB_SYNC_PATH } from "@/lib/codiwi-identity";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Real-Time Code Synchronization for Teams",
  ogTitle: "Real-Time Local Code Synchronization | Codiwi",
  description:
    "How Codiwi synchronizes compatible saved changes between authorized local project folders, detects overlapping conflicts, and pairs cleanly with Git.",
  path: "/real-time-code-sync",
  ogDescription:
    "Learn how Codiwi monitors local project trees, delivers compatible saved changes, and protects overlapping local work.",
  keywords: [
    "real-time code synchronization",
    "developer code synchronization",
    "sync local project folders",
    "prevent merge conflicts",
  ],
});

const FAQS: FaqEntry[] = [
  {
    question: "How can teammates sync uncommitted code between computers?",
    answer:
      "Connect each teammate’s local copy of the project to the same Codiwi workspace. When an authorized teammate saves an eligible file, Codiwi syncs compatible changes to the other local copies. Review any conflicting versions before committing.",
  },
  {
    question: "How does Codiwi synchronize local project folders?",
    answer:
      "Each developer connects their local workspace folder to an authorized Codiwi project. As compatible edits are saved to disk, Codiwi relays those updates to authorized teammates' local folders while ignoring patterns configured in .codesyncignore.",
  },
  {
    question: "How does Codiwi handle overlapping file changes?",
    answer:
      "When two teammates edit overlapping regions or conflict on the same file, Codiwi detects the overlap and protects local changes rather than silently overwriting someone's work.",
  },
  {
    question: "Does Codiwi replace Git or alter my Git remote?",
    answer:
      "Local folder sync shares compatible saved files between connected project folders. If automatic GitHub sync is enabled for a linked repository, Codiwi can also publish eligible saved changes and import compatible upstream updates.",
  },
  {
    question: "What happens if a teammate loses internet connection while coding?",
    answer:
      "Local work never stops because files live directly on disk. Once the teammate reconnects, compatible missed changes catch up while overlapping edits stay protected.",
  },
];

const SYNC_ARCHITECTURE_PILLARS = [
  {
    eyebrow: "01 · Local disk",
    title: "Local project synchronization",
    body: "Instead of tying collaboration to a browser IDE or single vendor plugin, Codiwi watches your authorized local project folder directly.",
  },
  {
    eyebrow: "02 · Privacy filter",
    title: "Filesystem monitoring & ignore rules",
    body: "Respects .codesyncignore rules—keeping .env*, private keys (*.pem), credentials, and build trees like node_modules or .next isolated locally.",
  },
  {
    eyebrow: "03 · Save relay",
    title: "Compatible saved changes",
    body: "When teammates work across separate files or compatible regions, saved edits propagate across authorized local directories cleanly.",
  },
  {
    eyebrow: "04 · Zero overwrites",
    title: "Conflict detection & protection",
    body: "Codiwi does not apply guesswork overwrites. Overlapping modifications are flagged safely so developers preserve local code.",
  },
  {
    eyebrow: "05 · Continuity",
    title: "Offline & reconnect behavior",
    body: "Disconnections never lock up local files. Pending local changes stay safe on hardware until peer sync resumes cleanly.",
  },
  {
    eyebrow: "06 · Version control",
    title: "Working alongside Git & GitHub",
    body: "Codiwi syncs local saves while teammates work. When automatic GitHub sync is enabled and permitted, it can also publish eligible files and apply compatible upstream changes.",
  },
];

const IGNORE_SNIPPET = `# Environment secrets & keys stay strictly on your machine
.env
.env.*
*.pem
credentials.json

# Heavy dependencies & local build output
node_modules/
.next/
dist/`;

export default function RealTimeCodeSyncPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Real-Time Code Sync", path: "/real-time-code-sync" },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <SubpageHero
        eyebrow="Real-time code synchronization"
        title="Automatic local project sync"
        titleMuted="between teammates."
        description={FAQS[0].answer}
        primaryCta={{ label: "Download Codiwi", href: "/#download" }}
        secondaryCta={{
          label: "AI Collaboration Overview",
          href: "/ai-coding-collaboration",
        }}
        quickCard={{
          badge: "Sync Guarantees",
          title: "Safe working-tree alignment",
          summary:
            "Compatible saved changes sync cleanly across peers, secrets remain local via .codesyncignore, and Git commits remain intentional.",
          points: [
            { label: "Sync trigger", value: "Compatible file saves on disk" },
            { label: "Secrets filter", value: ".codesyncignore isolation" },
            { label: "Conflict safety", value: "Preserve local buffer" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        {/* Interactive Sync Pipeline & .codesyncignore Tester */}
        <section>
          <SectionHeading
            eyebrow="Interactive pipeline"
            title="Inspect every stage of local sync"
            muted="and conflict protection."
            description="Switch between compatible saves, overlapping conflicts, ignore rules, and reconnect handling."
          />
          <SyncEngineSimulator />
        </section>

        {/* Architectural 1px Hairline Bento Grid */}
        <section>
          <SectionHeading
            eyebrow="Architecture pillars"
            title="Six guarantees built around local files,"
            muted="never browser lock-in."
          />
          <div className="rounded-xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-hidden">
            {SYNC_ARCHITECTURE_PILLARS.map((card) => (
              <div key={card.title} className="bg-white p-6 sm:p-7">
                <span className="text-[11.5px] font-mono text-zinc-400 block mb-2.5">
                  {card.eyebrow}
                </span>
                <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                  {card.title}
                </h3>
                <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Git Pull vs Codiwi Comparison & Copyable .codesyncignore */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-zinc-200/90 bg-surface-subtle p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-zinc-950">
              How Codiwi complements Git &amp; GitHub
            </h2>
            <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
              Git is built to record intentional historical snapshots. Using Git
              commits as a live chat handoff forces teammates to push messy
              &ldquo;wip&rdquo; snapshots, stash half-done files, and run{" "}
              <code className="font-mono text-zinc-900">git pull</code>{" "}
              constantly just to inspect an updated endpoint. Codiwi keeps live
              folders aligned cleanly between commits while GitHub retains your
              formal review and release workflow.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <Link
                href="/blog/git-pull-vs-automatic-local-project-synchronization"
                className="font-medium text-zinc-950 underline underline-offset-4"
              >
                Read: Git Pull vs Automatic Local Synchronization →
              </Link>
              <Link href={CODIWI_GITHUB_SYNC_PATH} className="mt-3 block text-sm font-medium underline underline-offset-4">
                See how automatic GitHub push and pull works
              </Link>
              <Link
                href="/docs#real-time-sync"
                className="font-medium text-zinc-600 hover:text-zinc-950"
              >
                Documentation →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <CopyableCodeBlock
              filename=".codesyncignore"
              label="Local privacy rules"
              code={IGNORE_SNIPPET}
              variant="dark"
            />
          </div>
        </section>

        {/* FAQ */}
        <section>
          <SectionHeading
            eyebrow="Questions & answers"
            title="Frequently asked questions"
          />
          <FaqAccordion items={FAQS} openFirstCount={2} />
        </section>

        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/team-vibe-coding"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            Team Vibe Coding Guide →
          </Link>
          <Link
            href="/how-it-works"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            How Codiwi Works →
          </Link>
        </div>

        <CtaBanner
          eyebrow="See tool workflows"
          title="Pair Cursor, Codex, Antigravity, and VS Code seamlessly."
          description="Explore editor-specific collaboration guides or see how startup and hackathon teams work in parallel."
          primaryCta={{
            label: "Cursor Collaboration",
            href: "/cursor-collaboration",
          }}
          secondaryCta={{
            label: "Codex Collaboration",
            href: "/codex-collaboration",
          }}
        />
      </article>
    </SubpageLayout>
  );
}
