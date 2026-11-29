import Link from "next/link";
import { siteConfig } from "@/config/site";
import { CodiwiMark } from "@/components/CodiwiMark";

interface BrandLogoProps {
  showVersion?: boolean;
}

export function BrandLogo({ showVersion = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 text-slate-100 focus:outline-none"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-zinc-950 text-white transition-colors group-hover:border-slate-500">
        <CodiwiMark className="w-4 h-2.5" />
      </span>
      <span className="text-base font-bold tracking-tight text-slate-50">
        {siteConfig.brand.name}
      </span>
      {showVersion && (
        <span className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-400">
          v{siteConfig.brand.version}
        </span>
      )}
    </Link>
  );
}
