import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/SubpageLayout";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { buildArticleSchema, buildFaqSchema, FaqEntry } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Documentation",
  ogTitle: "Codiwi Documentation",
  description:
    "Official Codiwi documentation covering local folder connection, GitHub OAuth gateway setup, team invites, real-time synchronization, conflict detection, security, and FAQ.",
  path: "/docs",
  ogDescription:
    "Architecture, GitHub Cloud Auth Gateway protocol, real-time local folder sync workflow, .codiwiignore rules, and troubleshooting.",
});

const DOC_SECTIONS = [
  { id: "what-is-codiwi", label: "What is Codiwi?" },
  { id: "getting-started", label: "Getting started" },
  { id: "installing-desktop-app", label: "Desktop installation" },
  { id: "connecting-github", label: "Connecting GitHub" },
  { id: "selecting-local-folder", label: "Local project folder" },
  { id: "creating-a-project", label: "Creating a project" },
  { id: "inviting-teammates", label: "Inviting teammates" },
  { id: "real-time-sync", label: "Real-time synchronization" },
  { id: "conflict-detection", label: "Conflict detection" },
  { id: "dependency-sync", label: "Dependency readiness" },
  { id: "security", label: "Security & privacy" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "faq", label: "FAQ" },
  { id: "changelog", label: "Changelog" },
  { id: "terms", label: "Terms of use" },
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
              "Technical overview, GitHub OAuth gateway reference, local synchronization workflow, .codiwiignore privacy controls, and FAQ for Codiwi.",
            path: "/docs",
            datePublished: "2026-11-30",
          }),
          buildFaqSchema(DOC_FAQS),
        ]}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl pb-10 border-b border-zinc-200/80">
          <p className="text-[13px] font-medium text-zinc-400 mb-2">
            Documentation · v{siteConfig.brand.version}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.1]">
            Codiwi Documentation
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Technical guide to Codiwi&apos;s local-first synchronization workflow,
            implemented GitHub OAuth gateway, privacy controls, and conflict
            protection.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar Table of Contents */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Documentation sections"
              className="lg:sticky lg:top-24 rounded-xl border border-zinc-200/80 bg-surface-subtle p-4"
            >
              <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-3">
                On this page
              </p>
              <ul className="space-y-1.5 text-[13px]">
                {DOC_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block py-0.5 text-zinc-600 hover:text-zinc-950 transition-colors"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Documentation Content */}
          <div className="lg:col-span-9 space-y-12 text-[15px] text-zinc-600 leading-relaxed">
            <section id="what-is-codiwi" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                What is Codiwi?
              </h2>
              <p>
                Codiwi is a collaboration and code synchronization layer built
                for software engineering teams using AI coding environments such
                as Cursor, OpenAI Codex, Google Antigravity, and Visual Studio
                Code.
              </p>
              <p className="mt-3">
                When developers build different parts of an application on
                separate machines, local working directories quickly drift apart
                between Git commits. Codiwi connects authorized local project
                folders so compatible saved code updates reach teammates
                automatically without requiring every person to use the same
                editor. Codiwi is not an AI model, not a standalone editor, and
                does not replace GitHub.
              </p>
            </section>

            <section
              id="getting-started"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Getting started
              </h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  Install the Codiwi desktop client for macOS or Windows when
                  release packages are available for your platform.
                </li>
                <li>
                  Authenticate using GitHub OAuth via{" "}
                  <Link
                    href="/api/auth/github"
                    className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900 hover:underline"
                  >
                    /api/auth/github
                  </Link>
                  .
                </li>
                <li>
                  Select your local project folder and create or join an
                  authorized Codiwi team workspace.
                </li>
                <li>
                  Continue coding in Cursor, Codex, Antigravity, or VS Code as
                  Codiwi keeps compatible saved updates aligned across peers.
                </li>
              </ol>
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
                and Intel) and Windows 10/11 (64-bit). Public desktop installer
                packages are currently in beta distribution setup—download buttons
                on the{" "}
                <Link
                  href="/#download"
                  className="text-zinc-950 font-medium underline underline-offset-4"
                >
                  Download section
                </Link>{" "}
                reflect the upcoming beta installer targets.
              </p>
            </section>

            <section
              id="connecting-github"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Connecting GitHub (Implemented Auth Gateway)
              </h2>
              <p>
                This web application implements a stateless GitHub OAuth 2.0
                gateway that verifies your developer identity and hands the
                authenticated token cleanly back to the native desktop client:
              </p>
              <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 font-mono text-xs text-zinc-800 space-y-2 overflow-x-auto">
                <div className="text-zinc-400">
                  # 1. Start OAuth flow (sets CSRF state cookie &amp; redirects to GitHub)
                </div>
                <div>
                  GET /api/auth/github (scopes: {siteConfig.authGateway.scopes})
                </div>
                <div className="text-zinc-400 pt-2">
                  # 2. Server-side token exchange &amp; desktop deep-link handoff
                </div>
                <div>GET /api/auth/callback?code=...&amp;state=...</div>
                <div className="text-zinc-950 font-semibold">
                  -&gt; {siteConfig.brand.protocolScheme}://auth?token=ENCODED_TOKEN
                </div>
              </div>
              <p className="mt-3 text-sm text-zinc-500">
                Required environment variables for self-hosting or Vercel
                deployment: <code className="font-mono text-zinc-800">GITHUB_CLIENT_ID</code>,{" "}
                <code className="font-mono text-zinc-800">GITHUB_CLIENT_SECRET</code>, and{" "}
                <code className="font-mono text-zinc-800">NEXT_PUBLIC_SITE_URL</code>. Auth
                responses send <code className="font-mono text-zinc-800">noindex, nofollow</code>{" "}
                and <code className="font-mono text-zinc-800">Cache-Control: no-store</code>.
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
                Codiwi project channel associated with your repository. Existing
                Git branches, commit history, and GitHub remotes stay untouched.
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
                Project owners invite authorized collaborators via workspace invite
                links or tokens. Only authorized teammates explicitly added to the
                project participate in workspace synchronization.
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
                for architecture details.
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
                can align package versions and avoid &ldquo;works on my machine&rdquo;
                issues across laptops while keeping heavy{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  node_modules/
                </code>{" "}
                excluded locally.
              </p>
            </section>

            <section
              id="security"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Security and privacy
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-zinc-900">Zero cloud source retention:</strong>{" "}
                  Codiwi is designed around local-first synchronization rather
                  than storing your source repositories in a third-party cloud
                  database.
                </li>
                <li>
                  <strong className="text-zinc-900">Stateless auth gateway:</strong>{" "}
                  The web gateway keeps <code className="font-mono text-xs">GITHUB_CLIENT_SECRET</code>{" "}
                  strictly server-side during OAuth token exchange and never
                  persists GitHub access tokens to disk or databases.
                </li>
                <li>
                  <strong className="text-zinc-900">Granular ignore patterns:</strong>{" "}
                  Use <code className="font-mono text-xs">.codiwiignore</code> to
                  quarantine <code className="font-mono text-xs">.env*</code>,{" "}
                  <code className="font-mono text-xs">*.pem</code>, credentials,
                  and build caches strictly on your local hardware.
                </li>
              </ul>
            </section>

            <section
              id="troubleshooting"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-3">
                Troubleshooting
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-zinc-900">GitHub OAuth configuration error:</strong>{" "}
                  Verify <code className="font-mono text-xs">GITHUB_CLIENT_ID</code>,{" "}
                  <code className="font-mono text-xs">GITHUB_CLIENT_SECRET</code>,
                  and <code className="font-mono text-xs">NEXT_PUBLIC_SITE_URL</code>{" "}
                  match your GitHub OAuth App callback URL{" "}
                  <code className="font-mono text-xs">/api/auth/callback</code>.
                </li>
                <li>
                  <strong className="text-zinc-900">Desktop deep-link prompt blocked:</strong>{" "}
                  Allow external protocol prompts in your browser or use the
                  fallback button rendered on the authentication handoff screen.
                </li>
                <li>
                  <strong className="text-zinc-900">Files skipped during sync:</strong>{" "}
                  Check <code className="font-mono text-xs">.codiwiignore</code>{" "}
                  rules to ensure excluded patterns are not filtering source paths.
                </li>
              </ul>
            </section>

            <section
              id="faq"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-4">
                Frequently asked questions
              </h2>
              <div className="space-y-4">
                {DOC_FAQS.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-xl border border-zinc-200 bg-white p-5"
                  >
                    <h3 className="text-base font-semibold text-zinc-950">
                      {item.question}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-600">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="changelog"
              className="scroll-mt-24 pt-8 border-t border-zinc-200/70"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 mb-2">
                Changelog
              </h2>
              <p className="text-xs font-mono text-zinc-400 mb-3">
                v{siteConfig.brand.version} · {siteConfig.brand.releaseDate}
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>
                  Launched Codiwi marketing site, multi-workflow documentation, and
                  public AEO guides for Cursor, Codex, and local code sync.
                </li>
                <li>
                  Hardened stateless GitHub OAuth gateway with CSRF state cookie
                  validation and <code className="font-mono text-xs">X-Robots-Tag: noindex</code>{" "}
                  protections.
                </li>
              </ul>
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
          </div>
        </div>
      </div>
    </SubpageLayout>
  );
}
