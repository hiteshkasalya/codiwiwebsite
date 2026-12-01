"use client";

import Image from "next/image";
import { Folder } from "lucide-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { CodiwiMark } from "@/components/CodiwiMark";

type ToolId = "cursor" | "antigravity" | "codex" | "vscode";

interface WorkspacePeer {
  id: ToolId;
  side: "left" | "right";
  slot: "top" | "bottom";
  person: string;
  initials: string;
  role: string;
  toolName: string;
  logoSrc: string;
  fileName: string;
  promptHint: string;
  lines: string[];
  unifiedLine: string;
  syncDelayMs: number;
  appearTick: number;
}

const PEERS: WorkspacePeer[] = [
  {
    id: "cursor",
    side: "left",
    slot: "top",
    person: "Alex",
    initials: "A",
    role: "Frontend",
    toolName: "Cursor",
    logoSrc: "/logos/cursor.svg",
    fileName: "CheckoutModal.tsx",
    promptHint: "Wire pay button to sessions API",
    lines: [
      "const pay = async (cartId: string) => {",
      "  return fetch('/api/v1/sessions', {",
      "    method: 'POST', body: cartId });",
    ],
    unifiedLine: "fetch('/api/v1/sessions', { method: 'POST' })",
    syncDelayMs: 0,
    appearTick: 148,
  },
  {
    id: "antigravity",
    side: "left",
    slot: "bottom",
    person: "Marcus",
    initials: "M",
    role: "AI Agents",
    toolName: "Antigravity",
    logoSrc: "/logos/antigravity.svg",
    fileName: "pricing.ts",
    promptHint: "Generate tiered checkout discount rule",
    lines: [
      "export const pricingAgent = new Agent({",
      "  quote: (id) => ({ rate: 0.15, id }),",
      "});",
    ],
    unifiedLine: "quote: (id) => ({ rate: 0.15, id })",
    syncDelayMs: 80,
    appearTick: 128,
  },
  {
    id: "codex",
    side: "right",
    slot: "top",
    person: "Sarah",
    initials: "S",
    role: "Backend",
    toolName: "OpenAI Codex",
    logoSrc: "/logos/codex.svg",
    fileName: "sessions.py",
    promptHint: "Create checkout session endpoint",
    lines: [
      '@router.post("/api/v1/sessions")',
      "async def create_session(cart_id: str):",
      "  return pricing_agent.quote(cart_id)",
    ],
    unifiedLine: "discount = await pricing_agent.quote(cart_id)",
    syncDelayMs: 120,
    appearTick: 138,
  },
  {
    id: "vscode",
    side: "right",
    slot: "bottom",
    person: "Priya",
    initials: "P",
    role: "Database",
    toolName: "VS Code",
    logoSrc: "/logos/vscode.svg",
    fileName: "schema.prisma",
    promptHint: "Add discount column to CheckoutSession",
    lines: [
      "model CheckoutSession {",
      "  id       String @id @default(cuid())",
      "  discount Float  @default(0)",
    ],
    unifiedLine: "discount Float @default(0)",
    syncDelayMs: 180,
    appearTick: 118,
  },
];

interface WirePath {
  id: ToolId;
  d: string;
  delayMs: number;
}

const TOTAL_TICKS = 256; // ~10.7s seamless loop
const PHASE_1_END = 60;  // Separate workspaces
const PHASE_2_END = 110; // Codiwi appears & connects all 4
const FADE_OUT_START = 238; // Cleanly dissolve before loop restart

