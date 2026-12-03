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
import { siteConfig } from "@/config/site";
import {
  DEFAULT_DESKTOP_RELEASE_VERSION,
  DESKTOP_INSTALLER_SPECS,
} from "@/lib/desktop-release";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildArticleSchema,
  buildFaqSchema,
  buildSoftwareApplicationSchema,
  FaqEntry,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Is Codiwi Safe? Security, Privacy & Installer Verification",
  ogTitle: "Is Codiwi Safe? Security, Privacy & Trust | Codiwi",
  description:
    "Learn how Codiwi protects your source code, local secrets, and GitHub account. Understand local-first sync, .codiwiignore isolation, and Windows/macOS desktop installer checks.",
  path: "/security",
  ogDescription:
    "Transparent breakdown of Codiwi's local-first sync architecture, stateless GitHub OAuth gateway, .codiwiignore secret isolation, and Windows/macOS installer warning guidance.",
  keywords: [
    "is Codiwi safe",
    "Codiwi security",
    "Codiwi privacy",
    "Codiwi Windows SmartScreen warning",
    "Codiwi macOS Gatekeeper",
    ".codiwiignore security",
  ],
});

const CODIWI_IGNORE_BASELINE = `# Secrets and credentials stay strictly on your own machine
.env
.env.*
*.pem
*.key
credentials.json

# Heavy dependencies and local build artifacts stay excluded
node_modules/
.next/
dist/`;

const SECURITY_FAQS: FaqEntry[] = [
  {
    question: "Is Codiwi safe to install and use on private codebases?",
    answer:
      "Codiwi is designed around a local-first workflow where source files stay on authorized teammates' machines rather than being stored in a cloud repository database. Sensitive files such as .env*, *.pem, and credentials.json are excluded locally via .codiwiignore, and GitHub sign-in runs through a stateless server-side OAuth gateway.",
  },
  {
    question:
      "Why might Windows SmartScreen or macOS Gatekeeper show a warning on a new desktop installer?",
    answer:
      "New or early-stage developer desktop software often triggers Windows Defender SmartScreen ('Windows protected your PC') or macOS Gatekeeper prompts until download reputation builds up or platform signing and notarization propagate across every release binary. Always verify that you downloaded the installer directly from https://codiwi.com and check the official release checksum before proceeding.",
  },
  {
    question:
      "Does Codiwi store my source code or train AI models on my code?",
    answer:
      "No. Codiwi is not an AI coding model and does not train AI models on your source code. It is a local project synchronization layer that keeps compatible saved changes aligned between authorized teammates while leaving Git and GitHub as your permanent source control.",
  },
  {
    question: "What permissions does Codiwi request during GitHub login?",
    answer:
      "Codiwi's implemented OAuth gateway (/api/auth/github) requests read:user, user:email, and repo scopes with CSRF state cookie validation (codesync_oauth_state). Client secrets stay strictly on the server, and auth pages send X-Robots-Tag: noindex and Cache-Control: no-store headers.",
  },
  {
    question:
      "How does Codiwi prevent .env files, API keys, and secrets from syncing?",
    answer:
      "Codiwi uses .codiwiignore rules so environment files (.env, .env.*), private keys (*.pem, *.key), credentials.json, and dependency/build folders (node_modules/, .next/, dist/) remain strictly on your local disk and are excluded from workspace synchronization.",
  },
  {
    question:
      "Can Codiwi silently overwrite my uncommitted code if a teammate edits the same file?",
    answer:
      "No. When two developers save overlapping changes in the same file region before syncing, Codiwi detects the conflict and preserves local modifications rather than silently overwriting work or performing speculative merges.",
  },
];

