"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/BrandLogo";
import { GitHubIcon } from "@/components/Icons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-bg-primary/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo showVersion />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {siteConfig.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.nav.signInHref}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-bg-secondary px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-bg-elevated hover:text-white"
          >
            <GitHubIcon className="h-4 w-4 text-slate-300" />
            {siteConfig.nav.signInLabel}
          </a>
          <Link
            href={siteConfig.nav.downloadHref}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-accent/20 transition-colors hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" />
            {siteConfig.nav.downloadLabel}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-bg-secondary hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-bg-primary px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {siteConfig.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-bg-secondary hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-800/80 pt-3">
              <a
                href={siteConfig.nav.signInHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-bg-secondary px-4 py-2.5 text-sm font-medium text-slate-200"
              >
                <GitHubIcon className="h-4 w-4" />
                {siteConfig.nav.signInLabel}
              </a>
              <Link
                href={siteConfig.nav.downloadHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-slate-950"
              >
                <Download className="h-4 w-4" />
                {siteConfig.nav.downloadLabel}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
