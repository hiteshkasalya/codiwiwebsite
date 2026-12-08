import type { Metadata } from "next";
import Link from "next/link";
import { DocsSidebarClient, type DocNavItem } from "@/components/DocsInteractive";
import { CopyableCodeBlock } from "@/components/InteractiveControls";
import { JsonLd } from "@/components/JsonLd";
import { SubpageLayout } from "@/components/SubpageLayout";
import {
  CtaBanner,
  FaqAccordion,
  SectionHeading,
  SubpageHero,
} from "@/components/SubpageUI";
import { siteConfig } from "@/config/site";
import { WINDOWS_MICROSOFT_STORE_URL } from "@/lib/desktop-release";
import { CODIWI_GITHUB_SYNC_ANSWER } from "@/lib/codiwi-identity";
import { buildPageMetadata } from "@/lib/metadata";
import { buildArticleSchema, buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Documentation — Setup, OAuth & Local Sync",
  ogTitle: "Codiwi Documentation — Local Sync & GitHub Auth Gateway",
  description:
    "Set up Codiwi, invite a teammate, and configure automatic GitHub push and pull. Learn how file sync, conflict handling, and .codesyncignore work.",
  path: "/docs",
  ogDescription:
    "Architecture, GitHub Cloud Auth Gateway protocol, real-time local folder sync workflow, .codesyncignore rules, and troubleshooting.",
  keywords: [
    "Codiwi documentation",
    "Codiwi GitHub OAuth",
    ".codesyncignore",
    "Codiwi troubleshooting",
    "local code sync docs",
  ],
});

const DOC_SECTIONS: DocNavItem[] = [
  {
    id: "what-is-codiwi",
    label: "What is Codiwi?",
    group: "Overview",
    keywords: "overview product layer cursor codex antigravity vscode",
  },
  {
    id: "getting-started",
    label: "Getting started",
    group: "Overview",
    keywords: "quickstart install setup folder login",
  },
  {
    id: "installing-desktop-app",
    label: "Desktop installation",
    group: "Setup & Auth",
    keywords: "macos windows desktop client download",
  },
  {
    id: "connecting-github",
    label: "Connecting GitHub",
    group: "Setup & Auth",
    keywords: "oauth callback token gateway deep link github login",
  },
  {
    id: "selecting-local-folder",
    label: "Local project folder",
    group: "Setup & Auth",
    keywords: "directory root path local folder repository",
  },
  {
    id: "creating-a-project",
    label: "Creating a project",
    group: "Setup & Auth",
    keywords: "project workspace channel git branch",
  },
  {
    id: "inviting-teammates",
    label: "Inviting teammates",
    group: "Setup & Auth",
    keywords: "invite token peer collaborators authorized team",
  },
  {
    id: "real-time-sync",
    label: "Real-time synchronization",
    group: "Sync Engine",
    keywords: "watch save relay automatic sync delta compatible",
  },
  {
    id: "automatic-github-sync",
    label: "Automatic GitHub sync",
    group: "Sync Engine",
    keywords: "auto git push pull automatic GitHub backup publishing remote branch",
  },
  {
    id: "conflict-detection",
    label: "Conflict detection",
    group: "Sync Engine",
    keywords: "overlapping merge protection local stash overwrite",
  },
  {
    id: "dependency-sync",
    label: "Dependency readiness",
    group: "Sync Engine",
    keywords: "package.json lockfile node_modules version drift",
  },
  {
    id: "security",
    label: "Security & privacy",
    group: "Security & Reference",
    keywords: "codiwiignore env secret cloud retention stateless",
  },
  {
    id: "troubleshooting",
    label: "Troubleshooting",
    group: "Security & Reference",
    keywords: "errors oauth debug protocol skip files",
  },
  {
    id: "faq",
    label: "FAQ",
    group: "Security & Reference",
    keywords: "questions answers boundaries",
  },
  {
    id: "changelog",
    label: "Changelog",
    group: "Security & Reference",
    keywords: "release notes version history",
  },
  {
    id: "terms",
    label: "Terms of use",
    group: "Security & Reference",
    keywords: "terms trademarks usage disclaimer",
  },
];

