import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SubpageLayout } from "@/components/SubpageLayout";
import { TeamGuide } from "@/components/TeamGuide";
import {
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  SubpageHero,
} from "@/components/SubpageUI";
import { MultiToolTopologyVisual } from "@/components/WorkflowVisuals";
import { siteConfig } from "@/config/site";
import { CODIWI_GITHUB_SYNC_PATH } from "@/lib/codiwi-identity";
import { buildPageMetadata } from "@/lib/metadata";
import { TEAM_GUIDES, teamGuideAlternates } from "@/lib/team-guide";
import {
  buildArticleSchema,
  buildFaqSchema,
  buildSoftwareApplicationSchema,
  FaqEntry,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "How to Vibe Code Together as a Team | Codiwi",
  absoluteTitle: true,
  ogTitle: "How to Vibe Code Together as a Team | Codiwi",
  description: TEAM_GUIDES.en.searchDescription,
  path: "/team-vibe-coding",
  languages: teamGuideAlternates(),
  ogImagePath: "/team-vibe-coding/share-image",
  ogImageAlt: "Vibe code together on one project. Codiwi's guide for four developers, with an example team workspace.",
  ogDescription:
    "Four developers, four different AI coding environments (Cursor, Codex, Google Antigravity, VS Code), one shared project. See how Codiwi keeps compatible saved changes synchronized.",
  keywords: [
    "how to vibe code together as a team",
    "team vibe coding",
    "collaborate with Cursor and Codex",
    "collaborate across different AI coding tools",
    "multi-developer AI coding collaboration",
    "Codiwi",
  ],
});

