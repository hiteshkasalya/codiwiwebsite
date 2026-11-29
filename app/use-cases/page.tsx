import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Use Cases — Teams Building Together",
  ogTitle: "Codiwi Use Cases — Parallel AI-Assisted Development",
  description:
    "How college project teams, hackathon groups, startups, frontend/backend pairs, and AI-native teams collaborate in parallel with Codiwi.",
  path: "/use-cases",
  ogDescription:
    "See how student teams, hackathon squads, startup engineers, and full-stack developers stay synchronized across local tools.",
});

const USE_CASES = [
  {
    id: "college-teams",
    tag: "Education & Capstone",
    title: "College project teams",
    problem:
      "Group projects often stall when teammates use different laptops and editors and only merge their work the night before submission.",
    workflow:
      "One teammate builds UI in Cursor while another works on database models in VS Code. Compatible saved edits stay synchronized locally, reducing last-minute merge surprises before pushing to GitHub.",
  },
  {
    id: "hackathon-teams",
    tag: "24–48 Hour Sprints",
    title: "Hackathon teams",
    problem:
      "Hackathons move too fast for constant branches, stash conflicts, and repeated pull/merge ceremonies every ten minutes.",
    workflow:
      "Connect local project folders once so UI, backend APIs, and AI workflow scripts come together in real time while teammates work in whatever AI coding environment makes each person fastest.",
  },
  {
    id: "startup-teams",
    tag: "Early-Stage Velocity",
    title: "Startup development teams",
    problem:
      "Small engineering teams want the productivity of AI-native editors without forcing every engineer onto the same paid editor or workflow.",
    workflow:
      "Engineers keep their chosen tools—Cursor, OpenAI Codex, Antigravity, or VS Code—while sharing compatible working-tree changes across authorized peers and opening clean PRs on GitHub.",
  },
  {
    id: "frontend-backend",
    tag: "Cross-Stack Execution",
    title: "Frontend and backend parallel collaboration",
    problem:
      "Frontend engineers frequently wait for temporary backend commits just to wire request payloads and test components locally.",
    workflow:
      "As backend developers save endpoint routes and contracts locally, frontend developers receive updated files directly in their working directory for immediate integration testing.",
  },
  {
    id: "ai-native-teams",
    tag: "AI-First Workflows",
    title: "AI-native software development teams",
    problem:
      "Vibe coding accelerates single-developer throughput, which makes manual file sharing and local environment drift the main bottleneck.",
    workflow:
      "Codiwi connects authorized project trees across tools so teams can vibe code together on one shared project instead of managing disconnected folders.",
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
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl">
          <p className="text-[13px] font-medium text-zinc-400 mb-2">Use cases</p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.1]">
            Built for teams building in parallel.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Whenever multiple developers work on different parts of one codebase
            across separate local editors, keeping working trees synchronized
            keeps momentum high.
          </p>
        </header>

        <div className="mt-12 space-y-6">
          {USE_CASES.map((uc) => (
            <section
              key={uc.id}
              id={uc.id}
              className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 scroll-mt-24"
            >
              <span className="text-[12px] font-medium text-zinc-400">
                {uc.tag}
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-zinc-950 mt-1">
                {uc.title}
              </h2>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
                <div>
                  <h3 className="font-semibold text-zinc-900 mb-1">
                    Typical bottleneck
                  </h3>
                  <p className="text-zinc-600">{uc.problem}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 mb-1">
                    With Codiwi
                  </h3>
                  <p className="text-zinc-600">{uc.workflow}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3 text-sm">
          <Link
            href="/ai-coding-collaboration"
            className="px-4 py-2 rounded-lg border border-zinc-200 hover:border-zinc-900 font-medium text-zinc-900"
          >
            How Codiwi Connects Tools →
          </Link>
          <Link
            href="/blog"
            className="px-4 py-2 rounded-lg bg-zinc-950 text-white font-medium hover:bg-zinc-800"
          >
            Read Engineering Guides
          </Link>
        </div>
      </div>
    </SubpageLayout>
  );
}
