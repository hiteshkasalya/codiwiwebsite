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
  buildArticleSchema,
  buildFaqSchema,
  FaqEntry,
} from "@/lib/schema";

const EFFECTIVE_DATE = "December 6, 2026";
const EFFECTIVE_DATE_ISO = "2026-12-06";
const PRIVACY_EMAIL = "hitesh.kasalya@codiwi.com";
const SUPPORT_EMAIL = siteConfig.brand.supportEmail;

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — Data Collection, Sync & Store Disclosures",
  ogTitle: "Privacy Policy | Codiwi",
  description:
    "Official Privacy Policy for Codiwi Desktop (including Microsoft Store builds), codiwi.com, the GitHub OAuth gateway, and the Codiwi synchronization relay.",
  path: "/privacy",
  ogDescription:
    "Transparent disclosure of what data Codiwi collects, accesses locally, encrypts, transmits, and retains across Desktop, Website, and Cloud Relay.",
  keywords: [
    "Codiwi privacy policy",
    "Codiwi Microsoft Store privacy",
    "Codiwi data collection",
    "GitHub OAuth privacy",
    "local code sync privacy",
  ],
});

const POLICY_SECTIONS = [
  { id: "scope", label: "01 · Scope & Covered Services" },
  { id: "information-collected", label: "02 · Information Collected & Accessed" },
  { id: "ai-and-api-keys", label: "03 · AI Tools & API Keys" },
  { id: "how-we-use", label: "04 · How We Use Information" },
  { id: "storage-and-retention", label: "05 · Storage, Encryption & Retention" },
  { id: "third-parties", label: "06 · Third-Party Services" },
  { id: "your-rights", label: "07 · Controls, Rights & Store Disclosures" },
  { id: "children", label: "08 · Children's Privacy" },
  { id: "international", label: "09 · International Transfers" },
  { id: "changes", label: "10 · Policy Updates" },
  { id: "contact", label: "11 · Contact Information" },
];

const DATA_CATEGORY_ROWS = [
  {
    category: "GitHub Account & Identity",
    data: "GitHub user ID, username, display name, email address, avatar URL, and OAuth access token (or user-provided PAT).",
    purpose: "Authenticate your Codiwi session, display teammate identities, list/create repos, and push/pull Git changes you authorize.",
    where: "Local encrypted vault (github-token.json) + local users.json; profile metadata sent to cloud relay on sign-in / OAuth when hosted relay is connected.",
  },
  {
    category: "Local Files & Git Metadata",
    data: "Contents, SHA-256 hashes, and diffs of non-ignored files (up to 2 MB/file) inside connected project folders; Git branch, HEAD SHA, remote URL (embedded basic auth redacted); manifest/lockfile dependencies.",
    purpose: "Detect saved edits, prevent conflicts, synchronize workspaces with approved teammates, and detect dependency drift.",
    where: "Read locally on your device; workspace file ChangeSets are AES-256-GCM encrypted prior to relay transit.",
  },
  {
    category: "Workspace & Collaboration Metadata",
    data: "Workspace/project IDs, project name, linked GitHub repo name, invite tokens, access requests/approvals, role/publishing permissions, online presence, soft file leases, and activity filenames.",
    purpose: "Manage team membership, leader approval, access enforcement, and live collaboration status.",
    where: "Processed by the cloud relay (and stored in PostgreSQL/local SQLite when durable relay storage is enabled).",
  },
  {
    category: "Desktop Launch & Usage Telemetry",
    data: "Random installation UUID, launch event ID, timestamp, OS platform, app version, optional 2-letter country code (derived from IP without storing raw IP), plus signed-in app_launch, invite, and access events.",
    purpose: "Measure aggregate desktop installations, active usage, platform/version adoption, and service reliability.",
    where: "Queued locally in desktop-launches.json; sent to cloud analytics endpoints when cloudApiUrl is configured.",
  },
  {
    category: "Website & Download Analytics",
    data: "Page views, UI click events (download_click, github_signin_click), CSRF cookie (codesync_oauth_state), and on cloud download redirects: platform, version, referrer, User-Agent, and truncated SHA-256 IP hash.",
    purpose: "Protect OAuth against CSRF attacks, deliver installers, and measure website/download usage.",
    where: "codiwi.com (Vercel hosting, Vercel Web Analytics, Google Tag Manager / GA4) and cloud relay database.",
  },
];

