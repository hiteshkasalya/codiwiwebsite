"use client";

import Image from "next/image";
import { useState } from "react";
import { CodiwiMark } from "@/components/CodiwiMark";

interface PeerTool {
  id: string;
  developer: string;
  role: string;
  tool: string;
  logo: string;
  filePath: string;
  savedChange: string;
  localEffect: string;
  gitRole: string;
}

const PEER_TOOLS: PeerTool[] = [
  {
    id: "cursor",
    developer: "Frontend Engineer",
    role: "UI & Client State",
    tool: "Cursor",
    logo: "/logos/cursor.svg",
    filePath: "src/components/CheckoutModal.tsx",
    savedChange: "const res = await fetch('/api/v1/sessions', { method: 'POST' });",
    localEffect:
      "Compatible saved component updates sync immediately to teammates' local folders while keeping active editor tabs undisturbed.",
    gitRole: "Remains uncommitted until the team pushes a clean PR.",
  },
  {
    id: "codex",
    developer: "Backend Engineer",
    role: "API Routes & Validation",
    tool: "OpenAI Codex",
    logo: "/logos/codex.svg",
    filePath: "api/routes/sessions.py",
    savedChange: "@router.post('/api/v1/sessions') async def create_session():",
    localEffect:
      "Files written to disk by CLI tasks propagate to Cursor and VS Code teammates so frontend requests hit real route handlers immediately.",
    gitRole: "Zero interim WIP commits required just to share a route.",
  },
  {
    id: "antigravity",
    developer: "Workflow Engineer",
    role: "Auth & Services",
    tool: "Google Antigravity",
    logo: "/logos/antigravity.svg",
    filePath: "lib/auth-handoff.ts",
    savedChange: "export function renderAuthHandoffHtml(params: AuthHandoffParams)",
    localEffect:
      "Multi-file service edits arrive across authorized peer workspaces while .codesyncignore isolates local .env tokens and secrets.",
    gitRole: "Clean diff review on GitHub once verified end-to-end.",
  },
  {
    id: "vscode",
    developer: "Database Engineer",
    role: "Schema & Migrations",
    tool: "Visual Studio Code",
    logo: "/logos/vscode.svg",
    filePath: "prisma/schema.prisma",
    savedChange: "model CheckoutSession { id String @id @default(cuid()) }",
    localEffect:
      "Updated data models reach backend and frontend peers locally while overlapping edits in the same lines trigger conflict protection.",
    gitRole: "Explicit branch merge & CI checks stay on GitHub.",
  },
];

