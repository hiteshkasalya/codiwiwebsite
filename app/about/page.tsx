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
import { CODIWI_DESCRIPTION, CODIWI_FOUNDER, CODIWI_FOUNDER_ANSWER } from "@/lib/codiwi-identity";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildAboutPageSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  FaqEntry,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "About Codiwi and Founder Hitesh Kasalya",
  absoluteTitle: true,
  ogTitle: "About Codiwi and Founder Hitesh Kasalya",
  description: CODIWI_FOUNDER_ANSWER + " Learn how Codiwi syncs saved code across teammates’ local projects.",
  path: "/about",
  ogDescription:
    "About Codiwi: keep compatible saved code changes synchronized across authorized local folders without manual git push/pull interruptions.",
  keywords: [
    "About Codiwi",
    "Codiwi",
    "AI coding collaboration",
    "real-time code synchronization",
  ],
});

const ABOUT_FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer: CODIWI_DESCRIPTION,
  },
  {
    question: "Does Codiwi replace GitHub?",
    answer:
      "GitHub provides version history, branches, and pull requests. Codiwi shares compatible local saves between teammates. A linked repository can also use automatic GitHub sync for eligible pushes and compatible incoming updates.",
  },
  {
    question: "Who founded Codiwi?",
    answer: CODIWI_FOUNDER_ANSWER,
  },
];

export default function AboutPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]}
    >
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildAboutPageSchema({
            name: "About Codiwi and Founder Hitesh Kasalya",
            description: CODIWI_FOUNDER_ANSWER,
            path: "/about",
          }),
          buildFaqSchema(ABOUT_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow="About Codiwi"
        title="About Codiwi"
        description={CODIWI_DESCRIPTION}
        primaryCta={{
          label: "Meet the Founder",
          href: "/about#founder",
        }}
        secondaryCta={{
          label: "Download Codiwi",
          href: "/#download",
        }}
        quickCard={{
          badge: "Overview",
          title: "Platform at a glance",
          summary:
            "Local-first synchronization across Cursor, OpenAI Codex, Google Antigravity, Claude Code, and Visual Studio Code.",
          points: [
            { label: "Category", value: "AI coding collaboration & sync" },
            { label: "Platforms", value: "macOS & Windows" },
            { label: "Founder", value: CODIWI_FOUNDER.name },
            { label: "Contact", value: CODIWI_FOUNDER.email },
          ],
        }}
      />

      <article className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-14">
        <section id="founder" aria-labelledby="founder-heading" className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-white px-6 py-6 sm:px-8">
          <h2 id="founder-heading" className="text-2xl font-semibold tracking-tight text-zinc-950">
            {CODIWI_FOUNDER.name}, founder of Codiwi
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600">
            {CODIWI_FOUNDER_ANSWER} He built Codiwi to help teammates share saved
            work while they code in different editors on the same project.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-zinc-900">
            <a className="underline underline-offset-4" href={CODIWI_FOUNDER.instagramUrl}>Instagram</a>
            <a className="underline underline-offset-4" href={"mailto:" + CODIWI_FOUNDER.email}>{CODIWI_FOUNDER.email}</a>
            <a className="underline underline-offset-4" href={CODIWI_FOUNDER.universityUrl}>MIT-WPU</a>
          </div>
        </section>
        {/* Website & Product Overview */}
        <section>
          <SectionHeading
            eyebrow="What Codiwi Does"
            title="Built for teams using different AI coding tools."
            description="Keep working in the environment you prefer while compatible saved changes stay synced across your team's local folders."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "01 · Tool Freedom",
                title: "Any AI coding environment",
                body: "Teammates can use Cursor, OpenAI Codex, Google Antigravity, Claude Code, or VS Code side by side on the same shared codebase.",
              },
              {
                label: "02 · Between Commits",
                title: "Zero WIP commit noise",
                body: "Compatible saved edits sync across authorized local project folders automatically, leaving GitHub clean for reviewed pull requests.",
              },
              {
                label: "03 · Local-First Safety",
                title: "Secrets stay on disk",
                body: "Files matching .codesyncignore—such as .env*, *.pem, and credentials.json—never leave each developer's machine.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-200 bg-white p-6 space-y-2"
              >
                <span className="font-mono text-[11px] text-zinc-400 block">
                  {item.label}
                </span>
                <h2 className="text-[16px] font-semibold text-zinc-950 tracking-tight">
                  {item.title}
                </h2>
                <p className="text-[13.5px] text-zinc-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-medium">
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
            href="/security"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Security &amp; Safety →
          </Link>
          <Link
            href="/docs"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Read Documentation →
          </Link>
        </div>

        <section>
          <SectionHeading
            eyebrow="Questions & Answers"
            title="About Codiwi FAQ"
          />
          <FaqAccordion items={ABOUT_FAQS} openFirstCount={3} />
        </section>

        <CtaBanner
          eyebrow="Get Started"
          title="Connect your team's local project folders."
          description="Get Codiwi for Windows or macOS and follow the team setup guide."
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