export default function SecurityPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Security & Safety", path: "/security" },
      ]}
    >
      <JsonLd
        data={[
          buildSoftwareApplicationSchema(),
          buildArticleSchema({
            title: "Is Codiwi Safe? Security, Privacy & Installer Verification",
            description:
              "Technical security and privacy overview for Codiwi: local-first synchronization, .codiwiignore secret isolation, stateless GitHub OAuth gateway, and installer verification.",
            path: "/security",
            datePublished: "2026-12-01",
            articleSection: "Security & Trust",
            keywords: [
              "is Codiwi safe",
              "Codiwi security",
              "local-first code sync",
              ".codiwiignore",
            ],
          }),
          buildFaqSchema(SECURITY_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow="Security, Privacy & Trust"
        title="Is Codiwi Safe?"
        titleMuted="Local-first by architecture."
        description="Codiwi is built so your source code and secrets stay on authorized team hardware. Review exactly what data Codiwi accesses, how .codiwiignore isolates credentials, and why Windows or macOS may show a publisher verification prompt."
        primaryCta={{
          label: "Read Security Docs",
          href: "/docs#security",
        }}
        secondaryCta={{
          label: "Inspect GitHub Repo",
          href: "/docs#connecting-github",
        }}
        quickCard={{
          badge: "Direct Answer",
          title: "Verified Security Boundaries",
          summary:
            "Codiwi is a local project synchronization tool—not an AI training pipeline or cloud code host.",
          points: [
            { label: "Source Storage", value: "Local hardware (no cloud repo DB)" },
            { label: "Secrets Rule", value: ".codiwiignore isolates .env* & keys" },
            { label: "Auth Flow", value: "Stateless GitHub OAuth + CSRF check" },
            { label: "Conflict Guard", value: "Never silently overwrites overlaps" },
          ],
        }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-14 pb-16 space-y-20">
        {/* Core Trust Pillars */}
        <section>
          <SectionHeading
            eyebrow="How Your Data Is Handled"
            title="Transparent handling of code, credentials, and identity."
            description="Every boundary below reflects the implemented architecture documented in Codiwi's web gateway and workspace guides."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "01 · Local-First Storage",
                title: "Zero cloud code retention",
                body: "Your source code lives in your team's authorized local project directories. Codiwi does not persist your codebase in a third-party cloud database or train AI models on your files.",
              },
              {
                label: "02 · Credential Isolation",
                title: ".codiwiignore keeps secrets local",
                body: "Environment variables (.env, .env.*), private certificates (*.pem), credentials.json, and build caches like node_modules/ stay strictly on your own disk.",
              },
              {
                label: "03 · Stateless OAuth Gateway",
                title: "Server-side GitHub exchange",
                body: "Sign-in at /api/auth/github uses CSRF state cookie validation, keeps GITHUB_CLIENT_SECRET server-side, and sends Cache-Control: no-store and X-Robots-Tag: noindex.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-zinc-200 bg-white p-6 space-y-2"
              >
                <span className="font-mono text-[11px] text-zinc-400 block">
                  {card.label}
                </span>
                <h3 className="text-[16px] font-semibold text-zinc-950 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-[13.5px] text-zinc-600 leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Windows SmartScreen & macOS Gatekeeper Explanation */}
        <section className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 space-y-6">
          <SectionHeading
            eyebrow="Installer Warnings Explained"
            title="Why Windows or macOS may warn on newly released developer software."
            description="If Windows SmartScreen or macOS Gatekeeper displays a warning, it does not automatically mean an application is malicious—here is why it happens and how to verify official Codiwi files."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-zinc-600 leading-relaxed">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-2.5">
              <h3 className="text-[15.5px] font-semibold text-zinc-950">
                Windows Defender SmartScreen
              </h3>
              <p>
                Microsoft SmartScreen flags newly released executables that have
                not yet accumulated broad Windows download reputation or signed
                certificates. This is expected for early-stage desktop releases.
              </p>
              <ol className="list-decimal pl-5 space-y-1 text-[13px] text-zinc-600 pt-1">
                <li>
                  If Chrome or Edge warns in the download bar, choose{" "}
                  <strong className="text-zinc-900">Keep</strong> →{" "}
                  <strong className="text-zinc-900">Keep anyway</strong>.
                </li>
                <li>
                  When opening <code className="font-mono text-zinc-900">Codiwi-Setup.exe</code>,
                  click <strong className="text-zinc-900">More info</strong> →{" "}
                  <strong className="text-zinc-900">Run anyway</strong>.
                </li>
              </ol>
              <p className="text-xs text-zinc-500 pt-1">
                Before running any Windows installer, confirm the download URL
                originated strictly from{" "}
                <strong className="text-zinc-900">https://codiwi.com</strong>{" "}
                and verify its SHA-256 checksum below.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-2.5">
              <h3 className="text-[15.5px] font-semibold text-zinc-950">
                macOS Gatekeeper
              </h3>
              <p>
                Apple Gatekeeper checks Developer ID signing and notarization
                tickets on <code className="font-mono text-zinc-900">.dmg</code>{" "}
                downloads. Current unsigned releases prompt a one-time approval
                dialog on first launch.
              </p>
              <ol className="list-decimal pl-5 space-y-1 text-[13px] text-zinc-600 pt-1">
                <li>
                  Drag <code className="font-mono text-zinc-900">Codiwi.app</code>{" "}
                  to <strong className="text-zinc-900">Applications</strong> and
                  try opening it once, then click{" "}
                  <strong className="text-zinc-900">Done</strong>.
                </li>
                <li>
                  Open <strong className="text-zinc-900">System Settings → Privacy &amp; Security</strong>,
                  scroll to Security, and click{" "}
                  <strong className="text-zinc-900">Open Anyway</strong> (or run{" "}
                  <code className="font-mono text-zinc-900">
                    xattr -cr /Applications/Codiwi.app
                  </code>
                  ).
                </li>
              </ol>
              <p className="text-xs text-zinc-500 pt-1">
                Only open macOS builds downloaded directly from{" "}
                <strong className="text-zinc-900">https://codiwi.com</strong>.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[14.5px] font-semibold text-zinc-950">
                Official v{DEFAULT_DESKTOP_RELEASE_VERSION} SHA-256 Checksums
              </h3>
              <span className="text-xs font-mono text-zinc-500">
                https://codiwi.com/downloads/*
              </span>
            </div>
            <div className="divide-y divide-zinc-200/80 border border-zinc-200/80 rounded-lg overflow-hidden">
              {Object.values(DESKTOP_INSTALLER_SPECS).map((spec) => (
                <div
                  key={spec.target}
                  className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 bg-zinc-50/40"
                >
                  <div className="text-xs font-medium text-zinc-900">
                    <span className="font-mono">{spec.filename}</span>{" "}
                    <span className="text-zinc-500 font-normal">
                      ({spec.sizeLabel})
                    </span>
                  </div>
                  <code className="font-mono text-[11.5px] text-zinc-600 break-all">
                    {spec.sha256}
                  </code>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
            <h3 className="text-[14.5px] font-semibold text-zinc-950 mb-2">
              Quick Verification Checklist for Developers
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-[13.5px] text-zinc-600">
              <li>
                Confirm your browser address bar reads{" "}
                <code className="font-mono text-zinc-900">https://codiwi.com</code>{" "}
                before signing in or downloading any package.
              </li>
              <li>
                Confirm GitHub OAuth prompts show the official Codiwi OAuth
                application redirecting back to{" "}
                <code className="font-mono text-zinc-900">
                  https://codiwi.com/api/auth/callback
                </code>
                .
              </li>
              <li>
                Inspect and customize your{" "}
                <code className="font-mono text-zinc-900">.codiwiignore</code>{" "}
                file before connecting a local workspace directory.
              </li>
            </ul>
          </div>
        </section>

        {/* .codiwiignore Baseline */}
        <section className="space-y-5">
          <SectionHeading
            eyebrow="Local Isolation"
            title="Baseline .codiwiignore configuration."
            description="Exclude secrets, private keys, and local dependency trees before linking your project folder."
          />
          <CopyableCodeBlock
            filename=".codiwiignore"
            label="Recommended exclusions"
            code={CODIWI_IGNORE_BASELINE}
            variant="dark"
          />
          <div className="flex flex-wrap gap-4 text-sm font-medium pt-2">
            <Link
              href="/team-vibe-coding"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Team Vibe Coding Guide →
            </Link>
            <Link
              href="/how-it-works"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              How Codiwi Works →
            </Link>
            <Link
              href="/real-time-code-sync"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Real-Time Code Sync →
            </Link>
            <Link
              href="/docs#security"
              className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              Technical Security Docs →
            </Link>
          </div>
        </section>

        {/* Security FAQ */}
        <section>
          <SectionHeading
            eyebrow="Security & Safety FAQ"
            title="Common questions about Codiwi safety and privacy."
          />
          <FaqAccordion items={SECURITY_FAQS} openFirstCount={3} />
        </section>

        <CtaBanner
          eyebrow="Transparent & Local-First"
          title="Build together without giving up control of your code."
          description="Authenticate via GitHub OAuth or inspect our full technical architecture documentation."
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
