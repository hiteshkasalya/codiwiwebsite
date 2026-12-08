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
import {
  UseCasesInteractive,
  type UseCaseItem,
} from "@/components/UseCasesInteractive";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildCollectionPageSchema,
  buildFaqSchema,
  type FaqEntry,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Use Cases — Teams Building Together",
  ogTitle: "Codiwi Use Cases — Parallel AI Coding Team Workflows",
  description:
    "How college project teams, hackathon groups, startups, frontend/backend pairs, and AI-native teams collaborate in parallel with Codiwi.",
  path: "/use-cases",
  ogDescription:
    "See how student teams, hackathon squads, startup engineers, and full-stack developers stay synchronized across local tools.",
  keywords: [
    "AI coding team use cases",
    "hackathon code synchronization",
    "frontend backend parallel coding",
    "college coding team collaboration",
  ],
});

const USE_CASES: UseCaseItem[] = [
  {
    id: "college-teams",
    filterGroup: "Education",
    tag: "Education & Capstone",
    title: "College project teams",
    problem:
      "Group projects frequently stall when teammates use different laptops and editors and only discover incompatible modules the night before submission.",
    workflow:
      "One teammate builds React views in Cursor while another writes schemas in VS Code. Compatible saved edits sync locally early so integration bugs surface gradually before pushing to GitHub.",
    examplePath: "src/app/dashboard/page.tsx",
    tools: [
      { name: "Cursor", logo: "/logos/cursor.svg" },
      { name: "VS Code", logo: "/logos/vscode.svg" },
    ],
  },
  {
    id: "hackathon-teams",
    filterGroup: "Startups & Speed",
    tag: "24–48 Hour Sprints",
    title: "Hackathon teams",
    problem:
      "Hackathons move too fast for repeated branch merges, manual stashing, and stopping teammates every ten minutes just to run git pull.",
    workflow:
      "Connect local project folders once so UI, backend APIs, and scripts come together continuously while every hacker uses the tool that makes them fastest.",
    examplePath: "api/routes/sessions.py",
    tools: [
      { name: "Cursor", logo: "/logos/cursor.svg" },
      { name: "Codex", logo: "/logos/codex.svg" },
      { name: "Antigravity", logo: "/logos/antigravity.svg" },
    ],
  },
  {
    id: "startup-teams",
    filterGroup: "Startups & Speed",
    tag: "Early-Stage Velocity",
    title: "Startup development teams",
    problem:
      "Small engineering teams want the throughput of AI-native workflows without forcing every hire onto one standardized paid editor.",
    workflow:
      "Engineers keep their preferred environments—Cursor, OpenAI Codex, Antigravity, or VS Code—while sharing compatible working-tree edits across authorized teammates and reviewing clean PRs on GitHub.",
    examplePath: "packages/shared/types.ts",
    tools: [
      { name: "Cursor", logo: "/logos/cursor.svg" },
      { name: "Codex", logo: "/logos/codex.svg" },
      { name: "VS Code", logo: "/logos/vscode.svg" },
    ],
  },
  {
    id: "frontend-backend",
    filterGroup: "Engineering Stack",
    tag: "Cross-Stack Execution",
    title: "Frontend and backend parallel collaboration",
    problem:
      "Frontend engineers regularly stall or mock stale payloads waiting for temporary backend commits just to wire forms and inspect API routes locally.",
    workflow:
      "As backend developers save endpoint handlers and response contracts locally, frontend developers receive updated files inside their local directory for live end-to-end verification.",
    examplePath: "src/components/CheckoutModal.tsx",
    tools: [
      { name: "Cursor", logo: "/logos/cursor.svg" },
      { name: "Codex", logo: "/logos/codex.svg" },
    ],
  },
  {
    id: "ai-native-teams",
    filterGroup: "Engineering Stack",
    tag: "AI-First Workflows",
    title: "AI-native software development teams",
    problem:
      "AI tools accelerate single-developer throughput dramatically, making manual snippet handoffs and local folder drift between machines the main team bottleneck.",
    workflow:
      "Codiwi aligns authorized project trees underneath heterogeneous AI assistants so teams vibe code together on one live codebase safely.",
    examplePath: "agents/workflow-config.ts",
    tools: [
      { name: "Antigravity", logo: "/logos/antigravity.svg" },
      { name: "Cursor", logo: "/logos/cursor.svg" },
      { name: "Claude Code", logo: "/logos/claude.svg" },
    ],
  },
];

const USE_CASE_FAQS: FaqEntry[] = [
  {
    question: "Who benefits most from Codiwi?",
    answer:
      "Engineering teams, startups, hackathon squads, and capstone groups where two or more developers collaborate on the same repository using different AI coding editors or terminals.",
  },
  {
    question: "Can teammates keep separate local secrets while syncing code?",
    answer:
      "Yes. Rules in .codesyncignore ensure local .env* files, keys, and heavy build dependencies remain quarantined strictly on each teammate's laptop.",
  },
];

export default function UseCasesPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Use Cases", path: "/use-cases" },
      ]}
    >
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: "Codiwi Team Use Cases",
            description:
              "Real-time collaboration workflows for college teams, hackathons, startups, frontend/backend pairs, and AI-native developers.",
            path: "/use-cases",
            items: USE_CASES.map((uc) => ({
              name: uc.title,
              path: `/use-cases#${uc.id}`,
            })),
          }),
          buildFaqSchema(USE_CASE_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow="Team workflows & use cases"
        title="Built for teams building"
        titleMuted="in parallel."
        description="Whenever multiple developers iterate rapidly across separate local editors, keeping compatible working-tree changes aligned removes wait states before Git commits."
        primaryCta={{
          label: "How Collaboration Works",
          href: "/ai-coding-collaboration",
        }}
        secondaryCta={{
          label: "Engineering Guides",
          href: "/blog",
        }}
        quickCard={{
          badge: "Team Profiles",
          title: "Five common collaboration bottlenecks solved",
          summary:
            "Filter scenarios by student teams, 48-hour hackathons, startup engineering sprints, or full-stack API/UI pairs.",
          points: [
            { label: "Team size", value: "2+ authorized peers" },
            { label: "Tools mixed", value: "Cursor, Codex, Antigravity, VS Code" },
            { label: "Git workflow", value: "Clean milestone PRs on GitHub" },
          ],
        }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        <UseCasesInteractive items={USE_CASES} />

        <section>
          <SectionHeading
            eyebrow="Questions & answers"
            title="Common use-case questions"
          />
          <FaqAccordion items={USE_CASE_FAQS} openFirstCount={2} />
        </section>

        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/team-vibe-coding"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            4-Developer Team Vibe Coding Guide →
          </Link>
          <Link
            href="/how-it-works"
            className="px-4 py-2 rounded-full border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900 transition-colors"
          >
            How Codiwi Works →
          </Link>
        </div>

        <CtaBanner
          eyebrow="Get started"
          title="Keep your team synchronized across every AI tool."
          description="Explore Codiwi technical documentation or inspect the real-time code synchronization lifecycle."
          primaryCta={{ label: "Read Documentation", href: "/docs" }}
          secondaryCta={{
            label: "Real-Time Code Sync",
            href: "/real-time-code-sync",
          }}
        />
      </div>
    </SubpageLayout>
  );
}
