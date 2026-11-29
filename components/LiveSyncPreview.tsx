"use client";

import { useEffect, useState } from "react";
import { ArrowLeftRight, CheckCircle2, FileCode2, Lock } from "lucide-react";
import { siteConfig } from "@/config/site";

export function LiveSyncPreview() {
  const { preview } = siteConfig.hero;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % preview.files.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [preview.files.length]);

  return (
    <div className="relative mx-auto mt-14 max-w-4xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-b from-accent/20 via-accent/5 to-transparent blur-xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-bg-secondary/95 shadow-2xl shadow-black/60">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-bg-primary/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="ml-2 font-mono text-xs text-slate-400">
              {preview.channel}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              <Lock className="h-3 w-3 text-accent" />
              {preview.cipher}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-status-online/30 bg-status-online/10 px-2.5 py-0.5 font-mono text-[11px] text-status-online">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-status-online" />
              {preview.latency}
            </span>
          </div>
        </div>

        {/* Peer Nodes */}
        <div className="grid grid-cols-1 gap-3 border-b border-slate-800/80 bg-bg-primary/40 p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="rounded-xl border border-slate-800 bg-bg-elevated/80 px-4 py-3 text-left">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-slate-100">
                {preview.leftNode.hostname}
              </span>
              <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent">
                PRIMARY
              </span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              {preview.leftNode.os} • {preview.leftNode.branch}
            </p>
          </div>

          <div className="flex items-center justify-center py-1 text-accent">
            <div className="flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px]">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span>QUIC P2P</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-bg-elevated/80 px-4 py-3 text-left">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-slate-100">
                {preview.rightNode.hostname}
              </span>
              <span className="rounded bg-status-online/15 px-1.5 py-0.5 font-mono text-[10px] text-status-online">
                MIRRORED
              </span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              {preview.rightNode.os} • {preview.rightNode.branch}
            </p>
          </div>
        </div>

        {/* Live File Stream */}
        <div className="divide-y divide-slate-800/60 p-2 sm:p-3">
          {preview.files.map((file, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={file.path}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? "bg-accent/10 ring-1 ring-accent/30"
                    : "hover:bg-slate-800/40"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <FileCode2
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-accent" : "text-slate-500"
                    }`}
                  />
                  <span className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                    {file.path}
                  </span>
                  <span className="hidden rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-400 sm:inline">
                    {file.delta}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-status-online">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {file.status}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
