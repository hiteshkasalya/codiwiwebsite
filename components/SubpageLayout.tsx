import Link from "next/link";
import { CodiwiMark } from "@/components/CodiwiMark";
import { JsonLd } from "@/components/JsonLd";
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

      {/* Header matching homepage design system */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-border-hairline/80">
        <div className="h-16 max-w-[1120px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 group active:scale-95 transition-transform shrink-0"
          >
            <div className="w-7 h-7 rounded-lg bg-zinc-950 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <CodiwiMark className="w-4 h-2.5" />
            </div>
            <span className="font-semibold text-[17px] tracking-tight text-text-primary">
              Codiwi
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-[13px] font-medium text-text-secondary"
          >
            <Link
              href="/ai-coding-collaboration"
              className="hover:text-text-primary transition-colors"
            >
              Collaboration
            </Link>
            <Link
              href="/real-time-code-sync"
              className="hover:text-text-primary transition-colors"
            >
              Real-Time Sync
            </Link>
            <Link
              href="/use-cases"
              className="hover:text-text-primary transition-colors"
            >
              Use Cases
            </Link>
            <Link
              href="/docs"
              className="hover:text-text-primary transition-colors"
            >
              Docs
            </Link>
            <Link
              href="/blog"
              className="hover:text-text-primary transition-colors"
            >
              Blog
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={siteConfig.nav.signInHref}
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors hidden sm:block px-2"
              title="Sign in with GitHub"
            >
              Sign in
            </a>
            <Link
              href="/#download"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white font-medium text-[13px] hover:bg-black transition-all shadow-sm"
            >
              <span>Download</span>
              <span className="material-symbols-outlined text-[15px]">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Visible Breadcrumb Trail */}
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] text-zinc-500"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={crumb.path} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span className="text-zinc-300">/</span>}
                  {isLast ? (
                    <span className="font-medium text-zinc-900">{crumb.name}</span>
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

        {children}
      </main>

      {/* Shared Footer matching homepage */}
      <footer className="w-full bg-white border-t border-border-hairline mt-16">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <Link href="/" className="flex items-center gap-2.5 mb-3">
                <div className="w-6 h-6 rounded-md bg-zinc-950 flex items-center justify-center text-white">
                  <CodiwiMark className="w-3.5 h-2.5" />
                </div>
                <span className="font-semibold text-[16px] tracking-tight text-zinc-950">
                  Codiwi
                </span>
              </Link>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Real-time collaboration and local project synchronization for
                teams using AI coding environments.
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
                href="/real-time-code-sync"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Real-Time Code Sync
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
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] text-zinc-400 font-medium mb-1">
                Trust &amp; Legal
              </span>
              <Link
                href="/docs#security"
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                Security &amp; Privacy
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
              Download desktop beta →
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
