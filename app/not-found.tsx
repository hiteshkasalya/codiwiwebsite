import Link from "next/link";
import { CodiwiMark } from "@/components/CodiwiMark";
import { SubpageHeaderClient } from "@/components/SubpageHeaderClient";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-text-primary">
      <SubpageHeaderClient />

      <main className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="max-w-lg w-full rounded-2xl border border-zinc-200 bg-white p-8 sm:p-10 text-center shadow-[0_14px_40px_-20px_rgba(9,9,11,0.12)]">
          <div className="w-11 h-11 rounded-xl bg-zinc-950 text-white flex items-center justify-center mx-auto mb-5">
            <CodiwiMark className="w-5 h-3" />
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
            404 · Page Not Found
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-950">
            This page does not exist.
          </h1>
          <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
            Explore Codiwi&apos;s collaboration guides, comparison pages, or
            technical documentation below.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-zinc-950 text-white text-[13.5px] font-medium hover:bg-black transition-colors"
            >
              Back to Homepage
            </Link>
            <Link
              href="/docs"
              className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-zinc-200 bg-white text-zinc-900 text-[13.5px] font-medium hover:bg-zinc-50 transition-colors"
            >
              Read Documentation
            </Link>
          </div>

          <div className="mt-7 pt-5 border-t border-zinc-100 flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-500">
            <Link href="/team-vibe-coding" className="hover:text-zinc-950">
              Team Vibe Coding
            </Link>
            <Link href="/codiwi-vs-github" className="hover:text-zinc-950">
              Codiwi vs GitHub
            </Link>
            <Link href="/security" className="hover:text-zinc-950">
              Security &amp; Safety
            </Link>
            <Link href="/blog" className="hover:text-zinc-950">
              Engineering Blog
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
