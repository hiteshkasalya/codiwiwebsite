import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Real-Time Code Synchronization",
  description:
    "How Codiwi synchronizes compatible saved changes between authorized local project folders, detects conflicts, and works alongside Git.",
  path: "/real-time-code-sync",
  ogDescription:
    "Learn how Codiwi monitors local project trees, delivers compatible saved changes, and protects overlapping local work.",
});

const FAQS: FaqEntry[] = [
  {
    question: "How does Codiwi synchronize local project folders?",
    answer:
      "Each developer connects their local workspace folder to an authorized Codiwi project. As compatible edits are saved to disk, Codiwi relays those updates to authorized teammates' local folders while ignoring patterns configured in .codiwiignore.",
  },
  {
    question: "How does Codiwi handle overlapping file changes?",
    answer:
      "When two teammates edit overlapping regions or conflict on the same file, Codiwi detects the overlap and protects local changes rather than silently overwriting someone's work.",
  },
  {
    question: "Does Codiwi replace Git or alter my Git remote?",
    answer:
      "No. Codiwi synchronizes working-tree files locally without rewriting your Git commit history, force-pushing branches, or altering GitHub remotes.",
  },
];

export default function RealTimeCodeSyncPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Real-Time Code Sync", path: "/real-time-code-sync" },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl">
          <p className="text-[13px] font-medium text-zinc-400 mb-2">
            Real-time code synchronization
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.1]">
            Automatic local project synchronization between teammates.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Share compatible saved changes directly between authorized local
            project folders without stopping to commit work-in-progress snapshots
            or run repeated <code className="font-mono text-zinc-900">git pull</code>{" "}
            commands.
          </p>
        </header>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Local project synchronization",
              body: "Instead of tying collaboration to a browser IDE or a single editor extension, Codiwi operates directly on your authorized local project folder. Files written by any editor or terminal workflow on your machine become eligible for sync once saved.",
            },
            {
              title: "Filesystem monitoring & ignore rules",
              body: "Your workspace respects ignore patterns—keeping environment files (.env*), private keys (*.pem), credentials, and build directories like node_modules or .next isolated on your local machine.",
            },
            {
              title: "Compatible saved changes",
              body: "When teammates work in separate files or compatible sections of the repository, saved changes propagate across authorized local trees automatically so everyone builds against the current codebase.",
            },
            {
              title: "Conflict detection & protection",
              body: "Codiwi does not guess or silently overwrite overlapping code. When conflicting modifications are detected, local changes are preserved safely so developers can resolve overlap intentionally.",
            },
            {
              title: "Offline & reconnect behavior",
              body: "Local work never stops if a teammate temporarily disconnects. Unsynced local changes stay safe on disk and reconcile once the peer session reconnects.",
            },
            {
              title: "Working alongside Git & GitHub",
              body: "Codiwi handles live collaboration between commits. Your team continues committing clean milestones, opening GitHub pull requests, running CI checks, and reviewing code as usual.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-7"
            >
              <h2 className="text-lg font-semibold text-zinc-950 mb-2">
                {card.title}
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 rounded-xl border border-zinc-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-zinc-950">
            How Codiwi differs from manual Git pulls
          </h2>
          <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
            Git is built to record intentional historical snapshots. Using Git as
            a real-time handoff mechanism forces developers to create noisy
            &ldquo;wip&rdquo; commits, stash local edits, and pull repeatedly just
            so a frontend developer can inspect a newly created API route. Codiwi
            separates live workspace alignment from versioned commit history.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Link
              href="/blog/git-pull-vs-automatic-local-project-synchronization"
              className="font-medium text-zinc-950 underline underline-offset-4"
            >
              Read: Git Pull vs Automatic Local Project Synchronization →
            </Link>
            <Link
              href="/docs#real-time-sync"
              className="font-medium text-zinc-600 hover:text-zinc-950"
            >
              Documentation: Real-time sync →
            </Link>
          </div>
        </section>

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
      </article>
    </SubpageLayout>
  );
}
