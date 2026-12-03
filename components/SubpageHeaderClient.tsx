"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { CodiwiMark } from "@/components/CodiwiMark";
import { siteConfig } from "@/config/site";
import { trackCodiwiEvent } from "@/lib/analytics";

const SUBPAGE_TABS = [
  { label: "Collaboration", href: "/ai-coding-collaboration" },
  { label: "Real-Time Sync", href: "/real-time-code-sync" },
  { label: "Cursor", href: "/cursor-collaboration" },
  { label: "Codex", href: "/codex-collaboration" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Docs", href: "/docs" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

/** Active-aware top bar and responsive mobile drawer shared across all documentation & hub routes. */
export function SubpageHeaderClient() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isTabActive = (href: string) =>
    pathname === href || (href === "/blog" && pathname.startsWith("/blog/"));

  return (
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

        {/* Desktop Tab Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 text-[13px]"
        >
          {SUBPAGE_TABS.map((tab) => {
            const active = isTabActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-2.5 py-1.5 rounded-lg transition-colors ${
                  active
                    ? "bg-zinc-950 text-white font-medium shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/80 font-medium"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={siteConfig.nav.signInHref}
            onClick={() =>
              trackCodiwiEvent("github_signin_click", {
                location: "subpage_navbar",
              })
            }
            className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors hidden sm:block px-2"
            title="Sign in with GitHub"
          >
            Sign in
          </a>
          <Link
            href="/#download"
            onClick={() =>
              trackCodiwiEvent("download_click", {
                platform: "scroll_to_download",
                location: "subpage_navbar",
              })
            }
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white font-medium text-[13px] hover:bg-black transition-all shadow-sm"
          >
            <span>Download</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-zinc-200/80 bg-white px-5 py-4 shadow-lg">
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-1.5 mb-3">
            <Link
              href="/team-vibe-coding"
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                isTabActive("/team-vibe-coding")
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              Team Vibe Coding
            </Link>
            {SUBPAGE_TABS.map((tab) => {
              const active = isTabActive(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-zinc-950 text-white"
                      : "text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-zinc-100 flex items-center gap-2.5">
            <a
              href={siteConfig.nav.signInHref}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2 rounded-lg border border-zinc-200 text-[13px] font-medium text-zinc-800"
            >
              Sign in with GitHub
            </a>
            <Link
              href="/#download"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2 rounded-full bg-zinc-950 text-white text-[13px] font-medium"
            >
              Download
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
