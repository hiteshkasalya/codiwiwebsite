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
import { buildPageMetadata } from "@/lib/metadata";
import { buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "How Codiwi Works — Local Folder Sync & Conflict Protection",
  ogTitle: "How Codiwi Works — Real-Time AI Coding Collaboration",
  description:
    "Learn how Codiwi connects authorized teammates' local project folders across Cursor, OpenAI Codex, Antigravity, and VS Code using GitHub OAuth, .codesyncignore, and conflict detection.",
  path: "/how-it-works",
  ogDescription:
    "Step-by-step overview of how Codiwi authenticates via GitHub OAuth, links authorized local folders, synchronizes compatible saved edits, and protects overlapping changes.",
  keywords: [
    "how Codiwi works",
    "real-time code synchronization workflow",
    "AI coding collaboration architecture",
    "conflict detection local code sync",
    "Codiwi GitHub OAuth",
  ],
});

const STEPS = [
  {
    step: "01",
    title: "Authenticate with GitHub OAuth",
    summary:
      "Sign in through the stateless GitHub OAuth gateway (/api/auth/github -> /api/auth/callback), which exchanges your session server-side and hands off a token to the desktop client via deep link.",
    detail:
      "Only authorized teammates with verified GitHub identities can join a shared workspace. Your GitHub repositories, branches, and commit history remain untouched.",
  },
  {
    step: "02",
    title: "Select your local project folder",
    summary:
      "Point Codiwi at the local repository directory on macOS or Windows where your preferred AI coding tool reads and writes files.",
    detail:
      "Whether you use Cursor, OpenAI Codex, Google Antigravity, or Visual Studio Code, Codiwi operates directly on standard files in your local folder without requiring editor-specific extensions.",
  },
  {
    step: "03",
    title: "Invite teammates & configure .codesyncignore",
    summary:
      "Share an invite with authorized teammates and keep environment secrets, credentials, and heavy build directories excluded locally.",
    detail:
      "Files matching .codesyncignore—such as .env*, *.pem, credentials.json, node_modules/, and .next/—never leave your machine.",
  },
  {
    step: "04",
    title: "Sync compatible edits with conflict protection",
    summary:
      "When a teammate saves a compatible change in another file or non-overlapping region, Codiwi synchronizes it to your local folder between Git commits.",
    detail:
      "If two developers modify overlapping sections of the same file, Codiwi detects the overlap and protects local edits rather than silently overwriting work or performing speculative auto-merges.",
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "How does Codiwi work?",
    answer:
      "Codiwi is a real-time code collaboration and synchronization platform for developers working across different AI coding environments. Teammates authenticate via GitHub OAuth, link authorized local project folders, exclude secrets with .codesyncignore, and receive compatible saved changes across machines while overlapping edits are flagged for safe resolution.",
  },
  {
    question: "How does Codiwi differ from GitHub?",
    answer:
      "GitHub manages permanent version control: commits, branches, pull requests, and code reviews. Codiwi operates between commits, keeping compatible saved working-tree changes aligned across teammates' local folders so teams do not need noisy WIP commits or repeated git pull handoffs.",
  },
  {
    question: "What happens when two developers edit the same file?",
    answer:
      "Non-overlapping compatible changes synchronize cleanly. When edits overlap in the same file region, Codiwi detects the conflict and protects local modifications instead of silently overwriting either developer's work.",
  },
  {
    question: "Which development environments does Codiwi support?",
    answer:
      "Because Codiwi synchronizes files at the local project folder level, it supports workflows across Cursor, OpenAI Codex, Google Antigravity, Visual Studio Code, and other local editors or CLI coding tools on macOS and Windows.",
  },
];

export default function HowItWorksPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "How It Works", path: "/how-it-works" },
      ]}
    >
      <JsonLd data={buildFaqSchema(FAQS)} />

      <SubpageHero
        eyebrow="Architecture & Workflow"
        title="How Codiwi keeps local projects in sync."
        titleMuted="Below the editor. Alongside Git."
        description="Codiwi is a real-time code collaboration and synchronization platform for developers working across different AI coding environments. Here is how authentication, folder linking, ignore rules, and conflict protection work together."
        primaryCta={{
          label: "Read Full Docs",
          href: "/docs",
        }}
        secondaryCta={{
          label: "Explore Sync Architecture",
          href: "/real-time-code-sync",
        }}
        quickCard={{
          badge: "Direct Answer",
          title: "4-Step Local Workspace Sync",
          summary:
            "Every AI editor reads and writes standard files on disk. Codiwi connects those authorized local folders between Git commits.",
          points: [
            { label: "Auth", value: "Stateless GitHub OAuth gateway" },
            { label: "Scope", value: "Authorized local project folders" },
            { label: "Exclusions", value: ".codesyncignore keeps secrets local" },
            { label: "Safety", value: "Conflict detection protects local edits" },
          ],
        }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-20">
        <section>
          <SectionHeading
            eyebrow="Step-by-Step"
            title="From sign-in to synchronized local folders."
            description="Each step preserves your existing editor workflow and Git repository structure."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-[0_10px_30px_-20px_rgba(9,9,11,0.18)]"
              >
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-zinc-200 bg-zinc-50 font-mono text-[11px] font-medium text-zinc-700 mb-4">
                  STEP {item.step}
                </div>
                <h3 className="text-lg font-semibold text-zinc-950 tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed mb-3">
                  {item.summary}
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8">
          <SectionHeading
            eyebrow="GitHub Coexistence"
            title="Live workspace sync before commits. Clean history on GitHub."
            description="Codiwi complements Git and GitHub rather than replacing them."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-zinc-600 leading-relaxed">
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="font-semibold text-zinc-950 mb-2">
                What Codiwi handles (between commits)
              </h3>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  Synchronizing compatible saved edits across authorized local
                  project folders.
                </li>
                <li>
                  Keeping mixed-editor teams aligned across Cursor, OpenAI
                  Codex, Antigravity, and VS Code.
                </li>
                <li>
                  Detecting overlapping file modifications and protecting local
                  edits.
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="font-semibold text-zinc-950 mb-2">
                What Git &amp; GitHub handle (permanent history)
              </h3>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  Intentional commits, branch management, and release tags.
                </li>
                <li>
                  Pull requests, peer code reviews, and CI/CD status checks.
                </li>
                <li>
                  Long-term auditability and repository access permissions.
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
            <Link
              href="/team-vibe-coding"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Team Vibe Coding Guide →
            </Link>
            <Link
              href="/ai-coding-collaboration"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              AI Coding Collaboration →
            </Link>
            <Link
              href="/cursor-collaboration"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Cursor Collaboration →
            </Link>
            <Link
              href="/codex-collaboration"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Codex Collaboration →
            </Link>
            <Link
              href="/use-cases"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Team Use Cases →
            </Link>
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions about how Codiwi works."
          />
          <FaqAccordion items={FAQS} />
        </section>

        <CtaBanner
          eyebrow="Get Started"
          title="Ready to connect your team's local project folders?"
          description="Download Codiwi for macOS or Windows, or review the complete setup and .codesyncignore documentation."
          primaryCta={{ label: "Download Desktop App", href: "/#download" }}
          secondaryCta={{ label: "Read Documentation", href: "/docs" }}
        />
      </div>
    </SubpageLayout>
  );
}