const RETENTION_ROWS = [
  {
    store: "Encrypted Relay Sync Revisions",
    backend: "Cloud Relay (PostgreSQL / SQLite)",
    retention: "Up to 7 days, 2,048 revisions, or 128 MiB per workspace (whichever comes first), automatically pruned.",
  },
  {
    store: "Desktop Launch Telemetry (Raw)",
    backend: "Cloud Analytics DB",
    retention: "Approx. 30 days, then aggregated into daily counts (by date, country, OS, version) and deleted from raw table.",
  },
  {
    store: "Daily Workspace Activity Counts",
    backend: "Cloud Analytics DB",
    retention: "90 days (records older than 89 days are pruned).",
  },
  {
    store: "Account, Invite, Access & Event Records",
    backend: "Cloud Database (PostgreSQL / JSON snapshot)",
    retention: "Retained while active/needed for service operation or until deleted upon request (invitations expire after 24h by default).",
  },
  {
    store: "Website OAuth CSRF Cookie",
    backend: "Browser (codiwi.com)",
    retention: "10 minutes max age (deleted immediately on callback completion or mismatch).",
  },
  {
    store: "Local App Config, Keys & Recovery Snapshots",
    backend: "User Device (%APPDATA%\\CodeSync, %APPDATA%\\Codiwi, ~/Library/Application Support/CodeSync)",
    retention: "Stored locally until cleared by you (recovery snapshots capped at 64 MiB total and 12 versions per file).",
  },
];

