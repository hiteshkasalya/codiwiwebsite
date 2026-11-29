import { Terminal } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HowItWorks() {
  const { eyebrow, title, subtitle, steps } = siteConfig.howItWorks;

  return (
    <section
      id="how-it-works"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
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

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-bg-secondary p-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent">
                  <span className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              {item.codeSnippet && (
                <div className="mt-6 flex items-center gap-2 rounded-lg border border-slate-800 bg-bg-primary px-3 py-2.5 font-mono text-xs text-slate-300">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-status-online" />
                  <span className="truncate">{item.codeSnippet}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
