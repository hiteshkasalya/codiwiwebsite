import { ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AppleIcon, WindowsIcon } from "@/components/Icons";
import { LiveSyncPreview } from "@/components/LiveSyncPreview";

export function HeroSection() {
  const { badges, headline, subheadline, primaryCtas } = siteConfig.hero;

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid-sm [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        {/* Feature Badges */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
          {badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 font-mono text-xs font-medium text-accent"
            >
              <Sparkles className="h-3 w-3" />
              {badge}
            </span>
          ))}
        </div>

        {/* Headline & Tagline */}
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-slate-50 sm:text-6xl sm:leading-[1.08]">
          {headline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {subheadline}
        </p>

        {/* Dual Primary CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={primaryCtas.windows.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between gap-4 rounded-xl bg-accent px-6 py-3.5 text-left text-slate-950 shadow-lg shadow-accent/20 transition-all hover:bg-accent-hover sm:w-auto sm:min-w-[270px]"
          >
            <div className="flex items-center gap-3">
              <WindowsIcon />
              <div>
                <div className="text-sm font-bold leading-tight">
                  {primaryCtas.windows.label}
                </div>
                <div className="font-mono text-[11px] font-medium text-slate-900/80">
                  {primaryCtas.windows.meta}
                </div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </a>

          <a
            href={primaryCtas.macos.href}
            download
            className="group flex w-full items-center justify-between gap-4 rounded-xl border border-slate-700/90 bg-bg-secondary px-6 py-3.5 text-left text-slate-100 transition-all hover:border-accent/50 hover:bg-bg-elevated sm:w-auto sm:min-w-[270px]"
          >
            <div className="flex items-center gap-3">
              <AppleIcon />
              <div>
                <div className="text-sm font-bold leading-tight">
                  {primaryCtas.macos.label}
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  {primaryCtas.macos.meta}
                </div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
          </a>
        </div>

        <LiveSyncPreview />
      </div>
    </section>
  );
}
