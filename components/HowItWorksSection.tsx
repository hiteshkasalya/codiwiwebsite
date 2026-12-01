"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface SyncSample {
  tool: string;
  logo: string;
  file: string;
  baseLine: string;
  addedLine: string;
  person: string;
}

const SYNC_SAMPLES: SyncSample[] = [
  {
    tool: "Cursor",
    logo: "/logos/cursor.svg",
    file: "CheckoutModal.tsx",
    baseLine: "const res = await fetch('/api/v1/sessions');",
    addedLine: "+ setSessionId(res.session_id);",
    person: "Alex",
  },
  {
    tool: "Antigravity",
    logo: "/logos/antigravity.svg",
    file: "pricing.ts",
    baseLine: "export const pricingAgent = new Agent({",
    addedLine: "+   quote: (id) => ({ rate: 0.15, id }),",
    person: "Marcus",
  },
  {
    tool: "OpenAI Codex",
    logo: "/logos/codex.svg",
    file: "sessions.py",
    baseLine: "async def create_session(cart_id: str):",
    addedLine: "+     return await pricing_agent.quote(cart_id)",
    person: "Sarah",
  },
];

const INVITED_PEERS = [
  { name: "Alex", tool: "Cursor", logo: "/logos/cursor.svg" },
  { name: "Sarah", tool: "OpenAI Codex", logo: "/logos/codex.svg" },
  { name: "Priya", tool: "VS Code", logo: "/logos/vscode.svg" },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [subTick, setSubTick] = useState(0);
  const [copiedInvite, setCopiedInvite] = useState(false);

  // Cycle active step gently when not hovered
  useEffect(() => {
    if (isPaused) return;
    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3400);
    return () => clearInterval(stepTimer);
  }, [isPaused]);

  // Smooth sub-tick for live micro-animations inside all 3 cards
  useEffect(() => {
    const tickTimer = setInterval(() => {
      setSubTick((prev) => (prev + 1) % 120);
    }, 80);
    return () => clearInterval(tickTimer);
  }, []);

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText("codiwi://join/acme-checkout-9x4k");
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 2000);
  };

  // Step 1 animated CLI command typing
  const cmdFull = "codiwi link ./acme-checkout";
  const cmdPhase = subTick % 45;
  const cmdChars = Math.min(cmdFull.length, Math.max(11, cmdPhase * 2));
  const cmdText = cmdFull.slice(0, cmdChars);
  const isLinkedDone = cmdChars >= cmdFull.length && cmdPhase >= 14;

  // Step 3 cycling editor sync sample
  const sampleIdx = Math.floor(subTick / 32) % SYNC_SAMPLES.length;
  const sample = SYNC_SAMPLES[sampleIdx];
  const diffPhase = subTick % 32;
  const diffChars = Math.min(sample.addedLine.length, diffPhase * 3);
  const typedDiff = sample.addedLine.slice(0, diffChars);

  return (
    <section
      className="w-full py-20 md:py-28 bg-white border-b border-border-hairline scroll-mt-16"
      id="how-it-works"
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em] mb-2">
            How it works
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
            From separate editors to{" "}
            <span className="text-zinc-400 font-normal">
              one connected team.
            </span>
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
            Link a project folder, invite teammates, and keep building in the AI
            tools you already use.
          </p>
        </div>

        {/* Desktop Subtle Progress Rail */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-4 px-1">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveStep(idx)}
              className="h-[2px] w-full rounded-full bg-zinc-100 overflow-hidden cursor-pointer text-left"
              aria-label={`Highlight step ${idx + 1}`}
            >
              <div
                className={`h-full bg-zinc-950 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  activeStep === idx
                    ? "w-full opacity-100"
                    : activeStep > idx
                    ? "w-full opacity-25"
                    : "w-0 opacity-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* 3 Connected Step Cards */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* STEP 01: Connect your project */}
          <div
            onMouseEnter={() => {
              setIsPaused(true);
              setActiveStep(0);
            }}
            onClick={() => setActiveStep(0)}
            className={`group rounded-xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              activeStep === 0
                ? "bg-white border-zinc-900/30 shadow-[0_14px_36px_-16px_rgba(9,9,11,0.12)] -translate-y-0.5"
                : "bg-[#FBFBFA] border-zinc-200/85 hover:bg-white hover:border-zinc-300"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span
                  className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-md text-[11.5px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                    activeStep === 0
                      ? "bg-zinc-950 text-white"
                      : "bg-zinc-200/70 text-zinc-600"
                  }`}
                >
                  01
                </span>
                <span
                  className={`material-symbols-outlined text-[19px] transition-colors duration-300 ${
                    activeStep === 0 ? "text-zinc-950" : "text-zinc-400"
                  }`}
                >
                  folder_open
                </span>
              </div>

              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Connect your project
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed mb-6">
                Point Codiwi at any local folder or GitHub repo — zero config or
                changes to your git workflow.
              </p>
            </div>

            {/* Step 1 Animated Light Widget */}
            <div className="rounded-lg bg-zinc-50/70 border border-zinc-200/80 p-3.5 min-h-[152px] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-[11.5px] pb-2 border-b border-zinc-200/70">
                <span className="font-medium text-zinc-900 truncate">
                  acme / checkout-app
                </span>
                <span className="text-zinc-400 text-[11px] shrink-0">main</span>
              </div>

              {/* Simulated animated CLI / folder link */}
              <div className="relative rounded-md bg-white border border-zinc-200/80 px-3 py-2.5 font-mono text-[11px] text-zinc-800 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <span className="text-zinc-400 mr-1.5">$</span>
                <span>{cmdText}</span>
                {cmdChars < cmdFull.length && (
                  <span className="inline-block w-[2px] h-3 bg-zinc-950 align-middle ml-0.5 animate-pulse" />
                )}
                {/* Subtle sweep beam while linking */}
                {activeStep === 0 && (
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-zinc-900/[0.05] to-transparent animate-scan-sweep" />
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] pt-0.5">
                <span className="text-zinc-400">Local folder ready</span>
                <span
                  className={`inline-flex items-center gap-1 font-medium transition-all duration-300 ${
                    isLinkedDone ? "text-zinc-950 opacity-100" : "text-zinc-400 opacity-70"
                  }`}
                >
                  {isLinkedDone && (
                    <svg
                      className="w-3 h-3 text-zinc-950"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  <span>{isLinkedDone ? "Linked" : "Linking..."}</span>
                </span>
              </div>
            </div>
          </div>

          {/* STEP 02: Bring your team */}
          <div
            onMouseEnter={() => {
              setIsPaused(true);
              setActiveStep(1);
            }}
            onClick={() => setActiveStep(1)}
            className={`group rounded-xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              activeStep === 1
                ? "bg-white border-zinc-900/30 shadow-[0_14px_36px_-16px_rgba(9,9,11,0.12)] -translate-y-0.5"
                : "bg-[#FBFBFA] border-zinc-200/85 hover:bg-white hover:border-zinc-300"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span
                  className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-md text-[11.5px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                    activeStep === 1
                      ? "bg-zinc-950 text-white"
                      : "bg-zinc-200/70 text-zinc-600"
                  }`}
                >
                  02
                </span>
                <span
                  className={`material-symbols-outlined text-[19px] transition-colors duration-300 ${
                    activeStep === 1 ? "text-zinc-950" : "text-zinc-400"
                  }`}
                >
                  group_add
                </span>
              </div>

              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Bring your team
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed mb-6">
                Share one encrypted invite link so as many developers as you
                need join the exact same workspace.
              </p>
            </div>

            {/* Step 2 Animated Light Widget */}
            <div className="rounded-lg bg-zinc-50/70 border border-zinc-200/80 p-3.5 min-h-[152px] flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-200/70 gap-2">
                <span className="font-mono text-[10.5px] text-zinc-500 truncate">
                  codiwi.com/join/acme
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyInvite();
                  }}
                  className="shrink-0 px-2.5 py-1 rounded-md bg-zinc-950 hover:bg-zinc-800 text-white text-[10.5px] font-medium transition-all active:scale-95 cursor-pointer"
                >
                  {copiedInvite ? "Copied ✓" : "Copy invite"}
                </button>
              </div>

              <div className="space-y-1.5">
                {INVITED_PEERS.map((peer, i) => {
                  const isJoined =
                    activeStep !== 1 || subTick % 45 >= i * 6 + 3;
                  return (
                    <div
                      key={peer.name}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-md border transition-all duration-500 ${
                        isJoined
                          ? "bg-white border-zinc-200/80 opacity-100 translate-y-0"
                          : "bg-zinc-50 border-dashed border-zinc-200 opacity-45 translate-y-1"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Image
                          src={peer.logo}
                          alt={peer.tool}
                          width={14}
                          height={14}
                          unoptimized
                          loading="eager"
                          className="w-3.5 h-3.5 object-contain shrink-0"
                        />
                        <span className="text-[12px] font-medium text-zinc-900">
                          {peer.name}
                        </span>
                        <span className="text-[11px] text-zinc-400 truncate">
                          · {peer.tool}
                        </span>
                      </div>
                      <span
                        className={`text-[10.5px] font-medium shrink-0 transition-opacity duration-300 ${
                          isJoined ? "text-zinc-900" : "text-zinc-400"
                        }`}
                      >
                        {isJoined ? "✓ Joined" : "Joining..."}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STEP 03: Build together in real time */}
          <div
            onMouseEnter={() => {
              setIsPaused(true);
              setActiveStep(2);
            }}
            onClick={() => setActiveStep(2)}
            className={`group rounded-xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              activeStep === 2
                ? "bg-white border-zinc-900/30 shadow-[0_14px_36px_-16px_rgba(9,9,11,0.12)] -translate-y-0.5"
                : "bg-[#FBFBFA] border-zinc-200/85 hover:bg-white hover:border-zinc-300"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span
                  className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-md text-[11.5px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                    activeStep === 2
                      ? "bg-zinc-950 text-white"
                      : "bg-zinc-200/70 text-zinc-600"
                  }`}
                >
                  03
                </span>
                <span
                  className={`material-symbols-outlined text-[19px] transition-colors duration-300 ${
                    activeStep === 2 ? "text-zinc-950" : "text-zinc-400"
                  }`}
                >
                  sync
                </span>
              </div>

              <h3 className="text-[16px] font-semibold text-zinc-950 tracking-[-0.015em] mb-1.5">
                Choose your tools &amp; build
              </h3>
              <p className="text-[13.5px] text-zinc-500 leading-relaxed mb-6">
                Keep using Cursor, Codex, Antigravity, or VS Code. Compatible
                saved edits sync across everyone&apos;s folders.
              </p>
            </div>

            {/* Step 3 Animated White Code Widget (Cohesive Light Theme) */}
            <div className="rounded-lg bg-zinc-50/70 border border-zinc-200/80 p-3.5 min-h-[152px] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-200/70 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Image
                    src={sample.logo}
                    alt={sample.tool}
                    width={14}
                    height={14}
                    unoptimized
                    loading="eager"
                    className="w-3.5 h-3.5 object-contain shrink-0"
                  />
                  <span className="text-[11.5px] font-medium text-zinc-900 truncate">
                    {sample.file}
                  </span>
                </div>
                <span className="text-[11px] text-zinc-400 shrink-0 max-w-[140px] sm:max-w-none truncate">
                  {sample.person} · {sample.tool}
                </span>
              </div>

              <div className="rounded-md bg-white border border-zinc-200/80 px-3 py-2.5 font-mono text-[10.5px] leading-[18px] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <div className="text-zinc-400 whitespace-pre truncate">
                  {sample.baseLine}
                </div>
                <div className="text-zinc-950 font-medium whitespace-pre truncate flex items-center">
                  <span className="truncate">{typedDiff}</span>
                  <span className="inline-block w-[2px] h-3 bg-zinc-950 ml-0.5 shrink-0 animate-pulse" />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] pt-0.5">
                <span className="inline-flex items-center gap-1.5 text-zinc-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-950 animate-pulse" />
                  <span>Synced to local folders</span>
                </span>
                <span className="text-zinc-900 font-medium">Real-time</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
