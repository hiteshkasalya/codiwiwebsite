import Link from "next/link";
import { CodiwiMark } from "@/components/CodiwiMark";
import { JsonLd } from "@/components/JsonLd";
import { SubpageHeaderClient } from "@/components/SubpageHeaderClient";
import { siteConfig } from "@/config/site";
import { BreadcrumbItem, buildBreadcrumbSchema } from "@/lib/schema";

interface SubpageLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
}

export function SubpageLayout({ breadcrumbs, children }: SubpageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-text-primary">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <SubpageHeaderClient />

      <main className="flex-1">
        {/* Visible Breadcrumb Strip */}
        <div className="border-b border-zinc-100 bg-white">
          <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-[12px] text-zinc-500"
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <span
                    key={crumb.path}
                    className="inline-flex items-center gap-1.5"
                  >
                    {idx > 0 && <span className="text-zinc-300">/</span>}
                    {isLast ? (
                      <span className="font-medium text-zinc-900">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link
                        href={crumb.path}
                        className="hover:text-zinc-900 transition-colors"
                      >
                        {crumb.name}
                      </Link>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        </div>

        {children}
      </main>

      {/* Shared Footer matching homepage */}
      <footer className="w-full bg-white border-t border-border-hairline mt-16">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-3">
                <div className="w-6 h-6 rounded-md bg-zinc-950 flex items-center justify-center text-white">
                  <CodiwiMark className="w-3.5 h-2.5" />
                </div>
                <span className="font-semibold text-[16px] tracking-tight text-zinc-950">
                  Codiwi
                </span>
              </Link>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Vibe coding, together. Real-time collaboration and local project
                synchronization across AI coding environments.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] text-zinc-400 font-medium mb-1">
                Product
              </span>
              <Link
                href="/ai-coding-collaboration"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                AI Coding Collaboration
              </Link>
              <Link
                href="/team-vibe-coding"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Team Vibe Coding
              </Link>
              <Link
                href="/codiwi-vs-github"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Codiwi vs GitHub
              </Link>
              <Link
                href="/codiwi-vs-live-share"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Codiwi vs Live Share
              </Link>
              <Link
                href="/real-time-code-sync"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Real-Time Code Sync
              </Link>
              <Link
                href="/how-it-works"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                How It Works
              </Link>
              <Link
                href="/cursor-collaboration"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Cursor Collaboration
              </Link>
              <Link
                href="/codex-collaboration"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Codex Collaboration
              </Link>
              <Link
                href="/use-cases"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Use Cases
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] text-zinc-400 font-medium mb-1">
                Resources
              </span>
              <Link
                href="/about"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                About Codiwi
              </Link>
              <Link
                href="/docs"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Documentation
              </Link>
              <Link
                href="/blog"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Engineering Blog
              </Link>
              <a
                href={siteConfig.brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                GitHub
              </a>
              <Link
                href="/docs#changelog"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Changelog
              </Link>
              <a
                href="/llms.txt"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                llms.txt
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] text-zinc-400 font-medium mb-1">
                Trust &amp; Legal
              </span>
              <Link
                href="/privacy"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/security"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Security &amp; Safety
              </Link>
              <Link
                href="/docs#security"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Security Docs
              </Link>
              <Link
                href="/docs#terms"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Terms of Use
              </Link>
              <Link
                href="/docs#faq"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                FAQ
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[12px] text-zinc-500">
              © 2026 Codiwi. Different AI tools. Different developers. One
              connected project.
            </p>
            <Link
              href="/#download"
              className="text-[12px] font-medium text-zinc-900 hover:underline"
            >
              Download desktop app →
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
