"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, ExternalLink, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HeroWorkspaceDemo } from "@/components/HeroWorkspaceDemo";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { CompatibilitySection } from "@/components/CompatibilitySection";
import { CodiwiMark } from "@/components/CodiwiMark";
import { DownloadGuideModal } from "@/components/DownloadGuideModal";
import { FaqAccordion } from "@/components/SubpageUI";
import { trackCodiwiEvent } from "@/lib/analytics";
import { HOME_FAQS } from "@/lib/home-faqs";
import {
  WINDOWS_MICROSOFT_STORE_URL,
  type MacosDownloadTarget,
  type getDesktopRelease,
} from "@/lib/desktop-release";

export function CodiwiLanding({ desktopRelease }: { desktopRelease: ReturnType<typeof getDesktopRelease> }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDownloadTarget, setActiveDownloadTarget] =
    useState<MacosDownloadTarget | null>(null);

  const trackDownload = (platform: string) => {
    trackCodiwiEvent("download_click", {
      platform,
      location: "download_section",
    });
  };

  const handleInstallerDownload = (target: MacosDownloadTarget) => {
    trackDownload(target);
    setActiveDownloadTarget(target);
  };

  return (
    <>
      {/* TOP NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-border-hairline/80 transition-all">
        <div className="h-16 max-w-[1200px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <a
              className="flex items-center gap-2.5 group active:scale-95 transition-transform"
              href="#hero"
            >
              <div className="w-7 h-7 rounded-lg bg-zinc-950 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
                <CodiwiMark className="w-4 h-2.5" />
              </div>
              <span className="font-semibold text-[17px] tracking-tight text-text-primary">
                Codiwi
              </span>
            </a>
          </div>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            <a
              className="text-[13px] font-medium text-text-primary hover:text-zinc-600 transition-colors"
              href="#hero"
            >
              Product
            </a>
            <a
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
              href="#how-it-works"
            >
              How it works
            </a>
            <a
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
              href="#features"
            >
              Features
            </a>
            <Link
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
              href="/ai-coding-collaboration"
            >
              Collaboration
            </Link>
            <Link
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
              href="/real-time-code-sync"
            >
              Sync
            </Link>
            <Link
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
              href="/docs"
            >
              Docs
            </Link>
            <Link
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
              href="/blog"
            >
              Blog
            </Link>
            <Link
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
              href="/about"
            >
              About
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors hidden sm:block px-2 active:scale-95"
              href={siteConfig.nav.signInHref}
              onClick={() =>
                trackCodiwiEvent("github_signin_click", { location: "navbar" })
              }
              title="Sign in with GitHub"
            >
              Sign in
            </a>
            <a
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 text-white font-medium text-[13px] hover:bg-black transition-all shadow-sm hover:shadow active:scale-95"
              href="#download"
              onClick={() =>
                trackCodiwiEvent("download_click", {
                  platform: "scroll_to_download",
                  location: "navbar",
                })
              }
            >
              <span>Download</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-200/80 bg-white px-5 py-4 shadow-lg">
            <nav aria-label="Mobile" className="grid grid-cols-2 gap-1.5 mb-3">
              {[
                { label: "How it works", href: "#how-it-works" },
                { label: "Features", href: "#features" },
                { label: "Team Vibe Coding", href: "/team-vibe-coding" },
                { label: "Collaboration", href: "/ai-coding-collaboration" },
                { label: "Real-Time Sync", href: "/real-time-code-sync" },
                { label: "Cursor Workflow", href: "/cursor-collaboration" },
                { label: "Codex Workflow", href: "/codex-collaboration" },
                { label: "Use Cases", href: "/use-cases" },
                { label: "Documentation", href: "/docs" },
                { label: "Blog", href: "/blog" },
                { label: "About", href: "/about" },
                { label: "FAQ", href: "#faq" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-[13px] font-medium text-zinc-700 hover:bg-zinc-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="pt-3 border-t border-zinc-100 flex items-center gap-2.5">
              <a
                href={siteConfig.nav.signInHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2 rounded-lg border border-zinc-200 text-[13px] font-medium text-zinc-800"
              >
                Sign in with GitHub
              </a>
              <a
                href="#download"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2 rounded-full bg-zinc-950 text-white text-[13px] font-medium"
              >
                Download
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="w-full pt-16 bg-surface-canvas min-h-screen">
        {/* HERO SECTION */}
        <section
          className="relative w-full pt-8 pb-14 sm:pt-14 sm:pb-20 md:pt-24 md:pb-28 overflow-hidden scroll-mt-16"
          id="hero"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            {/* Main Headline */}
            <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-8">
              <h1 className="text-[32px] sm:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] text-zinc-950 leading-[1.08]">
                Codiwi keeps your team’s code in sync
                <br className="hidden sm:block" />{" "}
                <span className="text-zinc-500 font-normal">across editors.</span>
              </h1>
              <p className="mt-4 sm:mt-6 text-[15.5px] sm:text-xl text-zinc-600 max-w-2xl mx-auto font-normal leading-relaxed">
                Sync compatible saved changes across your team&apos;s local project
                folders while everyone keeps coding in Cursor, Codex, Antigravity,
                Claude Code, or VS Code. Use GitHub for commits and code review.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 mb-4 sm:mb-5">
              {/* macOS CTA */}
              <a
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-zinc-900 hover:bg-black text-white text-[14px] font-medium transition-all shadow-sm hover:shadow group active:scale-95"
                href="#download"
                onClick={() =>
                  trackCodiwiEvent("download_click", {
                    platform: "macos_hero_cta",
                    location: "hero",
                  })
                }
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.44c.66-.82 1.11-1.96.99-3.1-.96.04-2.13.64-2.82 1.45-.61.71-1.14 1.86-1 2.98 1.07.08 2.17-.51 2.83-1.33z"></path>
                </svg>
                <span>Download for macOS</span>
              </a>

              {/* Windows CTA */}
              <a
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200 text-[14px] font-medium transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] group active:scale-95"
                href={WINDOWS_MICROSOFT_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCodiwiEvent("download_click", {
                    platform: "windows_hero_cta",
                    location: "hero",
                  })
                }
              >
                <svg
                  className="w-4 h-4 fill-current text-zinc-700"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802"></path>
                </svg>
                <span>Download for Windows</span>
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="text-center mb-6 sm:mb-10">
              <p className="text-[12px] text-zinc-500 font-normal">
                Available for Apple Silicon, Intel Mac, and Windows (Microsoft Store) •
                Free to download •{" "}
                <a
                  className="text-zinc-900 hover:underline underline-offset-4 font-medium transition-colors"
                  href="/team-vibe-coding"
                >
                  Set up a four-person team →
                </a>
              </p>
            </div>

            {/* CRISP ELEGANT WHITE PRODUCT MOCKUP */}
            <HeroWorkspaceDemo />
          </div>
        </section>

        {/* PROBLEM & SOLUTION (EDITORIAL COMPARISON LEDGER) */}
        <section
          className="w-full py-14 md:py-28 bg-surface-subtle border-y border-border-hairline scroll-mt-16"
          id="comparison"
        >
          <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
                AI made coding faster.{" "}
                <span className="text-zinc-400 font-normal">
                  Teamwork should be too.
                </span>
              </h2>
              <p className="mt-3.5 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
                Your team can use any AI coding tool they prefer. Codiwi keeps
                everyone&apos;s local project in sync automatically.{" "}
                <Link
                  href="/team-vibe-coding"
                  className="text-zinc-950 font-medium underline underline-offset-4 hover:text-zinc-700"
                >
                  Read the 4-developer team vibe coding guide →
                </Link>{" "}
                or compare{" "}
                <Link
                  href="/codiwi-vs-github"
                  className="text-zinc-950 font-medium underline underline-offset-4 hover:text-zinc-700"
                >
                  Codiwi vs GitHub
                </Link>{" "}
                and{" "}
                <Link
                  href="/codiwi-vs-live-share"
                  className="text-zinc-950 font-medium underline underline-offset-4 hover:text-zinc-700"
                >
                  Codiwi vs Live Share
                </Link>
                .
              </p>
            </div>

            {/* Clean Architectural Comparison Ledger */}
            <div className="rounded-xl border border-zinc-200/90 bg-white overflow-hidden">
              {/* Desktop Column Headers */}
              <div className="hidden lg:grid lg:grid-cols-[170px_1fr_1fr] border-b border-zinc-200/80">
                <div className="px-6 py-4 bg-white flex items-center">
                  <span className="text-[12px] font-medium text-zinc-400">
                    Workflow
                  </span>
                </div>
                <div className="px-7 py-4 bg-zinc-50/75 border-l border-zinc-200/80 flex items-center justify-between">
                  <span className="text-[14px] font-medium text-zinc-500">
                    Without Codiwi
                  </span>
                  <span className="text-[12px] text-zinc-400">
                    Manual handoffs
                  </span>
                </div>
                <div className="px-7 py-4 bg-white border-l border-zinc-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CodiwiMark className="w-4 h-2.5 text-zinc-950 shrink-0" />
                    <span className="text-[14px] font-semibold tracking-[-0.01em] text-zinc-950">
                      With Codiwi
                    </span>
                  </div>
                  <span className="text-[12px] font-medium text-zinc-900">
                    Real-time sync
                  </span>
                </div>
              </div>

              {/* Comparison Rows */}
              <div className="divide-y divide-zinc-200/80">
                {[
                  {
                    topic: "Workspace",
                    withoutTitle: "Code stays stuck on one laptop.",
                    withoutDesc:
                      "Teammates can't see your AI edits until you push.",
                    withTitle: "Any AI tool, same project.",
                    withDesc:
                      "Work with Cursor, Codex, Antigravity, or VS Code side by side.",
                  },
                  {
                    topic: "Sharing",
                    withoutTitle: "Manual snippet sharing.",
                    withoutDesc:
                      "Pasting files and code blocks in chat just to stay aligned.",
                    withTitle: "Automatic sync on save.",
                    withDesc:
                      "Clean edits arrive directly in teammates' local folders.",
                  },
                  {
                    topic: "Git flow",
                    withoutTitle: "Constant git pulls break flow.",
                    withoutDesc:
                      "Stopping your work repeatedly just to fetch updates.",
                    withTitle: "Automatic GitHub push and pull.",
                    withDesc:
                      "When enabled and permitted, Codiwi pushes eligible changes and applies compatible GitHub updates in the background.",
                  },
                  {
                    topic: "Safety",
                    withoutTitle: "Overwriting each other's work.",
                    withoutDesc:
                      "Parallel edits create merge conflicts that waste hours.",
                    withTitle: "Built-in conflict protection.",
                    withDesc:
                      "Overlapping changes are flagged safely instead of overwriting work.",
                  },
                  {
                    topic: "Setup",
                    withoutTitle: '"Works on my machine" bugs.',
                    withoutDesc:
                      "Different packages or versions break builds across laptops.",
                    withTitle: "Consistent team setup.",
                    withDesc:
                      "Catch package or runtime mismatches before they block anyone.",
                  },
                ].map((row) => (
                  <div
                    key={row.topic}
                    className="grid grid-cols-1 lg:grid-cols-[170px_1fr_1fr]"
                  >
                    <div className="px-6 pt-5 pb-2 lg:py-5 bg-white flex items-start">
                      <span className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em]">
                        {row.topic}
                      </span>
                    </div>

                    <div className="px-6 py-3 lg:px-7 lg:py-5 bg-zinc-50/75 lg:border-l lg:border-zinc-200/80">
                      <span className="lg:hidden block text-[11px] font-medium text-zinc-400 mb-1">
                        Without Codiwi
                      </span>
                      <p className="text-[14px] leading-[1.6] tracking-[-0.005em]">
                        <span className="font-medium text-zinc-700">
                          {row.withoutTitle}
                        </span>{" "}
                        <span className="text-zinc-500">{row.withoutDesc}</span>
                      </p>
                    </div>

                    <div className="px-6 pt-3 pb-5 lg:px-7 lg:py-5 bg-white lg:border-l lg:border-zinc-200/80">
                      <span className="lg:hidden block text-[11px] font-semibold text-zinc-950 mb-1">
                        With Codiwi
                      </span>
                      <p className="text-[14px] leading-[1.6] tracking-[-0.005em]">
                        <span className="font-medium text-zinc-950">
                          {row.withTitle}
                        </span>{" "}
                        <span className="text-zinc-600">{row.withDesc}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <HowItWorksSection />

        {/* FEATURES GRID */}
        <FeaturesSection />

        {/* UNIVERSAL TOOL COMPATIBILITY */}
        <CompatibilitySection />

        {/* SECURITY SECTION */}
        <section
          className="w-full py-14 md:py-28 bg-surface-subtle border-b border-border-hairline scroll-mt-16"
          id="security"
        >
          <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em] mb-2">
                  Local-first security
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
                  Your code. Your team.{" "}
                  <span className="text-zinc-400 font-normal">
                    Your control.
                  </span>
                </h2>
                <p className="mt-4 text-base text-zinc-500 leading-relaxed">
                  Source code belongs strictly on your team&apos;s hardware.
                  Codiwi isolates secrets, stores zero code in the cloud, and
                  streams over encrypted tunnels.{" "}
                  <Link
                    href="/security"
                    className="text-zinc-950 font-medium underline underline-offset-4 hover:text-zinc-700"
                  >
                    Read our security &amp; safety overview →
                  </Link>
                </p>

                <div className="mt-8 space-y-4">
                  <div className="border-l-2 border-zinc-950 pl-4">
                    <h3 className="text-zinc-950 text-[14.5px] font-semibold block">
                      Zero cloud code retention
                    </h3>
                    <p className="text-zinc-500 text-[13.5px] mt-0.5 leading-relaxed">
                      Files move peer-to-peer over encrypted channels without
                      sitting on third-party servers.
                    </p>
                  </div>
                  <div className="border-l-2 border-zinc-200 pl-4">
                    <h3 className="text-zinc-950 text-[14.5px] font-semibold block">
                      End-to-end cryptographic streams
                    </h3>
                    <p className="text-zinc-500 text-[13.5px] mt-0.5 leading-relaxed">
                      Every workspace generates ephemeral ChaCha20-Poly1305
                      session keys automatically.
                    </p>
                  </div>
                  <div className="border-l-2 border-zinc-200 pl-4">
                    <h3 className="text-zinc-950 text-[14.5px] font-semibold block">
                      Granular .codesyncignore rules
                    </h3>
                    <p className="text-zinc-500 text-[13.5px] mt-0.5 leading-relaxed">
                      Keep{" "}
                      <code className="text-zinc-900 bg-zinc-200/60 px-1 py-0.5 rounded text-[11px] font-mono">
                        .env
                      </code>
                      , certificates, and credentials strictly on your laptop.
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Light Architectural Manifest */}
              <div className="lg:col-span-7">
                <div className="rounded-xl bg-white border border-zinc-200/90 shadow-[0_14px_40px_-16px_rgba(9,9,11,0.08)] overflow-hidden">
                  <div className="px-5 py-3.5 bg-zinc-50/80 border-b border-zinc-200/80 flex items-center justify-between text-[12px]">
                    <span className="font-mono font-medium text-zinc-900">
                      .codesyncignore
                    </span>
                    <span className="text-zinc-500 font-medium">
                      Local isolation enforced
                    </span>
                  </div>

                  <div className="p-5 font-mono text-[12px] leading-relaxed space-y-3 bg-white">
                    <div>
                      <div className="text-zinc-400 text-[11px] mb-1.5">
                        # Quarantined strictly on local machine
                      </div>
                      <div className="space-y-1">
                        {[".env*", "*.pem", "credentials.json"].map((rule) => (
                          <div
                            key={rule}
                            className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200/70 text-zinc-700"
                          >
                            <span>{rule}</span>
                            <span className="font-sans text-[11px] text-zinc-400">
                              Local only
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1">
                      <div className="text-zinc-400 text-[11px] mb-1.5">
                        # Encrypted peer-to-peer sync
                      </div>
                      <div className="space-y-1">
                        {["!src/**", "!packages/**"].map((rule) => (
                          <div
                            key={rule}
                            className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white border border-zinc-900/20 text-zinc-950"
                          >
                            <span className="font-medium">{rule}</span>
                            <span className="font-sans text-[11px] font-medium text-zinc-900">
                              ✓ Synced E2E
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-zinc-50/80 border-t border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between text-[11.5px] text-zinc-500 gap-2">
                    <span>SHA-256 block verification active</span>
                    <span className="font-medium text-zinc-900">
                      Zero cloud storage
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DOWNLOAD SECTION */}
        <section
          className="w-full py-16 md:py-32 bg-white relative overflow-hidden scroll-mt-16"
          id="download"
        >
          <div className="max-w-[1120px] mx-auto px-5 sm:px-8 text-center">
            <div className="max-w-2xl mx-auto mb-14">
              <p className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em] mb-2">
                Get started
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-zinc-950 leading-[1.08]">
                Stop building alone.
                <br />
                <span className="text-zinc-400 font-normal">
                  Start building together.
                </span>
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
                Link your team&apos;s local project folders and sync compatible
                saved changes while each developer works in their own editor.
              </p>
            </div>

            <p className="mb-6 text-sm text-zinc-600">
              {desktopRelease
                ? `Version ${desktopRelease.version} · Microsoft Store (Windows) · Unsigned .dmg (macOS)`
                : "Available on Microsoft Store for Windows and .dmg for macOS."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
              {/* macOS Card */}
              <div className="rounded-xl bg-white border border-zinc-200/90 p-7 sm:p-8 flex flex-col justify-between hover:border-zinc-900/25 transition-all shadow-[0_2px_10px_-4px_rgba(9,9,11,0.04)] hover:shadow-[0_14px_36px_-16px_rgba(9,9,11,0.1)]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-950">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.44c.66-.82 1.11-1.96.99-3.1-.96.04-2.13.64-2.82 1.45-.61.71-1.14 1.86-1 2.98 1.07.08 2.17-.51 2.83-1.33z"></path>
                      </svg>
                    </div>
                    <span className="text-[11.5px] font-medium text-zinc-500">
                      macOS 12+
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                    Codiwi for macOS
                  </h3>
                  <p className="text-[13.5px] text-zinc-500 mb-6 leading-relaxed">
                    Native Apple Silicon (M1–M4) and Intel support with
                    background filesystem sync.
                  </p>
                </div>
                {desktopRelease && (
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={desktopRelease.downloads.macos_apple_silicon}
                      download="Codiwi-mac-arm64.dmg"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-zinc-950 text-white font-medium text-[13px] hover:bg-zinc-800 transition-all active:scale-95 cursor-pointer"
                      onClick={() =>
                        handleInstallerDownload("macos_apple_silicon")
                      }
                    >
                      <span>Apple Silicon</span>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={desktopRelease.downloads.macos_intel}
                      download="Codiwi-mac-x64.dmg"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-medium text-[13px] transition-all active:scale-95 cursor-pointer"
                      onClick={() => handleInstallerDownload("macos_intel")}
                    >
                      <span>Intel (.dmg)</span>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Windows Card */}
              <div className="rounded-xl bg-white border border-zinc-200/90 p-7 sm:p-8 flex flex-col justify-between hover:border-zinc-900/25 transition-all shadow-[0_2px_10px_-4px_rgba(9,9,11,0.04)] hover:shadow-[0_14px_36px_-16px_rgba(9,9,11,0.1)]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-950">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802"></path>
                      </svg>
                    </div>
                    <span className="text-[11.5px] font-medium text-zinc-500">
                      Microsoft Store · Windows 10 / 11
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                    Codiwi for Windows
                  </h3>
                  <p className="text-[13.5px] text-zinc-500 mb-6 leading-relaxed">
                    Official Microsoft Store release with automatic updates,
                    native tray controls, and WSL compatibility.
                  </p>
                </div>
                <a
                  href={WINDOWS_MICROSOFT_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-[13px] font-medium transition-all active:scale-95 cursor-pointer"
                  onClick={() => trackDownload("windows_microsoft_store")}
                >
                  <span>Download from Microsoft Store</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="mt-5 text-[12.5px] text-zinc-500">
              Windows installs directly from the Microsoft Store with no
              warnings. macOS Gatekeeper may ask for one-time approval on{" "}
              <code className="font-mono text-zinc-700">.dmg</code> install.{" "}
              <Link
                href="/security"
                className="text-zinc-900 font-medium underline underline-offset-4 hover:text-zinc-700"
              >
                macOS install guide &amp; SHA-256 checksums →
              </Link>
            </p>
          </div>
        </section>

        {/* WORKFLOW HUBS & FAQ SECTION (AEO + ARCHITECTURE CLARITY) */}
        <section
          className="w-full py-14 md:py-28 bg-surface-subtle border-t border-border-hairline scroll-mt-16"
          id="faq"
        >
          <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-14">
            {/* Guides & Workflows Bento Directory */}
            <div>
              <div className="max-w-2xl mb-8">
                <p className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em] mb-2">
                  Explore documentation &amp; workflows
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
                  Built to fit alongside{" "}
                  <span className="text-zinc-400 font-normal">
                    your team&apos;s tools.
                  </span>
                </h2>
              </div>

              <div className="rounded-xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-hidden">
                {[
                  {
                    tag: "Platform overview",
                    title: "AI Coding Collaboration",
                    desc: "How teams pair Cursor, OpenAI Codex, Antigravity, and VS Code on one shared project.",
                    href: "/ai-coding-collaboration",
                  },
                  {
                    tag: "Core sync engine",
                    title: "Real-Time Code Sync",
                    desc: "Filesystem watching, .codesyncignore isolation, conflict detection, and Git coexistence.",
                    href: "/real-time-code-sync",
                  },
                  {
                    tag: "Editor workflow",
                    title: "Cursor Collaboration",
                    desc: "Keep multiple Cursor sessions synchronized with mixed-tool teammates in real time.",
                    href: "/cursor-collaboration",
                  },
                  {
                    tag: "CLI & agent workflow",
                    title: "OpenAI Codex Collaboration",
                    desc: "Propagate local files written by Codex tasks cleanly to teammates' editor folders.",
                    href: "/codex-collaboration",
                  },
                  {
                    tag: "Team scenarios",
                    title: "Team Use Cases",
                    desc: "See how college capstones, hackathon teams, and startups collaborate in parallel.",
                    href: "/use-cases",
                  },
                  {
                    tag: "Technical reference",
                    title: "Documentation & Auth Gateway",
                    desc: "Setup steps, GitHub OAuth protocol, security boundaries, and troubleshooting.",
                    href: "/docs",
                  },
                ].map((hub) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    className="group bg-white hover:bg-[#FBFBFA] p-6 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div>
                      <span className="text-[11px] font-mono text-zinc-400 block mb-2">
                        {hub.tag}
                      </span>
                      <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] group-hover:underline underline-offset-4">
                        {hub.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-zinc-500 leading-relaxed">
                        {hub.desc}
                      </p>
                    </div>
                    <span className="text-[12.5px] font-medium text-zinc-950">
                      Explore guide →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Answer-First Frequently Asked Questions */}
            <div>
              <div className="max-w-2xl mb-8">
                <p className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em] mb-2">
                  Questions &amp; boundaries
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
                  Frequently asked questions
                </h2>
              </div>
              <FaqAccordion items={HOME_FAQS} openFirstCount={2} />
              <Link href="/docs#automatic-github-sync" className="mr-6 mt-5 inline-block text-sm font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-950">
                Set up automatic GitHub sync
              </Link>
              <Link href="/about#founder" className="mt-5 inline-block text-sm font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-950">
                Meet Hitesh Kasalya, Codiwi’s founder
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL WHITE FOOTER */}
      <footer className="w-full bg-white border-t border-border-hairline">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-6 h-6 rounded-md bg-zinc-950 flex items-center justify-center text-white">
                  <CodiwiMark className="w-3.5 h-2.5" />
                </div>
                <span className="font-semibold text-[16px] tracking-tight text-zinc-950">
                  Codiwi
                </span>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Vibe coding, together. Real-time collaboration across every AI
                coding environment.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] text-zinc-400 font-medium mb-1">
                Product
              </span>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/ai-coding-collaboration"
              >
                AI Coding Collaboration
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/team-vibe-coding"
              >
                Team Vibe Coding
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/codiwi-vs-github"
              >
                Codiwi vs GitHub
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/codiwi-vs-live-share"
              >
                Codiwi vs Live Share
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/real-time-code-sync"
              >
                Real-Time Code Sync
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/cursor-collaboration"
              >
                Cursor Collaboration
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/codex-collaboration"
              >
                Codex Collaboration
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/use-cases"
              >
                Use Cases
              </Link>
              <a
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="#download"
              >
                Download
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] text-zinc-400 font-medium mb-1">
                Resources
              </span>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/about"
              >
                About Codiwi
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/docs"
              >
                Documentation
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/blog"
              >
                Blog
              </Link>
              <a
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href={siteConfig.brand.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/docs#changelog"
              >
                Changelog
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/docs#faq"
              >
                FAQ
              </Link>
              <a
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/llms.txt"
              >
                llms.txt
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[12px] text-zinc-400 font-medium mb-1">
                Legal
              </span>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/security"
              >
                Security &amp; Safety
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/privacy"
              >
                Privacy Policy
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/docs#terms"
              >
                Terms of Service
              </Link>
              <Link
                className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
                href="/docs#security"
              >
                Security Disclosure
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[12px] text-zinc-500">
              © 2026 Codiwi Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {desktopRelease && (
        <DownloadGuideModal
          target={activeDownloadTarget}
          version={desktopRelease.version}
          downloadHref={
            activeDownloadTarget
              ? desktopRelease.downloads[activeDownloadTarget]
              : null
          }
          onClose={() => setActiveDownloadTarget(null)}
        />
      )}
    </>
  );
}
