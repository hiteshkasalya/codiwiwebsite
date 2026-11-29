import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/BrandLogo";
import { GitHubIcon } from "@/components/Icons";

export function Footer() {
  const { brand, footer } = siteConfig;

  return (
    <footer className="border-t border-slate-800/80 bg-bg-primary py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <BrandLogo />
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {footer.blurb}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            {footer.legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-slate-400 transition-colors hover:text-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={brand.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-slate-100"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/70 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">{footer.copyright}</p>

          <div className="inline-flex items-center gap-2 rounded-full border border-status-online/25 bg-status-online/10 px-3 py-1 font-mono text-xs text-status-online">
            <span className="h-2 w-2 rounded-full bg-status-online" />
            {brand.status.label}
          </div>
        </div>
      </div>
    </footer>
  );
}