const PRIVACY_FAQS: FaqEntry[] = [
  {
    question: "Does Codiwi collect telemetry before I sign in?",
    answer:
      "Yes, in packaged desktop builds configured with a cloud API endpoint, Codiwi records app launches (including opens prior to GitHub sign-in) using a randomly generated installation UUID, timestamp, OS platform, and app version. If IP geolocation is enabled on the cloud server, an approximate 2-letter country code may be derived without storing the raw IP address.",
  },
  {
    question: "Does Codiwi store my source code in the cloud?",
    answer:
      "Your canonical source files live on your local hardware and GitHub. When connected to a hosted cloud relay with durable sync enabled, Codiwi temporarily retains AES-256-GCM encrypted ChangeSet payloads on the relay for offline teammate catch-up for up to 7 days, 2,048 revisions, or 128 MiB per workspace before pruning. If a workspace uses a shared workspace secret, the relay cannot decrypt file contents.",
  },
  {
    question: "Does Codiwi access my AI provider API keys or train AI models on my code?",
    answer:
      "No. Inspection of the Codiwi codebase confirms there are no integrated LLM/AI inference SDKs (such as OpenAI, Anthropic, or Gemini APIs). Codiwi does not collect, store, or transmit your AI provider API keys or prompts, and does not train AI models on your code.",
  },
  {
    question: "What local files does the Microsoft Store / Windows desktop app access?",
    answer:
      "Codiwi only reads and writes project files inside local directories that you explicitly select, create, or connect, plus its own local configuration/cache directories. Built-in security filters and .codesyncignore (.codiwiignore) exclude common secret files (.env*, *.pem, *.key, credentials) and build folders (node_modules/, .git/, dist/).",
  },
  {
    question: "How can I delete my data or revoke access?",
    answer:
      "You can sign out inside Codiwi, revoke the Codiwi OAuth application in your GitHub Account Settings, disconnect projects, and delete the local Codiwi/CodeSync folders in %APPDATA% (Windows) or ~/Library/Application Support (macOS). To request deletion of server-side user or analytics records, email hitesh.kasalya@codiwi.com.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SubpageLayout
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy" },
      ]}
    >
      <JsonLd
        data={[
          buildArticleSchema({
            title: "Codiwi Privacy Policy",
            description:
              "Privacy Policy for the Codiwi desktop application (Windows, Microsoft Store, and macOS), codiwi.com website, GitHub OAuth gateway, and cloud synchronization relay.",
            path: "/privacy",
            datePublished: EFFECTIVE_DATE_ISO,
            dateModified: EFFECTIVE_DATE_ISO,
            articleSection: "Legal & Privacy",
            keywords: [
              "Codiwi Privacy Policy",
              "Microsoft Store Privacy Policy",
              "GitHub OAuth",
              "End-to-End Encryption",
              "Desktop Telemetry",
            ],
          }),
          buildFaqSchema(PRIVACY_FAQS),
        ]}
      />

      <SubpageHero
        eyebrow={`Privacy Policy · Effective ${EFFECTIVE_DATE}`}
        title="Privacy Policy."
        titleMuted="Transparent by design, verified in code."
        description="This Privacy Policy explains what personal and technical data Codiwi accesses, collects, encrypts, transmits, and retains across the Codiwi Desktop application (including Microsoft Store MSIX and standalone builds), the codiwi.com website and OAuth gateway, and the Codiwi cloud relay."
        primaryCta={{
          label: "Your Controls & Rights",
          href: "#your-rights",
        }}
        secondaryCta={{
          label: "Security & Safety Guide",
          href: "/security",
        }}
        quickCard={{
          badge: "Microsoft Store & Web",
          title: "Verified Data Practices Summary",
          summary:
            "Written directly from an audit of Codiwi's desktop, daemon, website, and cloud-relay source code.",
          points: [
            { label: "Effective Date", value: EFFECTIVE_DATE },
            { label: "Applies To", value: "Desktop App, codiwi.com, Cloud Relay" },
            { label: "AI API Keys / Training", value: "Not collected or used" },
            { label: "Payload Encryption", value: "AES-256-GCM (PBKDF2 100k)" },
            { label: "Privacy Contact", value: PRIVACY_EMAIL },
          ],
        }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-12 pb-16 space-y-16">
        {/* Quick Navigation */}
        <nav
          aria-label="Privacy Policy sections"
          className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-5 sm:p-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-3">
            Contents
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {POLICY_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-lg border border-zinc-200/80 bg-white px-3.5 py-2 text-[13px] font-medium text-zinc-700 hover:text-zinc-950 hover:border-zinc-300 transition-colors"
              >
                {sec.label}
              </a>
            ))}
          </div>
        </nav>

        {/* 1. Scope */}
        <section id="scope" className="scroll-mt-24 space-y-4">
          <SectionHeading
            eyebrow="01 · Scope"
            title="Who we are and what this policy covers."
            description="Codiwi is a real-time code collaboration and local project synchronization platform operated by Codiwi (founded by Hitesh Kasalya)."
          />
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 space-y-3 text-[14.5px] text-zinc-600 leading-relaxed">
            <p>
              This Privacy Policy applies to all services provided under the{" "}
              <strong className="text-zinc-950">Codiwi</strong> brand (including legacy internal package identifiers labeled{" "}
              <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                CodeSync
              </code>
              ), specifically:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-zinc-950">Codiwi Desktop Application:</strong>{" "}
                The Windows desktop app (distributed as an MSIX package via the{" "}
                <strong className="text-zinc-950">Microsoft Store</strong> with{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  runFullTrust
                </code>{" "}
                desktop capability and Microsoft Edge WebView2, as well as standalone{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  .exe
                </code>{" "}
                installers) and the macOS desktop app (<code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">.dmg</code>).
              </li>
              <li>
                <strong className="text-zinc-950">Codiwi Website &amp; Auth Gateway:</strong>{" "}
                Public pages, installer downloads, and the GitHub OAuth gateway hosted at{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  https://codiwi.com
                </code>{" "}
                (and{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  www.codiwi.com
                </code>
                ).
              </li>
              <li>
                <strong className="text-zinc-950">Codiwi Cloud Relay &amp; API:</strong>{" "}
                The WebSocket and HTTP relay service used for workspace coordination, invite validation, access approvals, encrypted change relay, and product analytics. Users may also run a local LAN relay or configure a self-hosted custom relay URL.
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Information Collected & Accessed */}
        <section id="information-collected" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="02 · Information We Collect & Access"
            title="Data accessed locally, transmitted, or stored."
            description="To comply with Microsoft Store Policy 10.5 and applicable privacy laws, below is a complete breakdown of the personal and technical information Codiwi accesses or processes."
          />

          {/* Summary Table */}
          <div className="rounded-xl border border-zinc-200/90 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50/80 text-zinc-500 font-medium">
                    <th className="py-3.5 px-4 sm:px-5">Category</th>
                    <th className="py-3.5 px-4 sm:px-5">Specific Data Elements</th>
                    <th className="py-3.5 px-4 sm:px-5">Purpose</th>
                    <th className="py-3.5 px-4 sm:px-5">Storage / Processing Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/80 text-zinc-600 align-top">
                  {DATA_CATEGORY_ROWS.map((row) => (
                    <tr key={row.category}>
                      <td className="py-4 px-4 sm:px-5 font-semibold text-zinc-950 whitespace-nowrap">
                        {row.category}
                      </td>
                      <td className="py-4 px-4 sm:px-5 leading-relaxed">{row.data}</td>
                      <td className="py-4 px-4 sm:px-5 leading-relaxed">{row.purpose}</td>
                      <td className="py-4 px-4 sm:px-5 leading-relaxed">{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-3 text-[13.5px] text-zinc-600 leading-relaxed">
              <span className="font-mono text-[11px] text-zinc-400 block">
                02A · AUTHENTICATION
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950">
                GitHub OAuth, Device Flow &amp; Personal Access Tokens
              </h3>
              <p>
                When you sign in to Codiwi Desktop via GitHub (through{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  codiwi.com/api/auth/github
                </code>
                , GitHub Device Flow, or by entering a Personal Access Token), Codiwi requests the{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  read:user
                </code>
                ,{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  user:email
                </code>
                , and{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  repo
                </code>{" "}
                scopes.
              </p>
              <p>
                We retrieve your GitHub user ID, login handle, display name, email address (if available from GitHub), and avatar URL. Your GitHub access token is handed off to the desktop client via the{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  codiwi://auth
                </code>{" "}
                protocol scheme and stored locally on your machine—never persisted on{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  codiwi.com
                </code>{" "}
                auth gateway servers.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-3 text-[13.5px] text-zinc-600 leading-relaxed">
              <span className="font-mono text-[11px] text-zinc-400 block">
                02B · LOCAL FILESYSTEM ACCESS (DESKTOP / MSIX)
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950">
                Full-Trust Local Folder, Git &amp; Process Access
              </h3>
              <p>
                Because Codiwi runs as a desktop synchronization tool (packaged on Windows with{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  runFullTrust
                </code>
                ), it can list local drive letters and folder names when you browse for a project location, and read/write files inside project folders you explicitly create, clone, or authorize.
              </p>
              <p>
                Built-in filters automatically block common secret filenames (such as{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  .env*
                </code>
                ,{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  *.pem
                </code>
                ,{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-900">
                  *.key
                </code>
                ,{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  *credentials*
                </code>
                , SSH keys) and build directories (
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  node_modules/
                </code>
                ,{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  .git/
                </code>
                ), alongside custom rules in{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  .codesyncignore
                </code>{" "}
                (documented as{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  .codiwiignore
                </code>
                ). Any other non-ignored file up to 2 MB in a connected project folder may be read and synced to approved teammates.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-3 text-[13.5px] text-zinc-600 leading-relaxed">
              <span className="font-mono text-[11px] text-zinc-400 block">
                02C · TELEMETRY &amp; DIAGNOSTICS
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950">
                App Launch Reporting &amp; Usage Events
              </h3>
              <p>
                When packaged with a cloud API URL, Codiwi Desktop sends launch telemetry each time the desktop app opens—including launches prior to sign-in. Each launch report includes a random locally persisted{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  installationId
                </code>{" "}
                UUID, launch UUID, timestamp, OS platform, and app version.
              </p>
              <p>
                If server-side country lookup is enabled via a local IP-to-country database, the cloud server looks up your request IP in memory to store only an approximate 2-letter country code without saving raw IP addresses in launch records. When signed in, Codiwi also records{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  app_launch
                </code>
                , sign-in, invite, and workspace access events, plus daily active workspace participation.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-3 text-[13.5px] text-zinc-600 leading-relaxed">
              <span className="font-mono text-[11px] text-zinc-400 block">
                02D · WEBSITE &amp; COOKIES
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950">
                codiwi.com Cookies, Tag Manager &amp; Downloads
              </h3>
              <p>
                On{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  codiwi.com
                </code>
                , the GitHub OAuth gateway sets a temporary HTTP-only CSRF cookie (
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  codesync_oauth_state
                </code>
                , 10-minute lifetime) scoped strictly to{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  /api/auth/callback
                </code>
                .
              </p>
              <p>
                Public website pages also load{" "}
                <strong className="text-zinc-950">Vercel Web Analytics</strong> and{" "}
                <strong className="text-zinc-950">Google Tag Manager / Google Analytics</strong>{" "}
                to track page views and button clicks (such as installer download and sign-in clicks). Separate installer redirect endpoints on the cloud server log platform, version, HTTP referrer, User-Agent, and a truncated 16-character SHA-256 hash of the request IP address.
              </p>
            </div>
          </div>
        </section>

        {/* 3. AI Tools & API Keys */}
        <section id="ai-and-api-keys" className="scroll-mt-24 space-y-5">
          <SectionHeading
            eyebrow="03 · AI Tools, Editors & API Keys"
            title="How Codiwi interacts with AI coding environments."
            description="Codiwi connects developers using external AI coding tools by syncing saved project files—not by intercepting your AI prompts or API keys."
          />
          <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/60 p-6 sm:p-7 space-y-3 text-[14.5px] text-zinc-600 leading-relaxed">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-zinc-950">No Integrated LLM SDKs or AI Model Training:</strong>{" "}
                Inspection of the Codiwi application codebase shows that Codiwi does not embed OpenAI, Anthropic, Google Gemini, or other LLM inference SDKs, and does not transmit your source code or prompts to AI providers for model training or code generation.
              </li>
              <li>
                <strong className="text-zinc-950">No Collection of Third-Party AI Credentials:</strong>{" "}
                Codiwi does not ask for, store, or transmit your Cursor, OpenAI Codex, Google Antigravity, Claude Code, or other third-party AI provider passwords, session cookies, or API keys.
              </li>
              <li>
                <strong className="text-zinc-950">Independent External Tools:</strong>{" "}
                Each developer runs their preferred editor or AI tool locally under that third-party vendor&apos;s own terms and privacy policy. Codiwi&apos;s local environment adapters only inspect workspace metadata (such as checking whether a local{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  .gemini
                </code>{" "}
                folder exists inside a connected project directory).
              </li>
            </ul>
          </div>
        </section>

        {/* 4. How We Use Information */}
        <section id="how-we-use" className="scroll-mt-24 space-y-5">
          <SectionHeading
            eyebrow="04 · Purposes of Processing"
            title="How Codiwi uses the information it processes."
          />
          <div className="rounded-xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            {[
              {
                title: "Authenticate & Connect GitHub Repositories",
                body: "Verify your GitHub identity, list or create repositories you choose, manage collaborator invitations, and perform automated or manual Git fetch/push backups to GitHub.",
              },
              {
                title: "Synchronize Authorized Team Workspaces",
                body: "Deliver encrypted file ChangeSets and snapshots between approved workspace peers, detect overlapping edits, preserve local conflict backups, and enforce leader approval and viewer/editor roles.",
              },
              {
                title: "Protect Secrets & Local Integrity",
                body: "Apply built-in sensitive-file blocking, .codesyncignore rules, symbolic-link checks, path-traversal guards, and local pre-overwrite recovery history.",
              },
              {
                title: "Measure Usage, Reliability & Delivery",
                body: "Monitor aggregate desktop opens, installation counts, OS/version distribution, download metrics, and website traffic to operate and improve Codiwi.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 space-y-1.5">
                <h3 className="text-[15.5px] font-semibold text-zinc-950">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-zinc-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Storage, Encryption & Retention */}
        <section id="storage-and-retention" className="scroll-mt-24 space-y-6">
          <SectionHeading
            eyebrow="05 · Storage, Encryption & Retention"
            title="Where data lives, how it is protected, and how long it is kept."
            description="Codiwi combines local-first device storage with bounded cloud relay retention when durable offline catch-up is active."
          />

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 space-y-3 text-[14px] text-zinc-600 leading-relaxed">
            <h3 className="text-[16px] font-semibold text-zinc-950">
              Cryptographic Protections
            </h3>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-zinc-950">Workspace Sync Encryption:</strong>{" "}
                File payloads inside ChangeSets are encrypted locally using{" "}
                <strong className="text-zinc-950">AES-256-GCM</strong> with keys derived via{" "}
                <strong className="text-zinc-950">PBKDF2-HMAC-SHA256</strong> (100,000 iterations). When a workspace secret is created and shared in the invite link fragment (
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  #key=...
                </code>
                ), the hosted relay only stores and forwards ciphertext it cannot decrypt.{" "}
                <span className="text-zinc-500">
                  (Note: If a workspace runs without a workspace secret, the fallback key derives from the workspace ID; additionally, relay routing metadata such as workspace IDs, user IDs, device IDs, and activity/lease file paths is not inside the AES-GCM envelope.)
                </span>
              </li>
              <li>
                <strong className="text-zinc-950">Local Token Storage:</strong>{" "}
                On Windows, GitHub tokens in{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  github-token.json
                </code>{" "}
                are protected using{" "}
                <strong className="text-zinc-950">Windows DPAPI</strong> (
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  DataProtectionScope.CurrentUser
                </code>
                ), with an AES-256-GCM fallback derived from OS user/host attributes on macOS, Linux, or if DPAPI is unavailable.
              </li>
              <li>
                <strong className="text-zinc-950">Transport Security:</strong>{" "}
                Hosted relays, GitHub APIs, and{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  codiwi.com
                </code>{" "}
                use HTTPS / WSS (TLS). Local IPC between the Codiwi Desktop UI, daemon, and native launcher binds to loopback{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  127.0.0.1
                </code>
                . When using a local LAN relay fallback, traffic travels over your local network.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200/90 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50/80 text-zinc-500 font-medium">
                    <th className="py-3.5 px-4 sm:px-5">Data Store</th>
                    <th className="py-3.5 px-4 sm:px-5">Location</th>
                    <th className="py-3.5 px-4 sm:px-5">Verified Retention / Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/80 text-zinc-600 align-top">
                  {RETENTION_ROWS.map((row) => (
                    <tr key={row.store}>
                      <td className="py-4 px-4 sm:px-5 font-semibold text-zinc-950">
                        {row.store}
                      </td>
                      <td className="py-4 px-4 sm:px-5">{row.backend}</td>
                      <td className="py-4 px-4 sm:px-5 leading-relaxed">{row.retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-[13px] text-zinc-500 leading-relaxed">
            <strong className="text-zinc-800">Local files &amp; uninstallation:</strong>{" "}
            Uninstalling the standalone Windows version preserves local configuration and state under{" "}
            <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
              %APPDATA%\CodeSync
            </code>{" "}
            and WebView2 data under{" "}
            <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
              %APPDATA%\Codiwi\webview2_data
            </code>{" "}
            (and{" "}
            <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
              ~/Library/Application Support/CodeSync
            </code>{" "}
            on macOS) unless manually removed. Connected project folders on your disk remain untouched when you disconnect a project or uninstall Codiwi. User-initiated diagnostic exports (
            <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
              /api/diagnostics/export
            </code>
            ) are saved only locally when you choose to download them.
          </p>
        </section>

        {/* 6. Third-Party Services */}
        <section id="third-parties" className="scroll-mt-24 space-y-5">
          <SectionHeading
            eyebrow="06 · Third-Party Services & Disclosures"
            title="External services that Codiwi communicates with."
            description="We do not sell your personal information or source code, and we do not share your source code for third-party advertising."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13.5px] text-zinc-600 leading-relaxed">
            {[
              {
                name: "GitHub (Microsoft / GitHub, Inc.)",
                detail:
                  "Handles OAuth sign-in, Device Flow authorization, user profile/email retrieval, repository metadata, collaborator invites, and Git push/fetch operations you initiate or authorize.",
              },
              {
                name: "Vercel (codiwi.com Hosting & Web Analytics)",
                detail:
                  "Hosts the codiwi.com web application and OAuth gateway and collects website analytics via @vercel/analytics.",
              },
              {
                name: "Google Tag Manager & Google Analytics (codiwi.com)",
                detail:
                  "Public web pages on codiwi.com load Google Tag Manager (GTM) and/or Google Analytics to measure traffic and click events. Does not run inside the Codiwi Desktop app.",
              },
              {
                name: "Cloud Relay & Database Infrastructure (Render / Neon PostgreSQL)",
                detail:
                  "When hosted cloud sync is enabled, workspace policies, invitations, user profile records, analytics, and up to 7 days of encrypted ChangeSet revisions are routed/stored via hosted cloud and PostgreSQL infrastructure.",
              },
              {
                name: "Microsoft Edge WebView2 & Microsoft Store",
                detail:
                  "On Windows, Codiwi renders its desktop interface using Microsoft Edge WebView2 Evergreen runtime. Microsoft Store distribution and store crash/install telemetry are governed by Microsoft's own terms and privacy statement.",
              },
              {
                name: "DB-IP Geolocation Dataset (Local Server Lookup)",
                detail:
                  "Where enabled on the cloud server via CODIWI_COUNTRY_DB, approximate country lookup uses a local DB-IP dataset file without calling an external geolocation API.",
              },
            ].map((tp) => (
              <div
                key={tp.name}
                className="rounded-xl border border-zinc-200 bg-white p-5 space-y-1.5"
              >
                <h3 className="text-[15px] font-semibold text-zinc-950">{tp.name}</h3>
                <p>{tp.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] text-zinc-500 leading-relaxed">
            We may also disclose information if required to comply with applicable law, valid legal process, or to protect the security and integrity of Codiwi and its users. Standalone non-Store desktop builds additionally poll{" "}
            <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
              https://www.codiwi.com/releases/latest.json
            </code>{" "}
            every 6 hours to check for newer release version strings; Microsoft Store builds disable this check and receive updates through the Microsoft Store.
          </p>
        </section>

        {/* 7. Your Controls, Rights & Microsoft Store Disclosures */}
        <section id="your-rights" className="scroll-mt-24 space-y-5">
          <SectionHeading
            eyebrow="07 · Your Choices, Rights & Store Disclosures"
            title="How to control your data and exercise privacy rights."
          />
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 space-y-4 text-[14px] text-zinc-600 leading-relaxed">
            <div>
              <h3 className="text-[15.5px] font-semibold text-zinc-950 mb-1.5">
                In-App &amp; Local Controls
              </h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-zinc-950">Exclude Sensitive Files:</strong>{" "}
                  Configure{" "}
                  <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                    .codesyncignore
                  </code>{" "}
                  in project Settings (or directly in your repo root) to prevent specific files or folders from leaving your computer.
                </li>
                <li>
                  <strong className="text-zinc-950">Manage Workspace Access &amp; GitHub Publishing:</strong>{" "}
                  Project leaders can require manual join approval, assign viewer (read-only) vs. editor roles, gate GitHub publishing permissions, toggle Automatic GitHub Publishing, revoke invites, or remove teammates at any time.
                </li>
                <li>
                  <strong className="text-zinc-950">Disconnect Projects &amp; Revoke GitHub Access:</strong>{" "}
                  Sign out inside Codiwi Desktop to delete your local token file, disconnect projects, and revoke the Codiwi OAuth app in your GitHub Account Settings.
                </li>
                <li>
                  <strong className="text-zinc-950">Custom / Local Relay Option:</strong>{" "}
                  You can configure a custom WebSocket relay URL in Settings or collaborate over a local network relay instead of a hosted cloud relay.
                </li>
                <li>
                  <strong className="text-zinc-950">Device Location &amp; Hardware Permissions:</strong>{" "}
                  Codiwi does not request GPS/Windows Location Services, camera, microphone, or contacts permissions. Approximate country-level location is inferred only if server-side IP lookup is configured on the cloud relay.
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-zinc-100">
              <h3 className="text-[15.5px] font-semibold text-zinc-950 mb-1.5">
                Access, Correction &amp; Deletion Requests (GDPR, UK GDPR, CCPA/CPRA)
              </h3>
              <p>
                Depending on your jurisdiction (including the European Economic Area, United Kingdom, and California), you may have rights to request access to, correction of, portability of, restriction of, or deletion of personal data we hold about you (such as cloud account profile rows in{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                  codiwi_users
                </code>{" "}
                or invite/access-request records), and to opt out of browser analytics cookies using your browser settings or content blockers. Because Codiwi does not currently expose an automated self-service cloud account deletion button in the desktop UI, please submit data access or deletion requests directly to{" "}
                <a
                  href={`mailto:${PRIVACY_EMAIL}`}
                  className="font-medium text-zinc-950 underline underline-offset-4"
                >
                  {PRIVACY_EMAIL}
                </a>{" "}
                with your GitHub username so we can verify your identity and process your request.
              </p>
            </div>
          </div>
        </section>

        {/* 8, 9, 10 Compact Legal Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div id="children" className="scroll-mt-24 rounded-xl border border-zinc-200 bg-white p-6 space-y-2">
            <span className="font-mono text-[11px] text-zinc-400 block">
              08 · CHILDREN&apos;S PRIVACY
            </span>
            <h3 className="text-[15.5px] font-semibold text-zinc-950">
              Not directed to children
            </h3>
            <p className="text-[13.5px] text-zinc-600 leading-relaxed">
              Codiwi is a software developer tool and is not directed to children under 13 (or the applicable minimum digital consent age in your jurisdiction, such as 16 in parts of the EEA). We do not knowingly collect personal information from children. If you believe a child has provided personal information, contact us for removal.
            </p>
          </div>

          <div id="international" className="scroll-mt-24 rounded-xl border border-zinc-200 bg-white p-6 space-y-2">
            <span className="font-mono text-[11px] text-zinc-400 block">
              09 · INTERNATIONAL TRANSFERS
            </span>
            <h3 className="text-[15.5px] font-semibold text-zinc-950">
              Cross-border processing
            </h3>
            <p className="text-[13.5px] text-zinc-600 leading-relaxed">
              Our cloud infrastructure, hosting providers (such as Vercel, Render, and Neon), and third-party services (such as GitHub and Google) may process data in the United States or other jurisdictions where they operate, which may have different data protection laws than your home jurisdiction.
            </p>
          </div>

          <div id="changes" className="scroll-mt-24 rounded-xl border border-zinc-200 bg-white p-6 space-y-2">
            <span className="font-mono text-[11px] text-zinc-400 block">
              10 · POLICY UPDATES
            </span>
            <h3 className="text-[15.5px] font-semibold text-zinc-950">
              Changes to this policy
            </h3>
            <p className="text-[13.5px] text-zinc-600 leading-relaxed">
              We may update this Privacy Policy as Codiwi evolves or to reflect changes in our codebase, infrastructure, or legal requirements. Updates will be posted at{" "}
              <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded text-zinc-900">
                https://codiwi.com/privacy
              </code>{" "}
              with a revised effective date.
            </p>
          </div>
        </section>

        {/* 11. Contact */}
        <section
          id="contact"
          className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 block">
              11 · Contact Information
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950">
              Privacy questions, security disclosures &amp; data requests.
            </h2>
            <p className="text-[14px] text-zinc-600 leading-relaxed">
              Codiwi is founded and maintained by{" "}
              <strong className="text-zinc-950">Hitesh Kasalya</strong>. To ask about this Privacy Policy, Microsoft Store compliance disclosures, or request deletion of your data, reach out directly:
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-zinc-950 text-white text-[13px] font-medium hover:bg-black transition-colors"
            >
              {PRIVACY_EMAIL}
            </a>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-zinc-200 bg-white text-zinc-900 text-[13px] font-medium hover:bg-zinc-50 transition-colors"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <SectionHeading
            eyebrow="Privacy FAQ"
            title="Common questions about Codiwi data practices."
          />
          <FaqAccordion items={PRIVACY_FAQS} openFirstCount={2} />
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <Link
            href="/security"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Security &amp; Installer Verification →
          </Link>
          <Link
            href="/docs"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            Technical Documentation →
          </Link>
          <Link
            href="/about"
            className="text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
          >
            About Codiwi →
          </Link>
        </div>

        <CtaBanner
          eyebrow="Public & Transparent"
          title="Inspect how Codiwi connects local workspaces safely."
          description="Review our security verification guide, installer SHA-256 checksums, and local exclusion controls."
          primaryCta={{
            label: "Security & Safety",
            href: "/security",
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
