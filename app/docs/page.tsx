import Link from "next/link";
import { ArrowLeft, KeyRound, Lock, ShieldCheck, Terminal } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-slate-50">
      <Navbar />
      <main className="flex-1 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {siteConfig.brand.name}
          </Link>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            {siteConfig.brand.name} Documentation
          </h1>
          <p className="mt-3 text-base text-slate-400">
            Architecture, Cloud Auth Gateway specification, security guarantees,
            and release notes for v{siteConfig.brand.version}.
          </p>

          <div className="mt-12 space-y-10">
            {/* Cloud Auth Gateway */}
            <section
              id="auth-gateway"
              className="rounded-2xl border border-slate-800/80 bg-bg-secondary p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-accent">
                <KeyRound className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-slate-100">
                  Cloud Auth Gateway &amp; Deep-Link Protocol
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                CodeSync uses a stateless OAuth 2.0 gateway to bridge GitHub
                authentication in your browser with the native desktop daemon.
              </p>
              <div className="mt-5 space-y-3 font-mono text-xs text-slate-300">
                <div className="rounded-xl border border-slate-800 bg-bg-primary p-4">
                  <div className="text-slate-500"># 1. Initiate GitHub OAuth</div>
                  <div className="mt-1 text-accent">
                    GET /api/auth/github (scopes: {siteConfig.authGateway.scopes})
                  </div>
                  <div className="mt-3 text-slate-500">
                    # 2. Server-to-Server Token Exchange &amp; Handoff
                  </div>
                  <div className="mt-1 text-slate-200">
                    GET /api/auth/callback?code=...
                  </div>
                  <div className="mt-1 text-status-online">
                    -&gt; {siteConfig.brand.protocolScheme}://auth?token=ENCODED_TOKEN
                  </div>
                </div>
              </div>
            </section>

            {/* Security */}
            <section
              id="security"
              className="rounded-2xl border border-slate-800/80 bg-bg-secondary p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-accent">
                <Lock className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-slate-100">
                  Security &amp; Privacy Architecture
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-400">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-status-online" />
                  <span>
                    <strong className="text-slate-200">Zero Cloud Source Storage:</strong>{" "}
                    File deltas stream peer-to-peer over Noise-encrypted QUIC
                    channels. CodeSync servers never store your source files.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-status-online" />
                  <span>
                    <strong className="text-slate-200">Stateless Auth Gateway:</strong>{" "}
                    OAuth client secrets stay exclusively on the server during
                    token exchange and tokens are never logged or persisted in
                    databases.
                  </span>
                </li>
              </ul>
            </section>

            {/* Changelog */}
            <section
              id="changelog"
              className="rounded-2xl border border-slate-800/80 bg-bg-secondary p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-accent">
                <Terminal className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-slate-100">
                  Release Notes — v{siteConfig.brand.version}
                </h2>
              </div>
              <p className="mt-2 font-mono text-xs text-slate-500">
                Released {siteConfig.brand.releaseDate}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-400">
                <li>
                  Added universal macOS <code className="text-slate-200">.dmg</code>{" "}
                  build with native Apple Silicon (arm64) and Intel support.
                </li>
                <li>
                  Hardened <code className="text-slate-200">codesync://auth</code>{" "}
                  protocol handoff with fallback launcher and browser prompt
                  guidance.
                </li>
                <li>
                  Reduced background file-watcher memory footprint below 25 MB on
                  Windows 11 and macOS 15.
                </li>
              </ul>
            </section>

            {/* Terms */}
            <section
              id="terms"
              className="rounded-2xl border border-slate-800/80 bg-bg-secondary p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-slate-100">
                Terms of Use
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {siteConfig.brand.name} desktop installers and the Cloud Auth
                Gateway are provided for synchronizing your own authorized
                development environments. For questions or enterprise licensing,
                contact{" "}
                <a
                  href={`mailto:${siteConfig.brand.supportEmail}`}
                  className="text-accent hover:underline"
                >
                  {siteConfig.brand.supportEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