const DOC_FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer:
      "Codiwi is a collaboration and synchronization layer that connects developers working across different AI coding environments—such as Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code—and keeps compatible saved changes aligned between authorized local project folders.",
  },
  {
    question: "Does Codiwi replace GitHub?",
    answer:
      "No. GitHub remains your permanent version control remote for commits, branches, pull requests, and reviews. Codiwi connects authorized local working directories between commits.",
  },
  {
    question: "Which environments work with Codiwi?",
    answer:
      "Because Codiwi synchronizes saved changes at the local project folder level, teammates can collaborate across Cursor, OpenAI Codex, Google Antigravity, Visual Studio Code, and other local workflows writing to disk.",
  },
  {
    question: "How does GitHub sign-in connect to the desktop client?",
    answer:
      "Clicking Sign in initiates OAuth via GET /api/auth/github, exchanges the authorization code on the server at GET /api/auth/callback, and hands off the session to the desktop client via a deep-link redirect.",
  },
  {
    question: "How are overlapping file edits handled?",
    answer:
      "Codiwi detects overlapping edits and preserves local modifications rather than silently overwriting someone's work or performing speculative automated merges.",
  },
];

const OAUTH_FLOW_SNIPPET = `# 1. Start OAuth flow (sets CSRF state cookie & redirects to GitHub)
GET /api/auth/github  (scopes: ${siteConfig.authGateway.scopes})

# 2. Server-side token exchange & desktop deep-link handoff
GET /api/auth/callback?code=...&state=...
-> Redirects browser back to desktop app:
   ${siteConfig.brand.protocolScheme}://auth?token=ENCODED_SESSION_TOKEN`;

const CODIWI_IGNORE_SNIPPET = `# Environment & secret files quarantined strictly on local hardware
.env
.env.*
*.pem
credentials.json

# Heavy generated dependency and build artifacts
node_modules/
.next/
dist/`;

