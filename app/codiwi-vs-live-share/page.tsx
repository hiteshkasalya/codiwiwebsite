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
  title: "Codiwi vs VS Code Live Share for AI Coding Teams",
  ogTitle: "Codiwi vs VS Code Live Share: Cross-Editor Code Sync | Codiwi",
  description:
    "Compare Codiwi and VS Code Live Share. See why mixed teams using Cursor, OpenAI Codex, Antigravity, Claude Code, and VS Code choose local folder sync over single-IDE sessions.",
  path: "/codiwi-vs-live-share",
  ogDescription:
    "VS Code Live Share couples guests to a host VS Code session. Codiwi syncs authorized local project folders across Cursor, Codex, Antigravity, Claude Code, and VS Code.",
  keywords: [
    "Codiwi vs VS Code Live Share",
    "VS Code Live Share alternative for Cursor",
    "Live Share alternative for Codex and Antigravity",
    "cross-editor real-time code collaboration",
    "local folder sync vs Live Share",
  ],
});

const MATRIX_ROWS = [
  {
    feature: "Works across Cursor + OpenAI Codex + Antigravity + Claude Code + VS Code",
    liveShare: "No — requires VS Code-compatible session hosting",
    codiwi: "Yes — syncs at the local folder level below every editor or CLI",
  },
  {
    feature: "Each developer keeps their own local files & dev server",
    liveShare: "Guests edit inside a host-coupled remote workspace",
    codiwi: "Yes — every teammate works in their own local project folder on disk",
  },
  {
    feature: "AI agent & CLI workflow support (Codex, Claude Code)",
    liveShare: "Not built for independent local CLI agents writing to peer disks",
    codiwi: "Yes — any AI tool writing standard files locally syncs cleanly",
  },
  {
    feature: "Host goes offline / closes laptop",
    liveShare: "Shared session terminates immediately for guests",
    codiwi: "Local work continues unblocked; compatible updates reconcile on reconnect",
  },
  {
    feature: "Individual AI subscriptions & extensions",
    liveShare: "Session tied to host workspace environment",
    codiwi: "Every developer keeps their own extensions, themes, and AI subscription",
  },
  {
    feature: "Git & GitHub independence",
    liveShare: "Single host session controls workspace state",
    codiwi: "Every teammate keeps standard Git branches and commits cleanly to GitHub",
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "How is Codiwi different from VS Code Live Share?",
    answer:
      "VS Code Live Share is designed for pair-programming inside a host's VS Code session. Codiwi connects authorized local project folders across different tools—so teammates using Cursor, OpenAI Codex, Google Antigravity, Claude Code, and VS Code all edit locally on their own machines while compatible saved changes stay synchronized.",
  },
  {
    question: "Can VS Code Live Share connect Cursor, Codex, and Antigravity together?",
    answer:
      "No. Terminal AI agents like OpenAI Codex or Claude Code, and mixed editor setups across Cursor, Antigravity, and VS Code, do not all run inside one shared Live Share host session. Codiwi operates at the local filesystem layer so every tool works natively.",
  },
  {
    question: "What happens in Codiwi if one teammate closes their laptop?",
    answer:
      "Because every teammate has the full repository locally on disk, nobody is kicked out of a host session. Developers keep coding offline and compatible saved changes catch up when peers reconnect.",
  },
  {
    question: "Is Codiwi affiliated with Microsoft or Visual Studio Code?",
    answer:
      "No. Codiwi is an independent developer tool and is not affiliated with, sponsored by, or partnered with Microsoft or Visual Studio Code.",
  },
];

export default function CodiwiVsLiveSharePage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Codiwi vs Live Share", path: "/codiwi-vs-live-share" },
      ]}
    >
      <JsonLd
        data={[buildSoftwareApplicationSchema(), buildFaqSchema(FAQS)]}
      />

      <SubpageHero
        eyebrow="Cross-Editor Comparison"
        title="Codiwi vs VS Code Live Share"
        titleMuted="Built for mixed AI editors, not one host IDE."
        description="Live Share was built for pair-programming inside VS Code. Codiwi is built for teams of 2–4+ developers working across Cursor, OpenAI Codex, Google Antigravity, Claude Code, and VS Code on their own local machines."
        primaryCta={{
          label: "Sign In with GitHub",
          href: siteConfig.nav.signInHref,
        }}
        secondaryCta={{
          label: "Codiwi vs GitHub",
          href: "/codiwi-vs-github",
        }}
        quickCard={{
          badge: "Direct Answer",
          title: "No host lock-in. Every AI tool stays local.",
          summary:
            "Instead of streaming a host IDE session to guests, Codiwi synchronizes compatible saved files across authorized local folders.",
          points: [
            { label: "Editors", value: "Cursor, Codex, Antigravity, Claude, VS Code" },
            { label: "Offline Resilience", value: "Local coding continues if a peer sleeps" },
            { label: "Subscriptions", value: "Each developer uses their own AI tool" },
            { label: "Conflict Guard", value: "Overlapping edits protected locally" },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-16">
        <section>
          <SectionHeading
            eyebrow="Capability Comparison"
            title="Single-host session vs local-first cross-editor sync."
            description="Compare host-coupled pair programming against Codiwi's local folder synchronization."
          />

          <div className="rounded-2xl border border-zinc-200/90 bg-white overflow-x-auto shadow-[0_12px_36px_-20px_rgba(9,9,11,0.12)]">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/90 text-[12px] font-semibold text-zinc-900">
                  <th className="py-4 px-5 w-1/4">Capability</th>
                  <th className="py-4 px-5 w-[37.5%] text-zinc-500">
                    VS Code Live Share
                  </th>
                  <th className="py-4 px-5 w-[37.5%] text-zinc-950 bg-white border-l border-zinc-200/80">
                    Codiwi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 text-[13.5px]">
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="py-4 px-5 font-medium text-zinc-900">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-zinc-500 bg-zinc-50/40">
                      {row.liveShare}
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

        <div className="rounded-xl border border-zinc-200 bg-surface-subtle px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
          <span>
            Independence note: Codiwi is an independent software product and is
            not affiliated with Microsoft, Visual Studio Code, Cursor, or OpenAI.
          </span>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/codiwi-vs-github"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Codiwi vs GitHub →
            </Link>
            <Link
              href="/team-vibe-coding"
              className="font-medium text-zinc-900 underline underline-offset-4"
            >
              Team vibe coding →
            </Link>
          </div>
        </div>

        <section>
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Codiwi vs Live Share FAQ"
          />
          <FaqAccordion items={FAQS} openFirstCount={2} />
        </section>

        <CtaBanner
          eyebrow="Work in Your Own Tool"
          title="Keep your favorite AI editor—sync the project folder."
          description="Authenticate with GitHub OAuth or explore how teams pair Cursor, Codex, Antigravity, and VS Code."
          primaryCta={{
            label: "Sign In with GitHub",
            href: siteConfig.nav.signInHref,
          }}
          secondaryCta={{
            label: "Team Vibe Coding Guide",
            href: "/team-vibe-coding",
          }}
        />
      </article>
    </SubpageLayout>
  );
}
