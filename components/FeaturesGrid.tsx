import { Cpu, GitBranch, Radio, ShieldCheck, Zap } from "lucide-react";
import { FeatureIconKey, siteConfig } from "@/config/site";
import { GitHubIcon } from "@/components/Icons";

const ICON_MAP: Record<FeatureIconKey, React.ComponentType<{ className?: string }>> = {
  zap: Zap,
  shield: ShieldCheck,
  "git-branch": GitBranch,
  github: GitHubIcon,
  cpu: Cpu,
  radio: Radio,
};

export function FeaturesGrid() {
  const { eyebrow, title, subtitle, items } = siteConfig.features;

  return (
    <section
      id="features"
      className="border-t border-slate-800/70 bg-bg-secondary/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <article
                key={feature.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-bg-secondary p-6 transition-colors hover:border-accent/40 hover:bg-bg-elevated/80"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    {feature.badge && (
                      <span className="rounded-full border border-slate-700/80 bg-bg-primary px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300">
                        {feature.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-slate-100">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