export function HeroWorkspaceDemo() {
  const [tick, setTick] = useState(0);
  const [hoveredId, setHoveredId] = useState<ToolId | null>(null);
  const [wires, setWires] = useState<WirePath[]>([]);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<ToolId, HTMLDivElement | null>>({
    cursor: null,
    antigravity: null,
    codex: null,
    vscode: null,
  });

  useEffect(() => {
    const id = setInterval(() => {
      setTick((prev) => (prev + 1) % TOTAL_TICKS);
    }, 42);
    return () => clearInterval(id);
  }, []);

  const isDisengaging = tick >= FADE_OUT_START;
  const isAct1NoticeVisible = tick < PHASE_1_END - 4;
  const isCodiwiVisible = tick >= PHASE_1_END && !isDisengaging;
  const isUnifiedVisible = tick >= PHASE_2_END && !isDisengaging;

  const measureWires = useCallback(() => {
    const stage = stageRef.current;
    const hub = hubRef.current;
    if (!stage || !hub) return;

    const stageRect = stage.getBoundingClientRect();
    const hubRect = hub.getBoundingClientRect();

    if (stageRect.width < 880) {
      setWires([]);
      return;
    }

    const nextWires: WirePath[] = [];
    for (const peer of PEERS) {
      const card = cardRefs.current[peer.id];
      if (!card) continue;
      const cardRect = card.getBoundingClientRect();

      const sx =
        peer.side === "left"
          ? cardRect.right - stageRect.left
          : cardRect.left - stageRect.left;
      const sy = cardRect.top + cardRect.height * 0.5 - stageRect.top;

      const ex =
        peer.side === "left"
          ? hubRect.left - stageRect.left
          : hubRect.right - stageRect.left;
      const ey =
        hubRect.top +
        hubRect.height * (peer.slot === "top" ? 0.36 : 0.64) -
        stageRect.top;

      const ctrl = Math.max(48, Math.abs(ex - sx) * 0.54);
      const cx1 = peer.side === "left" ? sx + ctrl : sx - ctrl;
      const cx2 = peer.side === "left" ? ex - ctrl : ex + ctrl;

      nextWires.push({
        id: peer.id,
        d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${cx1.toFixed(1)} ${sy.toFixed(1)}, ${cx2.toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        delayMs: peer.syncDelayMs,
      });
    }

    setStageSize({ width: stageRect.width, height: stageRect.height });
    setWires(nextWires);
  }, []);

  useLayoutEffect(() => {
    measureWires();
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measureWires());
    ro.observe(stage);
    window.addEventListener("resize", measureWires);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureWires);
    };
  }, [measureWires]);

  const getTypedLines = (peer: WorkspacePeer, peerIdx: number) => {
    const fullText = peer.lines.join("\n");
    const minShown = peer.lines[0].length + 6;
    const phaseTick = (tick + peerIdx * 10) % TOTAL_TICKS;
    const extraChars = Math.min(
      fullText.length - minShown,
      Math.floor(phaseTick * 1.1)
    );
    const visible = fullText.slice(0, minShown + extraChars);
    return {
      lines: visible.split("\n"),
      isTyping: extraChars < fullText.length - minShown,
    };
  };

  const livePulseId: ToolId | null =
    isUnifiedVisible && tick >= 160
      ? PEERS[Math.floor((tick - 160) / 18) % PEERS.length].id
      : null;

  const renderPeerCard = (peer: WorkspacePeer, idx: number) => {
    const typed = getTypedLines(peer, idx);
    const connectedAtTick = PHASE_1_END + Math.round(peer.syncDelayMs / 25);
    const isPeerConnected =
      tick >= connectedAtTick && !isDisengaging;
    const isHovered = hoveredId === peer.id;
    const isDimmed = hoveredId !== null && !isHovered;

    return (
      <div
        key={peer.id}
        ref={(el) => {
          cardRefs.current[peer.id] = el;
        }}
        onMouseEnter={() => setHoveredId(peer.id)}
        onMouseLeave={() => setHoveredId(null)}
        className={`relative rounded-2xl bg-white border transition-all duration-300 ${
          isHovered || isPeerConnected
            ? "border-zinc-900/25 shadow-[0_6px_24px_-8px_rgba(9,9,11,0.08)]"
            : "border-zinc-200/90 shadow-[0_2px_10px_-4px_rgba(9,9,11,0.04)]"
        } ${isDimmed ? "opacity-45" : "opacity-100"}`}
      >
        {/* Minimal wire socket anchor dot */}
        <span
          className={`hidden lg:block absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border-[1.5px] bg-white transition-all duration-300 z-20 ${
            peer.side === "left" ? "-right-[4px]" : "-left-[4px]"
          } ${
            isPeerConnected
              ? "border-zinc-950 scale-100"
              : "border-zinc-300 scale-90"
          }`}
        />

        {/* Card Header: Developer + Real AI App Logo + Clean Typographic Status */}
        <div className="px-4 pt-3.5 pb-2.5 border-b border-zinc-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-zinc-50 border border-zinc-200/70 flex items-center justify-center p-1.5 shrink-0">
              <Image
                src={peer.logoSrc}
                alt={peer.toolName}
                width={20}
                height={20}
                unoptimized
                className="w-5 h-5 object-contain"
              />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[13px] font-semibold tracking-[-0.01em] text-zinc-950 truncate">
                  {peer.person}
                </span>
                <span className="text-[11.5px] text-zinc-400 font-normal truncate">
                  · {peer.role}
                </span>
              </div>
              <div className="text-[11.5px] font-medium text-zinc-600 truncate">
                {peer.toolName}
              </div>
            </div>
          </div>

          <span
            className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
              isPeerConnected ? "text-zinc-950" : "text-zinc-400"
            }`}
          >
            {isPeerConnected ? (
              <>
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
                <span>Connected</span>
              </>
            ) : (
              <span>Local</span>
            )}
          </span>
        </div>

        {/* Clean Sans Prompt Context + File */}
        <div className="px-4 py-1.5 bg-zinc-50/70 border-b border-zinc-100 flex items-center justify-between gap-2 text-[11px]">
          <span className="text-zinc-500 truncate">{peer.promptHint}</span>
          <span className="text-zinc-700 font-medium shrink-0">
            {peer.fileName}
          </span>
        </div>

        {/* Code Body */}
        <div className="px-4 py-3 font-mono text-[10.5px] leading-[18px] text-zinc-700 h-[82px] bg-white rounded-b-2xl overflow-hidden">
          {typed.lines.map((lineText, lineIdx) => {
            const isLast = lineIdx === typed.lines.length - 1;
            return (
              <div key={lineIdx} className="whitespace-pre truncate">
                <span className="text-zinc-300 select-none mr-2.5">
                  {lineIdx + 1}
                </span>
                <span className={lineIdx > 0 ? "text-zinc-950" : "text-zinc-500"}>
                  {lineText}
                </span>
                {isLast && (
                  <span
                    className={`inline-block w-[2px] h-[11px] bg-zinc-950 align-middle ml-0.5 transition-opacity ${
                      tick % 14 < 8 || typed.isTyping
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const leftPeers = PEERS.filter((p) => p.side === "left");
  const rightPeers = PEERS.filter((p) => p.side === "right");

  const renderUnifiedProjectCard = () => (
    <div className="w-full rounded-2xl bg-white border border-zinc-200/90 shadow-[0_16px_44px_-16px_rgba(9,9,11,0.1)] overflow-hidden">
      <div className="px-4 py-2.5 bg-zinc-50/80 border-b border-zinc-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Folder className="w-4 h-4 text-zinc-700 shrink-0" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold tracking-[-0.015em] text-zinc-950 truncate">
            acme / checkout-app
          </span>
        </div>
        <span className="text-[11px] font-medium text-zinc-500 shrink-0">
          Real-time project
        </span>
      </div>

      <div className="p-2.5 space-y-1.5 bg-white">
        {PEERS.map((peer) => {
          const hasMerged = isUnifiedVisible && tick >= peer.appearTick;
          const isActiveRow =
            hasMerged &&
            (tick < peer.appearTick + 14 || livePulseId === peer.id);

          return (
            <div
              key={peer.id}
              className={`rounded-xl px-3 py-2 border transition-all duration-300 ${
                !hasMerged
                  ? "opacity-45 border-dashed border-zinc-200 bg-zinc-50/40"
                  : isActiveRow
                  ? "opacity-100 border-zinc-900/35 bg-zinc-50"
                  : "opacity-100 border-zinc-200/70 bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Image
                    src={peer.logoSrc}
                    alt={peer.toolName}
                    width={13}
                    height={13}
                    unoptimized
                    className="w-3.5 h-3.5 object-contain shrink-0"
                  />
                  <span className="text-[11.5px] font-semibold text-zinc-900 tracking-[-0.01em] truncate">
                    {peer.fileName}
                  </span>
                </div>
                <span className="text-[10.5px] text-zinc-500 shrink-0">
                  {peer.person} · {peer.toolName}
                </span>
              </div>
              <div className="font-mono text-[10px] text-zinc-600 truncate pl-5 flex items-center gap-1">
                {hasMerged ? (
                  <>
                    <span className="text-zinc-900 truncate">
                      + {peer.unifiedLine}
                    </span>
                    {isActiveRow && (
                      <span className="inline-block w-[2px] h-3 bg-zinc-950 shrink-0 animate-pulse" />
                    )}
                  </>
                ) : (
                  <span className="font-sans text-zinc-400">
                    Waiting for sync...
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-[1140px] mx-auto pt-2 sm:pt-4">
      {/* MOBILE-DEDICATED COMPACT WORKSPACE DIAGRAM (< lg) */}
      <div className="lg:hidden space-y-2.5">
        {/* 2x2 Compact Peer Grid */}
        <div className="grid grid-cols-2 gap-2.5 text-left">
          {PEERS.map((peer, idx) => {
            const typed = getTypedLines(peer, idx);
            const connectedAtTick = PHASE_1_END + Math.round(peer.syncDelayMs / 25);
            const isPeerConnected = tick >= connectedAtTick && !isDisengaging;
            const previewLine = typed.lines[typed.lines.length - 1] || peer.lines[0];

            return (
              <div
                key={peer.id}
                className={`rounded-xl bg-white border p-3 transition-colors duration-300 ${
                  isPeerConnected
                    ? "border-zinc-900/25 shadow-[0_4px_16px_-8px_rgba(9,9,11,0.1)]"
                    : "border-zinc-200/90"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-zinc-50 border border-zinc-200/70 flex items-center justify-center p-1 shrink-0">
                      <Image
                        src={peer.logoSrc}
                        alt={peer.toolName}
                        width={16}
                        height={16}
                        unoptimized
                        className="w-4 h-4 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold text-zinc-950 truncate leading-tight">
                        {peer.person}
                      </div>
                      <div className="text-[10.5px] text-zinc-500 truncate leading-tight">
                        {peer.toolName}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                      isPeerConnected ? "bg-zinc-950" : "bg-zinc-300"
                    }`}
                    aria-label={isPeerConnected ? "Connected" : "Local"}
                  />
                </div>

                <div className="text-[10.5px] font-mono text-zinc-600 truncate mb-1.5">
                  {peer.fileName}
                </div>
                <div className="rounded-md bg-zinc-50 border border-zinc-200/70 px-2 py-1.5 font-mono text-[9.5px] text-zinc-800 truncate">
                  {previewLine.trim()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean 2-to-1 Connector SVG into Codiwi Hub */}
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 240 24"
            className="w-48 h-6 text-zinc-300"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 48 0 V 10 Q 48 14 52 14 H 116 Q 120 14 120 18 V 24"
              stroke={isCodiwiVisible ? "#09090B" : "#D4D4D8"}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
            <path
              d="M 192 0 V 10 Q 192 14 188 14 H 124 Q 120 14 120 18 V 24"
              stroke={isCodiwiVisible ? "#09090B" : "#D4D4D8"}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
          </svg>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white border border-zinc-200 shadow-[0_10px_28px_-10px_rgba(9,9,11,0.12)]">
            <div className="w-7 h-7 rounded-lg bg-zinc-950 text-white flex items-center justify-center shrink-0">
              <CodiwiMark className="w-4 h-2.5" />
            </div>
            <p className="text-[12px] font-semibold tracking-[-0.01em] text-zinc-950">
              {isCodiwiVisible
                ? "Codiwi connects everyone at one place"
                : "4 tools ready to connect locally"}
            </p>
          </div>

          <div className="w-px h-3 bg-zinc-950/75" />
        </div>

        {/* Always-visible Unified Project Card on Mobile */}
        {renderUnifiedProjectCard()}
      </div>

      {/* DESKTOP 3-COLUMN STAGE (lg+) — UNCHANGED */}
      <div ref={stageRef} className="hidden lg:block relative py-4">
        {/* Crisp Black Animated SVG Bézier Wires Overlay (Desktop) */}
        {wires.length === 4 && stageSize.width > 0 && (
          <svg
            width={stageSize.width}
            height={stageSize.height}
            viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
            fill="none"
            className="hidden lg:block absolute inset-0 pointer-events-none z-0"
            aria-hidden="true"
          >
            {wires.map((w) => {
              const isWireActive =
                hoveredId === null || hoveredId === w.id;
              const delay = `${w.delayMs}ms`;
              return (
                <g
                  key={w.id}
                  style={{
                    opacity: isWireActive ? 1 : 0.18,
                    transition: "opacity 250ms ease",
                  }}
                >
                  {/* Subtle guide line */}
                  <path
                    d={w.d}
                    pathLength={1}
                    stroke="#E4E4E7"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: isCodiwiVisible ? 0 : 1,
                      transition: `stroke-dashoffset 550ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}`,
                    }}
                  />

                  {/* Crisp ink-black primary connector */}
                  <path
                    id={`codiwi-black-wire-${w.id}`}
                    d={w.d}
                    pathLength={1}
                    stroke="#09090B"
                    strokeOpacity={isCodiwiVisible ? 0.9 : 0}
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: isCodiwiVisible ? 0 : 1,
                      transition: `stroke-dashoffset 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}, stroke-opacity 300ms ease`,
                    }}
                  />

                  {/* Flowing black data dot along the wire */}
                  {isCodiwiVisible && (
                    <circle r="2.8" fill="#09090B">
                      <animateMotion
                        dur="1.55s"
                        repeatCount="indefinite"
                        begin={`${(w.delayMs / 1000).toFixed(2)}s`}
                      >
                        <mpath href={`#codiwi-black-wire-${w.id}`} />
                      </animateMotion>
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>
        )}

        {/* 3-Column Open Canvas Layout (No Outer Box) */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* LEFT COLUMN: Cursor + Antigravity */}
          <div className="lg:col-span-4 space-y-4">
            {leftPeers.map((peer, i) => renderPeerCard(peer, i))}
          </div>

          {/* CENTER COLUMN: Editorial Empty State -> Codiwi Popup -> Unified Project */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center relative h-[388px] sm:h-[372px] lg:h-[360px] overflow-hidden">
            {/* Act 1 Clean Typography Directly On White Hero */}
            <div
              aria-hidden={!isAct1NoticeVisible}
              className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 transition-opacity duration-300 ${
                isAct1NoticeVisible
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="rounded-2xl border border-dashed border-zinc-200 bg-white/90 px-5 py-6 max-w-[260px] shadow-[0_6px_24px_-14px_rgba(9,9,11,0.08)]">
                <p className="text-[13px] font-medium text-zinc-900 tracking-[-0.015em]">
                  Different AI tools. Separate workspaces.
                </p>
                <p className="text-[12px] text-zinc-400 mt-1.5 leading-relaxed">
                  Changes stay isolated on each developer’s machine.
                </p>
              </div>
            </div>

            {/* Act 2 & Act 3: Codiwi Emerges & Connects All 4 At One Place */}
            <div
              aria-hidden={!isCodiwiVisible}
              className={`relative z-10 w-full flex flex-col items-center transition-opacity duration-300 ${
                isCodiwiVisible
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              {/* Unscaled socket anchor wrapper around Codiwi popup */}
              <div ref={hubRef} className="relative z-20 max-w-full">
                {isCodiwiVisible && (
                  <span className="absolute -inset-2 rounded-2xl border border-zinc-900/15 animate-codiwi-ripple pointer-events-none" />
                )}

                <div
                  className={`relative flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-white border border-zinc-200 shadow-[0_14px_40px_-10px_rgba(9,9,11,0.14)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    isCodiwiVisible
                      ? "scale-100 opacity-100 translate-y-0"
                      : "scale-90 opacity-0 translate-y-2"
                  }`}
                >
                  {/* Crisp black wire port dots */}
                  <span className="hidden lg:block absolute -left-1 top-[36%] w-2 h-2 rounded-full bg-zinc-950 ring-2 ring-white" />
                  <span className="hidden lg:block absolute -left-1 top-[64%] w-2 h-2 rounded-full bg-zinc-950 ring-2 ring-white" />
                  <span className="hidden lg:block absolute -right-1 top-[36%] w-2 h-2 rounded-full bg-zinc-950 ring-2 ring-white" />
                  <span className="hidden lg:block absolute -right-1 top-[64%] w-2 h-2 rounded-full bg-zinc-950 ring-2 ring-white" />

                  <div className="w-8 h-8 rounded-xl bg-zinc-950 text-white flex items-center justify-center shrink-0">
                    <CodiwiMark className="w-5 h-3" />
                  </div>
                  <p className="text-[12px] sm:text-[12.5px] font-semibold tracking-[-0.015em] text-zinc-950 leading-tight sm:whitespace-nowrap pr-1">
                    Codiwi connects everyone at one place
                  </p>
                </div>
              </div>

              {/* Clean black vertical link down into unified codebase */}
              <div className="relative w-px h-6 overflow-hidden my-0.5">
                <div
                  className={`w-full bg-zinc-950 transition-all duration-300 ${
                    isUnifiedVisible ? "h-full opacity-100" : "h-0 opacity-0"
                  }`}
                />
              </div>

              {/* Unified Project Card (White startup aesthetic) */}
              <div
                className={`w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isUnifiedVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-3 scale-95"
                }`}
              >
                {renderUnifiedProjectCard()}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Codex + VS Code */}
          <div className="lg:col-span-4 space-y-4">
            {rightPeers.map((peer, i) => renderPeerCard(peer, i + 2))}
          </div>
        </div>
      </div>
    </div>
  );
}