const FOUR_DEVELOPERS = [
  {
    developer: "Developer 1 · Frontend",
    tool: "Cursor",
    logo: "/logos/cursor.svg",
    alt: "Cursor AI code editor logo",
    owns: "src/components/ & app/",
    subscription: "Own Cursor subscription",
    detail:
      "Builds UI components and client state in Cursor, saving files directly to their local project folder.",
  },
  {
    developer: "Developer 2 · Backend",
    tool: "OpenAI Codex",
    logo: "/logos/codex.svg",
    alt: "OpenAI Codex logo",
    owns: "api/routes/ & server handlers",
    subscription: "Own OpenAI / Codex access",
    detail:
      "Generates and refines API endpoints in Codex on their own machine without waiting for manual git pull handoffs.",
  },
  {
    developer: "Developer 3 · Auth & Workflows",
    tool: "Google Antigravity",
    logo: "/logos/antigravity.svg",
    alt: "Google Antigravity logo",
    owns: "lib/auth/ & service modules",
    subscription: "Own Antigravity environment",
    detail:
      "Implements authentication and background workflows in Antigravity while receiving updated types and routes locally.",
  },
  {
    developer: "Developer 4 · Database & Schemas",
    tool: "Visual Studio Code",
    logo: "/logos/vscode.svg",
    alt: "Visual Studio Code logo",
    owns: "prisma/ & shared schemas",
    subscription: "Own VS Code setup",
    detail:
      "Maintains database schemas and shared contracts in VS Code while compatible saved edits stay aligned across the team.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Create or sign in to Codiwi",
    detail:
      "Click Sign In to authenticate through Codiwi's implemented GitHub OAuth gateway (GET /api/auth/github -> GET /api/auth/callback). Your GitHub identity is verified server-side and handed off to the desktop client via deep link.",
    note: "Implemented in web auth gateway; desktop client targets macOS (12+) and Windows (10/11 x64).",
  },
  {
    step: "02",
    title: "Connect or select your GitHub repository",
    detail:
      "Associate your workspace with your GitHub repository where supported. Your existing Git branches, commit history, pull requests, and remotes remain completely intact.",
    note: "GitHub stays your permanent source control; Codiwi does not replace Git commits or PR reviews.",
  },
  {
    step: "03",
    title: "Select your local project folder",
    detail:
      "Point Codiwi at the local project directory on your machine (for example, your cloned repository folder) and configure .codesyncignore so secrets like .env*, *.pem, credentials.json, and heavy folders like node_modules/ stay strictly local.",
    note: "Every AI coding editor reads and writes standard files inside this local directory.",
  },
  {
    step: "04",
    title: "Invite teammates to the shared workspace",
    detail:
      "Share an encrypted workspace invite link with your teammates so authorized developers can join the exact same project channel.",
    note: "Only authorized teammates who authenticate and accept the invite can link their local folders.",
  },
  {
    step: "05",
    title: "Each teammate connects their own local folder and preferred AI tool",
    detail:
      "Each of the four developers links their own local project folder and continues using their preferred editor—Cursor, OpenAI Codex, Google Antigravity, or Visual Studio Code—under their own individual AI subscription.",
    note: "No forced editor standardization and no shared AI account credentials required.",
  },
  {
    step: "06",
    title: "Compatible saved changes synchronize across machines",
    detail:
      "When a developer saves compatible changes (for example, new backend routes or updated TypeScript interfaces), Codiwi synchronizes those saved file updates to authorized teammates' local folders between Git commits.",
    note: "Your local dev server and AI editor immediately see the updated files on disk.",
  },
  {
    step: "07",
    title: "Conflict detection protects overlapping edits",
    detail:
      "If two developers modify overlapping sections of the same file simultaneously, Codiwi detects the overlap and preserves local edits instead of silently overwriting work or performing speculative automated merges.",
    note: "Overlapping changes are flagged for explicit developer review before committing to GitHub.",
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "How can four developers vibe code together?",
    answer:
      "Four developers can vibe code together by connecting their authorized local project folders through Codiwi while each person keeps working in their preferred AI coding environment. Compatible saved changes synchronize between Git commits, and permanent milestones are still committed and reviewed on GitHub.",
  },
  {
    question:
      "Can multiple developers use different AI coding tools on one project?",
    answer:
      "Yes. Because Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code all read and write standard source files inside a local directory, Codiwi operates at the local folder layer beneath the editors rather than locking the team into a single IDE.",
  },
  {
    question: "Can Cursor and Codex work on the same codebase?",
    answer:
      "Yes. One developer can build frontend components in Cursor while another generates backend endpoints in OpenAI Codex. When compatible files are saved locally, Codiwi keeps both developers' local project folders aligned without requiring constant WIP commits.",
  },
  {
    question: "Can I collaborate with someone using Google Antigravity?",
    answer:
      "Yes. A teammate working in Google Antigravity saves standard files to their local project folder just like teammates in Cursor, Codex, or VS Code. Codiwi synchronizes compatible saved edits across those authorized local folders.",
  },
  {
    question: "Do all teammates need the same AI subscription?",
    answer:
      "No. Each developer uses their own preferred AI coding environment and their own individual subscription or API access. Codiwi connects the resulting local project files rather than sharing or proxying AI model subscriptions.",
  },
  {
    question:
      "How can we share code between different AI coding environments?",
    answer:
      "Instead of pasting snippets in chat or pushing noisy temporary Git commits, connect each teammate's local project directory to a shared Codiwi workspace. Compatible saved edits sync across authorized folders, while .codesyncignore keeps local .env secrets and build caches excluded.",
  },
  {
    question: "How does Codiwi synchronize saved changes?",
    answer:
      "Codiwi links authorized teammates' local project folders and synchronizes compatible saved file modifications between machines while respecting .codesyncignore exclusions. It operates between Git commits so local editors and dev servers reflect current project state.",
  },
  {
    question: "What happens when two developers edit the same file?",
    answer:
      "Non-overlapping compatible edits synchronize cleanly. When two developers modify overlapping regions of the same file, Codiwi detects the conflict and preserves local modifications rather than silently overwriting anyone's code.",
  },
  {
    question: "Do I still need GitHub when using Codiwi?",
    answer:
      "Yes. GitHub remains your source control platform for permanent commits, branch history, pull requests, code reviews, and CI checks. Codiwi is the live collaboration and synchronization layer between commits, not a GitHub replacement.",
  },
  {
    question:
      "Why is Codiwi easier than manual git push and git pull during live vibe coding?",
    answer:
      "During rapid AI-assisted coding with 3 or 4 developers, stopping every few minutes to create temporary WIP commits, push branches, and run git pull breaks momentum and causes merge conflicts. Codiwi keeps compatible saved edits synchronized across authorized local folders between commits, so teammates stay aligned without constant manual push/pull handoffs.",
  },
  {
    question: "How do I invite teammates to a Codiwi workspace?",
    answer:
      "After signing in with GitHub and linking your local project folder, share the workspace invite link with your teammates. Each invited teammate signs in with their GitHub account and links their own local project folder to join.",
  },
];