/** Interactive multi-tool workspace topology diagram with real SVG tool logos. */
export function MultiToolTopologyVisual() {
  const [selectedId, setSelectedId] = useState<string>("cursor");
  const selected =
    PEER_TOOLS.find((item) => item.id === selectedId) ?? PEER_TOOLS[0];

  return (
    <div className="rounded-2xl border border-zinc-200/90 bg-white shadow-[0_18px_50px_-24px_rgba(9,9,11,0.12)] overflow-hidden">
      {/* Window Header */}
      <div className="px-5 py-3.5 bg-zinc-50/90 border-b border-zinc-200/80 flex flex-wrap items-center justify-between gap-3 text-[12px]">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded-md bg-zinc-950 text-white flex items-center justify-center">
            <CodiwiMark className="w-3 h-2" />
          </div>
          <span className="font-semibold text-zinc-950">
            Interactive Workspace Topology
          </span>
          <span className="hidden sm:inline text-zinc-400">·</span>
          <span className="hidden sm:inline text-zinc-500">
            Click any developer environment to inspect local sync
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 bg-white border border-zinc-200 px-2.5 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Shared project folder
        </span>
      </div>

      {/* Interactive Grid + Inspector */}
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 4 Environment Nodes */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PEER_TOOLS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                  active
                    ? "border-zinc-950 bg-zinc-50/70 shadow-[0_6px_20px_-10px_rgba(9,9,11,0.18)]"
                    : "border-zinc-200/80 bg-white hover:border-zinc-400"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-zinc-50 border border-zinc-200/80 flex items-center justify-center p-1.5 shrink-0">
                      <Image
                        src={item.logo}
                        alt={item.tool}
                        width={18}
                        height={18}
                        unoptimized
                        className="w-4 h-4 object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-zinc-950 leading-tight">
                        {item.tool}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {item.developer}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      active ? "bg-zinc-950" : "bg-zinc-200"
                    }`}
                  />
                </div>
                <div className="font-mono text-[11px] text-zinc-600 bg-zinc-100/80 rounded-md px-2.5 py-1.5 truncate">
                  {item.filePath}
                </div>
              </button>
            );
          })}

          {/* Additional Compatible Environments Strip */}
          <div className="sm:col-span-2 rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12px] text-zinc-500">
              Works alongside any editor writing local files:
            </span>
            <div className="flex items-center gap-2">
              {[
                { name: "Claude Code", logo: "/logos/claude.svg" },
                { name: "Windsurf", logo: "/logos/windsurf.svg" },
                { name: "JetBrains", logo: "/logos/jetbrains.svg" },
                { name: "Neovim", logo: "/logos/neovim.svg" },
              ].map((extra) => (
                <div
                  key={extra.name}
                  title={extra.name}
                  className="w-7 h-7 rounded-md bg-white border border-zinc-200/80 flex items-center justify-center p-1"
                >
                  <Image
                    src={extra.logo}
                    alt={extra.name}
                    width={14}
                    height={14}
                    unoptimized
                    className="w-3.5 h-3.5 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Selected Environment Inspector */}
        <div className="lg:col-span-5 rounded-xl border border-zinc-200/90 bg-zinc-950 text-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-[12px] font-medium text-zinc-200">
                  {selected.tool} · {selected.role}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-zinc-400">
                Local disk sync
              </span>
            </div>

            <div className="text-[11px] font-mono text-zinc-400 mb-1.5">
              Saved edit in local directory:
            </div>
            <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-3 font-mono text-[11.5px] text-emerald-300 overflow-x-auto">
              <div className="text-zinc-500 mb-1">{`// ${selected.filePath}`}</div>
              <div>{selected.savedChange}</div>
            </div>

            <p className="mt-4 text-[13px] text-zinc-300 leading-relaxed">
              {selected.localEffect}
            </p>
          </div>

          <div className="mt-5 pt-3.5 border-t border-zinc-800 flex items-center justify-between gap-2 text-[11.5px]">
            <span className="text-zinc-400">Git &amp; GitHub status</span>
            <span className="text-zinc-200 font-medium text-right">
              {selected.gitRole}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

type SyncStateKey = "compatible" | "conflict" | "ignore" | "reconnect";

const SYNC_STATES: Record<
  SyncStateKey,
  {
    label: string;
    badge: string;
    stages: { name: string; status: string }[];
    terminalLines: string[];
    summary: string;
  }
> = {
  compatible: {
    label: "Compatible save",
    badge: "Synced across authorized peers",
    stages: [
      { name: "1. Saved to local disk", status: "src/app/page.tsx" },
      { name: "2. .codesyncignore filter", status: "Allowed (source file)" },
      { name: "3. Overlap verification", status: "No conflicting peer lines" },
      { name: "4. Local peer folders updated", status: "Delivered cleanly" },
    ],
    terminalLines: [
      "[watch] save detected: src/components/CheckoutModal.tsx",
      "[filter] .codesyncignore pass (not matching .env* or node_modules/)",
      "[check] non-overlapping change verified against peer baseline",
      "[sync] compatible update written to authorized peer directories",
    ],
    summary:
      "When teammates edit different files or non-overlapping areas, saved updates propagate cleanly without pausing for manual git pull.",
  },
  conflict: {
    label: "Overlapping edit",
    badge: "Conflict detected · Local work protected",
    stages: [
      { name: "1. Simultaneous saves detected", status: "lib/pricing.ts" },
      { name: "2. .codesyncignore filter", status: "Allowed (source file)" },
      { name: "3. Overlap check", status: "Same region modified locally" },
      { name: "4. Protection active", status: "Flagged instead of overwriting" },
    ],
    terminalLines: [
      "[watch] incoming delta on lib/pricing.ts (lines 14-28)",
      "[guard] local unsynced modification present on lines 16-24",
      "[pause] overwrite blocked — local buffer preserved intact",
      "[status] developer prompted to inspect and resolve overlap in editor",
    ],
    summary:
      "Codiwi does not guess or apply speculative AI merges over conflicting lines. Overlapping edits are flagged so no local changes are lost silently.",
  },
  ignore: {
    label: "Ignore protection",
    badge: "Quarantined locally via .codesyncignore",
    stages: [
      { name: "1. File saved on disk", status: ".env.local / *.pem" },
      { name: "2. .codesyncignore filter", status: "Matched exclusion rule" },
      { name: "3. Relay skipped", status: "Never leaves local disk" },
      { name: "4. Credentials isolated", status: "Peer machines untouched" },
    ],
    terminalLines: [
      "[watch] write event: .env.local",
      "[filter] matched .codesyncignore rule '.env*'",
      "[skip] local-only quarantine enforced — outbound sync blocked",
      "[filter] matched 'node_modules/' — dependency build tree excluded",
    ],
    summary:
      "Secrets, certificates, and heavy local dependency directories remain strictly on the machine where they belong.",
  },
  reconnect: {
    label: "Offline & reconnect",
    badge: "Local queue preserved cleanly",
    stages: [
      { name: "1. Teammate disconnects", status: "Local edits continue" },
      { name: "2. Work stays on disk", status: "Zero cloud lock-in" },
      { name: "3. Peer reconnects", status: "Workspace re-handshakes" },
      { name: "4. Compatible state caught up", status: "Overlaps surfaced safely" },
    ],
    terminalLines: [
      "[peer] peer session paused (network disconnected)",
      "[local] teammate continues coding locally in Cursor",
      "[peer] session reconnected to authorized workspace",
      "[sync] compatible missed updates reconciled; overlaps flagged",
    ],
    summary:
      "Temporary offline periods never block local editing. When a peer reconnects, compatible updates catch up while overlapping changes stay protected.",
  },
};

const IGNORE_TEST_PATHS = [
  { path: "src/components/PayButton.tsx", rule: "!src/**", synced: true },
  { path: ".env.local", rule: ".env*", synced: false },
  { path: "api/routes/sessions.py", rule: "!api/**", synced: true },
  { path: "node_modules/", rule: "node_modules/", synced: false },
  { path: "certs/dev-key.pem", rule: "*.pem", synced: false },
  { path: "prisma/schema.prisma", rule: "!prisma/**", synced: true },
];

/** Interactive pipeline state explorer and .codesyncignore tester for /real-time-code-sync. */
export function SyncEngineSimulator() {
  const [stateKey, setStateKey] = useState<SyncStateKey>("compatible");
  const current = SYNC_STATES[stateKey];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200/90 bg-white shadow-[0_18px_50px_-24px_rgba(9,9,11,0.1)] overflow-hidden">
        {/* Scenario Switcher Header */}
        <div className="px-5 py-3.5 bg-zinc-50/90 border-b border-zinc-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(SYNC_STATES) as SyncStateKey[]).map((key) => {
              const active = stateKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStateKey(key)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-zinc-950 text-white shadow-sm"
                      : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400 hover:text-zinc-950"
                  }`}
                >
                  {SYNC_STATES[key].label}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-zinc-500">
            {current.badge}
          </span>
        </div>

        {/* 4 Pipeline Stages + Terminal Log */}
        <div className="p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {current.stages.map((stage) => (
              <div
                key={stage.name}
                className="rounded-xl border border-zinc-200/90 bg-zinc-50/60 p-4"
              >
                <div className="text-[12.5px] font-semibold text-zinc-950">
                  {stage.name}
                </div>
                <div className="mt-1 font-mono text-[11.5px] text-zinc-500">
                  {stage.status}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 rounded-xl bg-zinc-950 text-zinc-200 p-4 sm:p-5 font-mono text-[12px] leading-relaxed space-y-1.5">
              <div className="text-zinc-500 text-[11px] mb-2">
                # Sync lifecycle event log ({current.label.toLowerCase()})
              </div>
              {current.terminalLines.map((line) => (
                <div key={line} className="break-words">
                  {line}
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-xl border border-zinc-200 bg-surface-subtle p-5 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Behavior Guarantee
                </div>
                <p className="text-[13.5px] text-zinc-700 leading-relaxed">
                  {current.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-200/80 text-[12px] text-zinc-500">
                Git history &amp; GitHub branches remain completely untouched.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live .codesyncignore Rule Matrix */}
      <div className="rounded-xl border border-zinc-200/90 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-[15px] font-semibold text-zinc-950">
            Example `.codesyncignore` path classification
          </h3>
          <span className="text-[12px] text-zinc-500">
            Default source vs local-only isolation
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {IGNORE_TEST_PATHS.map((entry) => (
            <div
              key={entry.path}
              className="rounded-lg border border-zinc-200/80 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]"
            >
              <div className="min-w-0">
                <div className="font-mono text-zinc-900 truncate">
                  {entry.path}
                </div>
                <div className="font-mono text-[10.5px] text-zinc-400">
                  rule: {entry.rule}
                </div>
              </div>
              <span
                className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                  entry.synced
                    ? "bg-zinc-950 text-white"
                    : "bg-zinc-100 text-zinc-600 border border-zinc-200"
                }`}
              >
                {entry.synced ? "Synced" : "Local only"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface BridgeScenario {
  id: string;
  label: string;
  leftTool: string;
  leftLogo: string;
  leftFile: string;
  leftCode: string;
  rightTool: string;
  rightLogo: string;
  rightFile: string;
  rightNote: string;
  statusLabel: string;
}

const BRIDGE_SCENARIOS: BridgeScenario[] = [
  {
    id: "cursor-codex",
    label: "Cursor + OpenAI Codex",
    leftTool: "Cursor",
    leftLogo: "/logos/cursor.svg",
    leftFile: "src/components/CheckoutModal.tsx",
    leftCode: `export function CheckoutModal({ sessionId }: Props) {\n  return <button onClick={() => submit(sessionId)}>Pay</button>;\n}`,
    rightTool: "OpenAI Codex",
    rightLogo: "/logos/codex.svg",
    rightFile: "api/routes/sessions.py",
    rightNote:
      "Backend engineer generates /api/v1/sessions in Codex; frontend teammate sees typed response contracts without temporary commits.",
    statusLabel: "Compatible saves synced across folders",
  },
  {
    id: "multi-cursor",
    label: "Cursor + Cursor Team",
    leftTool: "Cursor (Teammate A)",
    leftLogo: "/logos/cursor.svg",
    leftFile: "src/hooks/useCart.ts",
    leftCode: `export function useCart() {\n  const [items, setItems] = useState<CartItem[]>([]);\n  return { items, setItems };\n}`,
    rightTool: "Cursor (Teammate B)",
    rightLogo: "/logos/cursor.svg",
    rightFile: "src/app/cart/page.tsx",
    rightNote:
      "Two engineers working in separate Cursor sessions keep shared hooks and page views aligned locally before opening a GitHub PR.",
    statusLabel: "Both Cursor folders aligned",
  },
  {
    id: "codex-vscode",
    label: "Codex + VS Code Schema",
    leftTool: "OpenAI Codex",
    leftLogo: "/logos/codex.svg",
    leftFile: "services/session_store.py",
    leftCode: `async def create_checkout(user_id: str):\n    return await db.sessions.insert({"user_id": user_id})`,
    rightTool: "Visual Studio Code",
    rightLogo: "/logos/vscode.svg",
    rightFile: "prisma/schema.prisma",
    rightNote:
      "Schema definitions saved in VS Code update Codex workspace context on disk; conflicting edits to identical lines are flagged safely.",
    statusLabel: "Conflict protection active",
  },
];

/** Interactive side-by-side workflow preview for Cursor and Codex collaboration pages. */
export function EditorBridgeInteractive({
  initialScenarioId = "cursor-codex",
}: {
  initialScenarioId?: "cursor-codex" | "multi-cursor" | "codex-vscode";
}) {
  const [scenarioId, setScenarioId] = useState<string>(initialScenarioId);
  const scenario =
    BRIDGE_SCENARIOS.find((s) => s.id === scenarioId) ?? BRIDGE_SCENARIOS[0];

  return (
    <div className="rounded-2xl border border-zinc-200/90 bg-white shadow-[0_18px_50px_-24px_rgba(9,9,11,0.1)] overflow-hidden">
      <div className="px-5 py-3.5 bg-zinc-50/90 border-b border-zinc-200/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {BRIDGE_SCENARIOS.map((item) => {
            const active = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenarioId(item.id)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-zinc-950 text-white"
                    : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="text-[11.5px] font-mono text-zinc-500">
          {scenario.statusLabel}
        </span>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
        {/* Left Peer Editor */}
        <div className="lg:col-span-5 rounded-xl border border-zinc-200/90 bg-zinc-950 text-zinc-100 overflow-hidden">
          <div className="px-4 py-2.5 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-white flex items-center justify-center p-0.5">
                <Image
                  src={scenario.leftLogo}
                  alt={scenario.leftTool}
                  width={14}
                  height={14}
                  unoptimized
                  className="w-3.5 h-3.5 object-contain"
                />
              </div>
              <span className="font-medium text-white">{scenario.leftTool}</span>
            </div>
            <span className="font-mono text-[11px] text-zinc-400">
              {scenario.leftFile}
            </span>
          </div>
          <pre className="p-4 font-mono text-[11.5px] leading-relaxed text-zinc-200 overflow-x-auto">
            {scenario.leftCode}
          </pre>
        </div>

        {/* Center Codiwi Sync Bridge */}
        <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-2 py-2">
          <div className="w-10 h-10 rounded-xl bg-zinc-950 text-white flex items-center justify-center shadow-sm">
            <CodiwiMark className="w-5 h-3" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 text-center">
            Sync layer
          </span>
        </div>

        {/* Right Peer Editor */}
        <div className="lg:col-span-5 rounded-xl border border-zinc-200/90 bg-surface-subtle p-4 sm:p-5 h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-200/80">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-white border border-zinc-200 flex items-center justify-center p-1">
                  <Image
                    src={scenario.rightLogo}
                    alt={scenario.rightTool}
                    width={14}
                    height={14}
                    unoptimized
                    className="w-3.5 h-3.5 object-contain"
                  />
                </div>
                <span className="text-[13px] font-semibold text-zinc-950">
                  {scenario.rightTool}
                </span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                {scenario.rightFile}
              </span>
            </div>
            <p className="text-[13.5px] text-zinc-600 leading-relaxed">
              {scenario.rightNote}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-200/80 flex items-center justify-between text-[11.5px] text-zinc-500">
            <span>Working folder sync</span>
            <span className="font-mono text-zinc-900 font-medium">
              Non-overlapping edits applied
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