export default function DocsPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Documentation", path: "/docs" },
      ]}
    >
      <JsonLd
        data={[
          buildArticleSchema({
            title: "Codiwi Documentation",
            description:
              "Technical overview, GitHub OAuth gateway reference, local synchronization workflow, .codesyncignore privacy controls, and FAQ for Codiwi.",
            path: "/docs",
            datePublished: "2026-11-30",
            articleSection: "Documentation",
            keywords: [
              "Codiwi documentation",
              "local project sync",
              "GitHub OAuth gateway",
              ".codesyncignore",
            ],
          }),
          buildFaqSchema(DOC_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow={`Documentation · v${siteConfig.brand.version}`}
        title="Codiwi Documentation."
        titleMuted="Architecture, Auth & Sync."
        description="Complete technical guide to Codiwi's local-first synchronization workflow, implemented stateless GitHub OAuth gateway, privacy controls, and conflict protection."
        primaryCta={{
          label: "How Local Sync Works",
          href: "/real-time-code-sync",
        }}
        secondaryCta={{
          label: "Explore Team Workflows",
          href: "/ai-coding-collaboration",
        }}
        quickCard={{
          badge: "Implemented Spec",
          title: "Cloud Auth Gateway & Local Architecture",
          summary:
            "Every auth endpoint validates CSRF state server-side and returns tokens via desktop deep link while sending noindex headers.",
          points: [
            { label: "Auth Init", value: "GET /api/auth/github" },
            { label: "Callback", value: "GET /api/auth/callback" },
            { label: "Handoff", value: `${siteConfig.brand.protocolScheme}://auth` },
            { label: "Crawler Policy", value: "X-Robots-Tag: noindex" },
          ],
        }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Interactive Sticky Sidebar + Search Filter */}
          <DocsSidebarClient sections={DOC_SECTIONS} />

          {/* Main Documentation Content (100% SSR HTML) */}
          <div className="lg:col-span-9 space-y-12 text-[15px] text-zinc-600 leading-relaxed">
            {/* Quick-Jump Bento Cards */}
            <div className="rounded-xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 sm:grid-cols-3 overflow-hidden">
              {[
                {
                  eyebrow: "01 · Concept",
                  title: "Local Folder Sync",
                  desc: "Connects authorized project trees without changing editors.",
                  href: "#what-is-codiwi",
                },
                {
                  eyebrow: "02 · Auth Route",
                  title: "GitHub OAuth Gateway",
                  desc: "Server-side code exchange + deep-link handoff.",
                  href: "#connecting-github",
                },
                {
                  eyebrow: "03 · Privacy",
                  title: ".codesyncignore Controls",
                  desc: "Keep .env secrets and build caches strictly local.",
                  href: "#security",
                },
              ].map((card) => (
                <a
                  key={card.href}
                  href={card.href}
                  className="bg-white hover:bg-[#FBFBFA] p-5 transition-colors block"
                >
                  <span className="font-mono text-[11px] text-zinc-400 block mb-1.5">
                    {card.eyebrow}
                  </span>
                  <span className="text-[15px] font-semibold text-zinc-950 block">
                    {card.title}
                  </span>
                  <span className="mt-1 text-[13px] text-zinc-500 block">
                    {card.desc}
                  </span>
                </a>
              ))}
            </div>

            <section id="what-is-codiwi" className="scroll-mt-24">
              <SectionHeading
                eyebrow="Overview"
                title="What is Codiwi?"
                description="Collaboration and local workspace synchronization built around mixed AI coding workflows."
              />
              <div className="rounded-2xl border border-zinc-200/90 bg-surface-subtle p-6 space-y-3">
                <p>
                  Codiwi is a collaboration and code synchronization layer built
                  for software engineering teams using AI coding environments such
                  as <strong className="text-zinc-950">Cursor</strong>,{" "}
                  <strong className="text-zinc-950">OpenAI Codex</strong>,{" "}
                  <strong className="text-zinc-950">Google Antigravity</strong>,
                  and <strong className="text-zinc-950">Visual Studio Code</strong>.
                </p>
                <p>
                  When developers build different parts of an application on
                  separate machines, local working directories quickly drift apart
                  between Git commits. Codiwi connects authorized local project
                  folders so compatible saved code updates reach teammates
                  automatically without requiring every person to use the same
                  editor. Codiwi is not an AI model, not a standalone editor, and
                  does not replace GitHub. For a 4-developer mixed-editor
                  walkthrough, see the{" "}
                  <Link
                    href="/team-vibe-coding"
                    className="text-zinc-950 font-medium underline underline-offset-4"
                  >
                    Team Vibe Coding guide
                  </Link>
                  .
                </p>
              </div>
            </section>

            <section
              id="getting-started"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-5">
                Getting started
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    step: "01",
                    title: "Desktop Client",
                    body: "Install the Codiwi desktop client for macOS or Windows once release packages are published for your platform.",
                  },
                  {
                    step: "02",
                    title: "GitHub OAuth Sign-In",
                    body: "Authenticate developer identity via GET /api/auth/github without leaving long-lived secrets in the browser.",
                  },
                  {
                    step: "03",
                    title: "Link Local Folder",
                    body: "Select your local project root directory and invite authorized teammates to the workspace channel.",
                  },
                  {
                    step: "04",
                    title: "Build in Any Editor",
                    body: "Keep writing in Cursor, Codex, Antigravity, or VS Code while compatible saved edits stay aligned.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-zinc-200/90 bg-white p-5"
                  >
                    <span className="font-mono text-[11px] text-zinc-400">
                      STEP {item.step}
                    </span>
                    <h3 className="text-[15.5px] font-semibold text-zinc-950 mt-1 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-zinc-600">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="installing-desktop-app"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Installing the desktop application
              </h2>
              <p>
                Codiwi targets macOS (macOS 12 Monterey or later, Apple Silicon
                and Intel) and Windows 10/11 (64-bit). Windows users can
                install directly from the{" "}
                <a
                  href={WINDOWS_MICROSOFT_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-950 font-medium underline underline-offset-4"
                >
                  Microsoft Store
                </a>
                , and macOS installer packages are linked from the{" "}
                <Link
                  href="/#download"
                  className="text-zinc-950 font-medium underline underline-offset-4"
                >
                  Download section
                </Link>
                .
              </p>
            </section>

            <section
              id="connecting-github"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70 space-y-5"
            >
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                  Connecting GitHub (Implemented Auth Gateway)
                </h2>
                <p>
                  This web application implements a stateless GitHub OAuth 2.0
                  gateway that verifies your developer identity and hands the
                  authenticated session cleanly back to the native desktop client
                  using CSRF cookie validation.
                </p>
              </div>

              {/* 3-Step Visual Auth Pipeline */}
              <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/70 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    step: "1. Initiate",
                    route: "GET /api/auth/github",
                    detail: "Sets CSRF state cookie + noindex header, redirects to GitHub.",
                  },
                  {
                    step: "2. Exchange",
                    route: "GET /api/auth/callback",
                    detail: "Validates CSRF state & exchanges code server-side.",
                  },
                  {
                    step: "3. Handoff",
                    route: `${siteConfig.brand.protocolScheme}://auth`,
                    detail: "Returns short-lived token to desktop app.",
                  },
                ].map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-lg border border-zinc-200 bg-white p-3.5"
                  >
                    <div className="text-[11px] font-mono text-zinc-400">
                      {stage.step}
                    </div>
                    <div className="font-mono text-[12px] font-semibold text-zinc-950 mt-0.5 truncate">
                      {stage.route}
                    </div>
                    <p className="text-[12.5px] text-zinc-500 mt-1">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>

              <CopyableCodeBlock
                filename="github-oauth-gateway.http"
                label="Auth Protocol"
                code={OAUTH_FLOW_SNIPPET}
                variant="dark"
              />

              <p className="text-sm text-zinc-500">
                Required environment variables for self-hosting or Vercel
                deployment:{" "}
                <code className="font-mono text-zinc-900">GITHUB_CLIENT_ID</code>,{" "}
                <code className="font-mono text-zinc-900">
                  GITHUB_CLIENT_SECRET
                </code>
                , and{" "}
                <code className="font-mono text-zinc-900">
                  NEXT_PUBLIC_SITE_URL
                </code>
                . Auth responses send{" "}
                <code className="font-mono text-zinc-900">
                  X-Robots-Tag: noindex, nofollow, noarchive
                </code>{" "}
                and{" "}
                <code className="font-mono text-zinc-900">
                  Cache-Control: no-store
                </code>
                .
              </p>
            </section>

            <section
              id="selecting-local-folder"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Selecting a local project folder
              </h2>
              <p>
                Each teammate selects the root directory of their local project on
                disk (for example, a cloned GitHub repository). Codiwi watches
                changes inside that chosen directory rather than requiring a custom
                browser IDE or proprietary folder layout.
              </p>
            </section>

            <section
              id="creating-a-project"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Creating a project
              </h2>
              <p>
                Link your local workspace directory to initialize a shared
                Codiwi project channel associated with your repository. Check
                the automatic GitHub sync setting before publishing saved changes.
              </p>
            </section>

            <section
              id="inviting-teammates"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Inviting teammates
              </h2>
              <p>
                Project owners invite authorized collaborators via workspace
                invite links or tokens. Only authorized teammates explicitly added
                to the project participate in workspace synchronization.
              </p>
            </section>

            <section
              id="real-time-sync"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Real-time synchronization
              </h2>
              <p>
                As teammates edit and save compatible source files across separate
                environments, Codiwi relays updated file state across connected
                peer workspaces so everyone builds against current code without
                manual snippet sharing or temporary WIP commits. See{" "}
                <Link
                  href="/real-time-code-sync"
                  className="text-zinc-950 font-medium underline underline-offset-4"
                >
                  Real-Time Code Synchronization
                </Link>{" "}
                to explore the interactive lifecycle simulator.
              </p>
            </section>

            <section id="automatic-github-sync" className="scroll-mt-24 pt-8 border-t border-zinc-200/70">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Automatic GitHub push and pull
              </h2>
              <p>{CODIWI_GITHUB_SYNC_ANSWER}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5">
                <li>Sign in to GitHub in Codiwi and link the repository to your project.</li>
                <li>In project settings, check <strong>Automatic GitHub publishing</strong> or <strong>Automatic GitHub backup</strong>, depending on your app version. Check which GitHub branch Codiwi shows as its publishing target.</li>
                <li>Review your <code>.codesyncignore</code> rules and test with one harmless saved file in a test repository. Check GitHub for the resulting commit, then check the app for incoming compatible changes.</li>
              </ol>
              <p className="mt-4">
                GitHub write access and workspace publishing permissions govern who can push. GitHub branch rules still apply. Review conflicting files in Codiwi. You can pause GitHub publishing in settings while teammates continue sharing compatible saved files through local folder sync.
              </p>
            </section>

            <section
              id="conflict-detection"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Conflict detection and resolution
              </h2>
              <p>
                When two authorized teammates save overlapping changes in the same
                area before syncing, Codiwi detects the conflict and protects local
                work rather than silently overwriting modified files. Developers
                inspect and resolve overlapping sections explicitly inside their
                chosen editor. Codiwi does not claim speculative AI auto-merging.
              </p>
            </section>

            <section
              id="dependency-sync"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Dependency readiness
              </h2>
              <p>
                Sharing package manifests (such as{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  package.json
                </code>{" "}
                or lockfiles) keeps team dependencies visible early so developers
                can align package versions and avoid &ldquo;works on my
                machine&rdquo; issues across laptops while keeping heavy{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  node_modules/
                </code>{" "}
                excluded locally.
              </p>
            </section>

            <section
              id="security"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70 space-y-5"
            >
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                  Security and privacy
                </h2>
                <p className="text-sm text-zinc-500 mb-4">
                  For Microsoft Store Windows distribution, macOS Gatekeeper
                  guidance, and installer verification, see{" "}
                  <Link
                    href="/security"
                    className="text-zinc-950 font-medium underline underline-offset-4"
                  >
                    Is Codiwi Safe? Security &amp; Safety
                  </Link>
                  .
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Zero cloud source retention",
                      body: "Designed around local-first synchronization rather than persisting your repositories in a third-party database.",
                    },
                    {
                      title: "Stateless auth gateway",
                      body: "Keeps GITHUB_CLIENT_SECRET strictly server-side during OAuth exchange and never stores tokens to disk.",
                    },
                    {
                      title: "Granular .codesyncignore",
                      body: "Quarantines .env*, *.pem certificates, credentials, and build directories locally.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-zinc-200/90 bg-white p-5"
                    >
                      <h3 className="text-[14.5px] font-semibold text-zinc-950 mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-zinc-600">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <CopyableCodeBlock
                filename=".codesyncignore"
                label="Recommended baseline"
                code={CODIWI_IGNORE_SNIPPET}
              />
            </section>

            <section
              id="troubleshooting"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-4">
                Troubleshooting
              </h2>
              <div className="rounded-xl border border-zinc-200/90 bg-white divide-y divide-zinc-200/80 overflow-hidden">
                {[
                  {
                    title: "GitHub OAuth configuration error",
                    fix: "Verify GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, and NEXT_PUBLIC_SITE_URL match your GitHub OAuth App callback URL (/api/auth/callback).",
                  },
                  {
                    title: "Desktop deep-link prompt blocked",
                    fix: "Allow external protocol prompts in your browser or click the fallback launch button rendered on the authentication handoff screen.",
                  },
                  {
                    title: "Files skipped during sync",
                    fix: "Inspect your local .codesyncignore rules to ensure source directories are not inadvertently filtered.",
                  },
                ].map((item) => (
                  <div key={item.title} className="p-5">
                    <h3 className="text-[15px] font-semibold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-zinc-600">{item.fix}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="faq"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-4">
                Frequently asked questions
              </h2>
              <FaqAccordion items={DOC_FAQS} openFirstCount={2} />
            </section>

            <section
              id="changelog"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-2">
                Changelog
              </h2>
              <div className="rounded-xl border border-zinc-200/90 bg-white p-5">
                <p className="text-xs font-mono text-zinc-400 mb-3">
                  v{siteConfig.brand.version} · {siteConfig.brand.releaseDate}
                </p>
                <p className="text-sm">
                  Added app launch reporting on Windows and macOS, including opens
                  before sign-in, for the private usage dashboard.
                </p>
              </div>
              <div className="mt-3 rounded-xl border border-zinc-200/90 bg-white p-5">
                <p className="text-xs font-mono text-zinc-400 mb-3">
                  v0.1.12 · December 2026
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
                  <li>
                    Launched Codiwi marketing site, multi-workflow interactive
                    documentation, and AEO guides for Cursor, Codex, and local
                    code sync.
                  </li>
                  <li>
                    Hardened stateless GitHub OAuth gateway with CSRF state
                    cookie validation and{" "}
                    <code className="font-mono text-xs">
                      X-Robots-Tag: noindex
                    </code>{" "}
                    headers.
                  </li>
                </ul>
              </div>
            </section>

            <section
              id="terms"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-2">
                Terms of use
              </h2>
              <p className="text-sm text-zinc-600">
                Codiwi tools and the Cloud Auth Gateway are intended solely for
                synchronizing your own authorized development environments and
                repositories. Product names such as Cursor, OpenAI Codex, Google
                Antigravity, Visual Studio Code, and GitHub belong to their
                respective owners and are referenced purely to describe team
                workflows.
              </p>
            </section>

            <CtaBanner
              eyebrow="Next step"
              title="See how your team connects across tools."
              description="Explore the real-time code synchronization lifecycle or read how Cursor and OpenAI Codex teammates stay aligned."
              primaryCta={{
                label: "Explore Collaboration",
                href: "/ai-coding-collaboration",
              }}
              secondaryCta={{
                label: "Read Engineering Blog",
                href: "/blog",
              }}
            />
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