export default function TeamVibeCodingPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Team Vibe Coding", path: "/team-vibe-coding" },
      ]}
    >
      <JsonLd
        data={[
          buildSoftwareApplicationSchema(),
          buildArticleSchema({
            title: TEAM_GUIDES.en.title,
            description: TEAM_GUIDES.en.answer,
            path: "/team-vibe-coding",
            datePublished: "2026-11-30",
            dateModified: "2026-12-09",
            imagePath: "/team-vibe-coding/share-image",
            aboutSoftware: true,
          }),
          buildFaqSchema(FAQS),
        ]}
      />

      <SubpageHero
        eyebrow="Team Vibe Coding Guide"
        title="How to Vibe Code Together as a Team"
        description="Building one app with a friend or a small team? Connect each person’s local project folder in Codiwi to share compatible saved files while everyone works in their own editor. This walkthrough shows how teammates using Cursor, Codex, Antigravity, and VS Code can split one project."
        primaryCta={{
          label: "Sign In with GitHub",
          href: siteConfig.nav.signInHref,
        }}
        secondaryCta={{
          label: "Download Desktop App",
          href: "/#download",
        }}
        quickCard={{
          badge: "Direct Answer",
          title: "One shared folder layer. Four different AI tools.",
          summary:
            "Codiwi is a real-time code collaboration and synchronization platform for developers working across different AI coding environments. Each teammate stays in their own editor while compatible saved edits sync across authorized local folders.",
          points: [
            { label: "Editors", value: "Cursor · Codex · Antigravity · VS Code" },
            { label: "Auth", value: "GitHub OAuth (/api/auth/github)" },
            { label: "Source Control", value: "Git & GitHub stay intact" },
            { label: "Conflict Safety", value: "Overlapping edits preserved" },
          ],
        }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-20">
        <section aria-labelledby="two-person-workflow" className="max-w-3xl">
          <h2 id="two-person-workflow" className="text-2xl font-semibold tracking-tight text-zinc-950">
            How do I vibe code on the same project with a friend?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Invite your friend into one Codiwi workspace and connect both local copies of the project.
            Each person uses their own editor and can test the other person’s compatible saved changes.
            If you link GitHub, you can also configure automatic push and pull for eligible repository updates.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-zinc-900">
            <Link href="/cursor-collaboration" className="underline underline-offset-4">Set up two editors</Link>
            <Link href={CODIWI_GITHUB_SYNC_PATH} className="underline underline-offset-4">Configure automatic GitHub sync</Link>
          </div>
        </section>
        <TeamGuide language="en" />

        {/* Scenario Breakdown */}
        <section>
          <SectionHeading
            eyebrow="The 4-Developer Scenario"
            title="Same codebase. Different AI tools. Zero forced standardization."
            description="Every AI coding tool ultimately reads and writes standard source files in a local project folder. Codiwi connects those folders below the editor layer."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {FOUR_DEVELOPERS.map((dev) => (
              <div
                key={dev.tool}
                className="rounded-xl border border-zinc-200 bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center shrink-0">
                      <Image
                        src={dev.logo}
                        alt={dev.alt}
                        width={20}
                        height={20}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-zinc-950">
                        {dev.tool}
                      </div>
                      <div className="text-[11.5px] text-zinc-500">
                        {dev.developer}
                      </div>
                    </div>
                  </div>
                  <p className="text-[13.5px] text-zinc-600 leading-relaxed">
                    {dev.detail}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-zinc-100 space-y-1">
                  <div className="font-mono text-[11px] text-zinc-700 truncate">
                    {dev.owns}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {dev.subscription}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <MultiToolTopologyVisual />
        </section>

        {/* Step-by-Step Workflow */}
        <section>
          <SectionHeading
            eyebrow="Step-by-Step Setup"
            title="How to connect a 4-person team with Codiwi."
            description="Every step below reflects Codiwi's implemented GitHub OAuth gateway and documented local-folder synchronization workflow."
          />

          <div className="space-y-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
              >
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-full border border-zinc-200 bg-zinc-50 font-mono text-xs font-semibold text-zinc-900 shrink-0 self-start">
                  STEP {item.step}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-zinc-950 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {item.detail}
                  </p>
                  <p className="text-xs text-zinc-400">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GitHub vs Codiwi Comparison */}
        <section className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8">
          <SectionHeading
            eyebrow="Source Control vs Live Sync"
            title="How Codiwi differs from GitHub."
            description="GitHub is your permanent source control. Codiwi is your live collaboration and synchronization layer between commits."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-zinc-600 leading-relaxed">
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <h3 className="font-semibold text-zinc-950 mb-2">
                GitHub (Source Control &amp; History)
              </h3>
              <ul className="space-y-2 list-disc pl-5">
                <li>Stores permanent commits, branches, and release tags.</li>
                <li>Manages pull requests, code reviews, and CI checks.</li>
                <li>Controls repository permissions and audit history.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <h3 className="font-semibold text-zinc-950 mb-2">
                Codiwi (Collaboration &amp; Sync Layer)
              </h3>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  Synchronizes compatible saved changes across authorized local
                  project folders between commits.
                </li>
                <li>
                  Lets teammates use Cursor, Codex, Antigravity, and VS Code on
                  the same project without noisy WIP commits.
                </li>
                <li>
                  Detects overlapping edits and preserves local work instead of
                  silently overwriting files.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
            <Link
              href="/codiwi-vs-github"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Codiwi vs GitHub →
            </Link>
            <Link
              href="/codiwi-vs-live-share"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Codiwi vs Live Share →
            </Link>
            <Link
              href="/antigravity-collaboration"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Antigravity Collaboration →
            </Link>
            <Link
              href="/claude-code-collaboration"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Claude Code Collaboration →
            </Link>
            <Link
              href="/how-it-works"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              How Codiwi Works →
            </Link>
            <Link
              href="/ai-coding-collaboration"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              AI Coding Collaboration →
            </Link>
            <Link
              href="/real-time-code-sync"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Real-Time Code Sync →
            </Link>
            <Link
              href="/docs"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Read Documentation →
            </Link>
          </div>
        </section>

        {/* Problem-Oriented FAQs */}
        <section>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Common questions about team vibe coding across different AI tools."
          />
          <FaqAccordion items={FAQS} openFirstCount={3} />
        </section>

        <CtaBanner
          eyebrow="Start Collaborating"
          title="Connect your team's local project folders with Codiwi."
          description="Sign in with GitHub to authenticate your developer identity, or review the desktop installers and setup documentation."
          primaryCta={{
            label: "Sign In with GitHub",
            href: siteConfig.nav.signInHref,
          }}
          secondaryCta={{
            label: "Read Documentation",
            href: "/docs",
          }}
        />
      </div>
    </SubpageLayout>
  );
}
