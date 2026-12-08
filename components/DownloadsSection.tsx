"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Download, ExternalLink, Monitor, Shield } from "lucide-react";
import { siteConfig } from "@/config/site";

type PlatformFilter = "all" | "windows" | "macos";

export function DownloadsSection() {
  const [filter, setFilter] = useState<PlatformFilter>("all");
  const { eyebrow, title, subtitle, artifacts } = siteConfig.downloads;

  const visibleArtifacts =
    filter === "all"
      ? artifacts
      : artifacts.filter((artifact) => artifact.platform === filter);

  return (
    <section
      id="downloads"
      className="border-t border-slate-800/70 bg-bg-secondary/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {subtitle}
            </p>
          </div>

          {/* Version & Release Notes Pill */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-bg-primary px-3 py-1.5 font-mono text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-status-online" />
              v{siteConfig.brand.version} • {siteConfig.brand.releaseDate}
            </span>
            <Link
              href={siteConfig.brand.releaseNotesUrl}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-bg-primary px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent/40 hover:text-accent-hover"
            >
              Release Notes
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Platform Filter Tabs */}
        <div
          className="mt-10 inline-flex rounded-xl border border-slate-800 bg-bg-primary p-1"
          role="tablist"
          aria-label="Filter installers by operating system"
        >
          {(
            [
              { id: "all", label: "All Platforms" },
              { id: "windows", label: "Windows (Store)" },
              { id: "macos", label: "macOS (.dmg)" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-accent text-slate-950"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Installer Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleArtifacts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-bg-secondary p-6 transition-colors hover:border-accent/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-bg-primary px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                    <Monitor className="h-3.5 w-3.5" />
                    {item.extension}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {item.size}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-100">
                  {item.label}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{item.sublabel}</p>

                <dl className="mt-5 space-y-2 border-t border-slate-800/80 pt-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">Architecture</dt>
                    <dd className="font-mono text-slate-300">
                      {item.architecture}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-500">System Req.</dt>
                    <dd className="text-right text-slate-300">
                      {item.requirements}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                {item.platform === "windows" ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-hover"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Get on Microsoft Store
                  </a>
                ) : (
                  <a
                    href={item.href}
                    download
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-hover"
                  >
                    <Download className="h-4 w-4" />
                    Download {item.extension}
                  </a>
                )}
                <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                  <Shield className="h-3 w-3 text-status-online" />
                  <span>{item.checksumLabel}</span>
                  <Check className="h-3 w-3 text-status-online" />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
