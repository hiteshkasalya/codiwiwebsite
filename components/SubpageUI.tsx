import Link from "next/link";
import { Plus } from "lucide-react";
import type { FaqEntry } from "@/lib/schema";

interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  titleMuted?: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  quickCard?: {
    badge: string;
    title: string;
    summary: string;
    points?: { label: string; value: string }[];
  };
}

/** Startup-grade monochrome hero header matching Codiwi's homepage aesthetic. */
export function SubpageHero({
  eyebrow,
  title,
  titleMuted,
  description,
  primaryCta,
  secondaryCta,
  quickCard,
}: SubpageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border-hairline bg-white">
      {/* Subtle architectural radial dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_75%_80%_at_50%_0%,#000_55%,transparent_100%)] opacity-75"
      />

      <div className="relative max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-12 sm:pb-16">
        <div
          className={`grid grid-cols-1 ${
            quickCard ? "lg:grid-cols-12 lg:items-end gap-8 lg:gap-10" : ""
          }`}
        >
          <div className={quickCard ? "lg:col-span-7" : "max-w-3xl"}>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/95 px-3 py-1 text-[12px] font-medium text-zinc-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-zinc-950 leading-[1.08]">
              {title}
              {titleMuted && (
                <>
                  {" "}
                  <span className="text-zinc-400 font-normal">{titleMuted}</span>
                </>
              )}
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-[18px] text-zinc-600 leading-relaxed max-w-2xl">
              {description}
            </p>

            {(primaryCta || secondaryCta) && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {primaryCta &&
                  (primaryCta.href.startsWith("/api/") ? (
                    <a
                      href={primaryCta.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-[13.5px] font-medium hover:bg-black transition-all shadow-sm active:scale-95"
                    >
                      <span>{primaryCta.label}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <Link
                      href={primaryCta.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-[13.5px] font-medium hover:bg-black transition-all shadow-sm active:scale-95"
                    >
                      <span>{primaryCta.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                {secondaryCta &&
                  (secondaryCta.href.startsWith("/api/") ? (
                    <a
                      href={secondaryCta.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200 text-[13.5px] font-medium transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] active:scale-95"
                    >
                      <span>{secondaryCta.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={secondaryCta.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200 text-[13.5px] font-medium transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] active:scale-95"
                    >
                      <span>{secondaryCta.label}</span>
                    </Link>
                  ))}
              </div>
            )}
          </div>

          {quickCard && (
            <div className="lg:col-span-5">
              <aside className="rounded-xl border border-zinc-200/90 bg-white/95 p-5 sm:p-6 shadow-[0_14px_40px_-16px_rgba(9,9,11,0.08)]">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-zinc-100">
                  <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-zinc-400">
                    {quickCard.badge}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <h2 className="text-[16px] font-semibold tracking-tight text-zinc-950">
                  {quickCard.title}
                </h2>
                <p className="mt-2 text-[13.5px] text-zinc-600 leading-relaxed">
                  {quickCard.summary}
                </p>
                {quickCard.points && quickCard.points.length > 0 && (
                  <dl className="mt-4 pt-3.5 border-t border-zinc-100 grid grid-cols-1 gap-2.5 text-[12px]">
                    {quickCard.points.map((pt) => (
                      <div
                        key={pt.label}
                        className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3"
                      >
                        <dt className="text-zinc-400 shrink-0">{pt.label}</dt>
                        <dd className="font-mono text-zinc-800 font-medium sm:text-right break-words">
                          {pt.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </aside>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  muted?: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  muted,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl mb-8 sm:mb-10">
      <p className="text-[12.5px] font-medium text-zinc-400 tracking-[-0.01em] mb-1.5">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.14]">
        {title}
        {muted && (
          <>
            {" "}
            <span className="text-zinc-400 font-normal">{muted}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] sm:text-base text-zinc-500 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

interface FaqAccordionProps {
  items: FaqEntry[];
  openFirstCount?: number;
}

/** Native accessible accordion keeping 100% of FAQ answers in initial SSR HTML. */
export function FaqAccordion({ items, openFirstCount = 2 }: FaqAccordionProps) {
  return (
    <div className="rounded-xl border border-zinc-200/90 bg-white divide-y divide-zinc-200/80 overflow-hidden">
      {items.map((item, idx) => (
        <details
          key={item.question}
          open={idx < openFirstCount}
          className="group"
        >
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 hover:bg-zinc-50/70 transition-colors">
            <h3 className="text-[15px] sm:text-[16px] font-semibold tracking-[-0.01em] text-zinc-950">
              {item.question}
            </h3>
            <span className="w-6 h-6 rounded-full border border-zinc-200 bg-white flex items-center justify-center text-zinc-500 shrink-0 group-hover:border-zinc-400 transition-colors">
              <Plus className="w-3.5 h-3.5 transition-transform duration-200 group-open:rotate-45" />
            </span>
          </summary>
          <div className="px-5 sm:px-6 pb-5 pt-0.5 text-[14px] text-zinc-600 leading-relaxed max-w-3xl">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}

interface CtaBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export function CtaBanner({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: CtaBannerProps) {
  return (
    <section className="rounded-2xl border border-zinc-200/90 bg-zinc-950 text-white p-7 sm:p-10 shadow-[0_20px_50px_-24px_rgba(9,9,11,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="max-w-2xl">
        <p className="text-[12px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
          {eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-tight">
          {title}
        </h2>
        <p className="mt-2.5 text-[14.5px] text-zinc-400 leading-relaxed">
          {description}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 shrink-0">
        {primaryCta.href.startsWith("/api/") ? (
          <a
            href={primaryCta.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 text-[13.5px] font-medium hover:bg-zinc-200 transition-colors active:scale-95"
          >
            <span>{primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <Link
            href={primaryCta.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 text-[13.5px] font-medium hover:bg-zinc-200 transition-colors active:scale-95"
          >
            <span>{primaryCta.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
        {secondaryCta.href.startsWith("/api/") ? (
          <a
            href={secondaryCta.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-700 text-zinc-200 text-[13.5px] font-medium hover:border-zinc-500 hover:text-white transition-colors"
          >
            <span>{secondaryCta.label}</span>
          </a>
        ) : (
          <Link
            href={secondaryCta.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-700 text-zinc-200 text-[13.5px] font-medium hover:border-zinc-500 hover:text-white transition-colors"
          >
            <span>{secondaryCta.label}</span>
          </Link>
        )}
      </div>
    </section>
  );
}
