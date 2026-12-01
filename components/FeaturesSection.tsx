"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SYNC_FILES = [
  { name: "CheckoutModal.tsx", latency: "3ms" },
  { name: "api/sessions.py", latency: "5ms" },
  { name: "agents/pricing.ts", latency: "4ms" },
];

const APP_STACK = [
  { name: "Cursor", logo: "/logos/cursor.svg" },
  { name: "OpenAI Codex", logo: "/logos/codex.svg" },
  { name: "Antigravity", logo: "/logos/antigravity.svg" },
  { name: "Claude Code", logo: "/logos/claude.svg" },
  { name: "Windsurf", logo: "/logos/windsurf.svg" },
  { name: "VS Code", logo: "/logos/vscode.svg" },
];

export function FeaturesSection() {
  const [pulseIdx, setPulseIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPulseIdx((prev) => (prev + 1) % SYNC_FILES.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="w-full py-20 md:py-28 bg-surface-subtle border-b border-border-hairline scroll-mt-16"
      id="features"
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em] mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
            Everything your team needs{" "}
            <span className="text-zinc-400 font-normal">to stay in sync.</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
            Built for fast-moving engineering teams — local isolation, conflict
            safety, and real-time delivery across every editor.
          </p>
        </div>

        {/* Clean Architectural 3x2 Hairline Grid */}
        <div className="rounded-xl border border-zinc-200/90 bg-zinc-200/75 gap-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-hidden">
          {/* 1. Real-Time Code Sync */}
          <div className="bg-white hover:bg-[#FBFBFA] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 group">
            <div>
              <span className="text-[12px] font-medium text-zinc-400 block mb-3">
                01 · Instant delivery
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Real-time file sync
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                Saved edits dispatch directly to authorized teammates&apos; local
                folders in milliseconds.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50/80 border border-zinc-200/75 p-2.5 space-y-1 font-mono text-[11px]">
              {SYNC_FILES.map((file, i) => {
                const isActive = i === pulseIdx;
                return (
                  <div
                    key={file.name}
                    className={`flex items-center justify-between px-2 py-1 rounded transition-colors duration-300 ${
                      isActive ? "bg-white text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.03)]" : "text-zinc-400"
                    }`}
                  >
                    <span className="truncate">{file.name}</span>
                    <span className="shrink-0 ml-2 text-[10px]">
                      {isActive ? `✓ ${file.latency}` : file.latency}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Every Vibe Coding App */}
          <div className="bg-white hover:bg-[#FBFBFA] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 group">
            <div>
              <span className="text-[12px] font-medium text-zinc-400 block mb-3">
                02 · Tool agnostic
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Works with every AI tool
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                Use Cursor, Codex, Antigravity, Claude Code, Windsurf, VS Code,
                or any editor on disk.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {APP_STACK.map((app) => (
                  <div
                    key={app.name}
                    title={app.name}
                    className="w-8 h-8 rounded-lg bg-zinc-50 border border-zinc-200/80 flex items-center justify-center p-1.5 group-hover:border-zinc-300 group-hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Image
                      src={app.logo}
                      alt={app.name}
                      width={16}
                      height={16}
                      unoptimized
                      loading="eager"
                      className="w-4 h-4 object-contain"
                    />
                  </div>
                ))}
              </div>
              <span className="text-[11px] font-medium text-zinc-500 shrink-0">
                + every IDE
              </span>
            </div>
          </div>

          {/* 3. Conflict Protection */}
          <div className="bg-white hover:bg-[#FBFBFA] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 group">
            <div>
              <span className="text-[12px] font-medium text-zinc-400 block mb-3">
                03 · Zero overwrites
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Conflict detection &amp; safety
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                Overlapping edits are held in a shadow buffer and surfaced
                safely instead of silently overwriting local code.
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50/80 border border-zinc-200/75 px-3 py-2.5 flex items-center justify-between text-[11.5px]">
              <span className="text-zinc-600">Shadow stash active</span>
              <span className="font-medium text-zinc-950 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-950 group-hover:scale-125 transition-transform" />
                Protected
              </span>
            </div>
          </div>

          {/* 4. Parallel Development */}
          <div className="bg-white hover:bg-[#FBFBFA] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 group">
            <div>
              <span className="text-[12px] font-medium text-zinc-400 block mb-3">
                04 · Full-stack velocity
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Parallel development
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                Frontend, backend, AI agent, and schema changes stream together
                across the same live codebase.
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-zinc-500">
              {["UI", "API", "Agents", "Schema"].map((layer) => (
                <span
                  key={layer}
                  className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 font-medium"
                >
                  {layer}
                </span>
              ))}
            </div>
          </div>

          {/* 5. GitHub Integration */}
          <div className="bg-white hover:bg-[#FBFBFA] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 group">
            <div>
              <span className="text-[12px] font-medium text-zinc-400 block mb-3">
                05 · Clean git workflow
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Seamless GitHub sync
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                Connect existing repositories without altering commit history,
                remotes, or pull request approvals.
              </p>
            </div>
            <div className="flex items-center justify-between text-[11.5px] text-zinc-500 border-t border-zinc-100 pt-3">
              <span className="font-mono text-zinc-700">main · feat/*</span>
              <span className="text-zinc-900 font-medium">Auto-reconcile</span>
            </div>
          </div>

          {/* 6. Scale to Any Team */}
          <div className="bg-white hover:bg-[#FBFBFA] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 group">
            <div>
              <span className="text-[12px] font-medium text-zinc-400 block mb-3">
                06 · Multi-user scale
              </span>
              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Built for entire teams
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                Pair with one teammate or connect dozens of contributors across
                branches in real time.
              </p>
            </div>
            <div className="flex items-center justify-between text-[11.5px] text-zinc-500 border-t border-zinc-100 pt-3">
              <span>Concurrent peers</span>
              <span className="font-medium text-zinc-950">Unlimited</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
