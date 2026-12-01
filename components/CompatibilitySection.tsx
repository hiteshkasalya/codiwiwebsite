"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useState } from "react";

type ToolCategory = "all" | "ai-ide" | "agent" | "builder" | "classic";

interface ToolSpec {
  id: string;
  name: string;
  category: Exclude<ToolCategory, "all">;
  categoryLabel: string;
  logo: string;
  note: string;
  integration: string;
}

const TOOLS: ToolSpec[] = [
  {
    id: "cursor",
    name: "Cursor",
    category: "ai-ide",
    categoryLabel: "AI IDE",
    logo: "/logos/cursor.svg",
    note: "Compatible saved edits from Cursor sync across teammates' local folders.",
    integration: "Local folder sync",
  },
  {
    id: "codex",
    name: "OpenAI Codex",
    category: "agent",
    categoryLabel: "AI Agent",
    logo: "/logos/codex.svg",
    note: "Saved CLI and desktop workspace changes flow to authorized local trees.",
    integration: "Local folder sync",
  },
  {
    id: "antigravity",
    name: "Google Antigravity",
    category: "ai-ide",
    categoryLabel: "Agentic IDE",
    logo: "/logos/antigravity.svg",
    note: "Saved workspace edits synchronize cleanly across connected teammates.",
    integration: "Local folder sync",
  },
  {
    id: "claude",
    name: "Claude Code",
    category: "agent",
    categoryLabel: "CLI Agent",
    logo: "/logos/claude.svg",
    note: "Terminal edits saved on disk synchronize to authorized peers.",
    integration: "Local folder sync",
  },
  {
    id: "windsurf",
    name: "Windsurf",
    category: "ai-ide",
    categoryLabel: "AI IDE",
    logo: "/logos/windsurf.svg",
    note: "Saved workspace edits stay aligned across your connected team.",
    integration: "Local folder sync",
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "classic",
    categoryLabel: "Editor",
    logo: "/logos/vscode.svg",
    note: "Saved edits in your local project folder synchronize cleanly across OSes.",
    integration: "Local folder sync",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    category: "agent",
    categoryLabel: "AI Agent",
    logo: "/logos/copilot.svg",
    note: "Edits saved inside your local repository folder sync to teammates.",
    integration: "Local folder sync",
  },
  {
    id: "cline",
    name: "Cline",
    category: "agent",
    categoryLabel: "CLI / Ext",
    logo: "/logos/cline.svg",
    note: "Compatible file writes reach teammates safely with conflict checks.",
    integration: "Local folder sync",
  },
  {
    id: "lovable",
    name: "Lovable",
    category: "builder",
    categoryLabel: "App Builder",
    logo: "/logos/lovable.svg",
    note: "Sync connected GitHub project folders straight to local teammates.",
    integration: "GitHub-linked folder sync",
  },
  {
    id: "v0",
    name: "v0 by Vercel",
    category: "builder",
    categoryLabel: "UI Builder",
    logo: "/logos/v0.svg",
    note: "Add generated components locally and share saved changes with teammates.",
    integration: "Local folder sync",
  },
  {
    id: "replit",
    name: "Replit",
    category: "builder",
    categoryLabel: "Cloud IDE",
    logo: "/logos/replit.svg",
    note: "Keep cloned Replit project folders synchronized across local workflows.",
    integration: "Repo & folder sync",
  },
  {
    id: "zed",
    name: "Zed",
    category: "classic",
    categoryLabel: "Editor",
    logo: "/logos/zed.svg",
    note: "Fast native editor saves propagate directly from your workspace folder.",
    integration: "Local folder sync",
  },
  {
    id: "jetbrains",
    name: "JetBrains IDEs",
    category: "classic",
    categoryLabel: "IDE Suite",
    logo: "/logos/jetbrains.svg",
    note: "WebStorm, PyCharm, IntelliJ & GoLand stay aligned with AI editors.",
    integration: "Local folder sync",
  },
  {
    id: "neovim",
    name: "Neovim",
    category: "classic",
    categoryLabel: "Terminal",
    logo: "/logos/neovim.svg",
    note: "Terminal buffers pick up teammates' compatible saved updates on disk.",
    integration: "Local folder sync",
  },
];

const FILTERS: { id: ToolCategory; label: string }[] = [
  { id: "all", label: "All tools" },
  { id: "ai-ide", label: "AI IDEs" },
  { id: "agent", label: "Agents & CLI" },
  { id: "builder", label: "App Builders" },
  { id: "classic", label: "Code Editors" },
];

export function CompatibilitySection() {
  const [filter, setFilter] = useState<ToolCategory>("all");
  const [selectedId, setSelectedId] = useState<string>("cursor");
  const [cliCopied, setCliCopied] = useState(false);

  const visibleTools =
    filter === "all" ? TOOLS : TOOLS.filter((t) => t.category === filter);

  const selectedTool =
    TOOLS.find((t) => t.id === selectedId) ?? visibleTools[0] ?? TOOLS[0];

  const handleCopyCli = () => {
    navigator.clipboard?.writeText("codiwi daemon start --watch ./src");
    setCliCopied(true);
    setTimeout(() => setCliCopied(false), 2000);
  };

  return (
    <section
      className="w-full py-20 md:py-28 bg-white border-b border-border-hairline scroll-mt-16 overflow-hidden"
      id="compatibility"
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-[13px] font-medium text-zinc-400 tracking-[-0.01em] mb-2">
            Workspace compatibility
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
            Works with your vibe coding apps{" "}
            <span className="text-zinc-400 font-normal">
              and local editors.
            </span>
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
            No editor lock-in. Codiwi syncs compatible saved changes across
            authorized local project folders—not direct AI-agent hooks—so team
            members can build in their preferred environment.
          </p>
        </div>
      </div>

      {/* Subtle Smooth Infinite Logo Marquee Strip */}
      <div className="relative w-full py-4 mb-10 group">
        <div
          className="max-w-[1200px] mx-auto overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="flex w-max gap-3 animate-marquee">
            {[...TOOLS, ...TOOLS].map((tool, i) => (
              <button
                key={`${tool.id}-${i}`}
                type="button"
                onClick={() => setSelectedId(tool.id)}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-zinc-200/85 hover:border-zinc-900/35 text-[13px] font-medium text-zinc-800 transition-colors shrink-0 cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <Image
                  src={tool.logo}
                  alt={tool.name}
                  width={16}
                  height={16}
                  unoptimized
                  loading="eager"
                  className="w-4 h-4 object-contain shrink-0"
                />
                <span>{tool.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-zinc-950 text-white"
                      : "bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-zinc-400">
            Supports local editors and CLI tools writing to your project directory
          </span>
        </div>

        {/* Hairline Logo Grid */}
        <div className="rounded-xl border border-zinc-200/90 bg-zinc-200/70 gap-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 overflow-hidden mb-5">
          {visibleTools.map((tool) => {
            const isSelected = selectedTool.id === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedId(tool.id)}
                className={`text-left p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? "bg-[#FBFBFA] ring-1 ring-inset ring-zinc-950/20"
                    : "bg-white hover:bg-[#FBFBFA]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-8 h-8 rounded-lg bg-zinc-50 border border-zinc-200/80 flex items-center justify-center p-1.5 shrink-0">
                    <Image
                      src={tool.logo}
                      alt={tool.name}
                      width={18}
                      height={18}
                      unoptimized
                      loading="eager"
                      className="w-[18px] h-[18px] object-contain"
                    />
                  </div>
                  <span className="text-[10.5px] font-medium text-zinc-400">
                    {tool.categoryLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-zinc-950">
                    {tool.name}
                  </span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-950 shrink-0" />
                  )}
                </div>
              </button>
            );
          })}

          {/* Catch-all Card */}
          <div
            className={`p-4 sm:p-5 bg-[#FBFBFA] flex flex-col justify-between gap-4 ${
              visibleTools.length % 2 === 0 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="w-8 h-8 rounded-lg bg-white border border-dashed border-zinc-300 flex items-center justify-center text-zinc-500">
                <Plus className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="text-[10.5px] font-medium text-zinc-400">
                Local FS
              </span>
            </div>
            <span className="text-[13.5px] font-medium text-zinc-600">
              Any local editor or AI CLI
            </span>
          </div>
        </div>

        {/* Clean Selected Tool Integration Strip + CLI Watch Command */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 rounded-xl border border-zinc-200/85 bg-[#FBFBFA] px-4 py-3.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center p-1.5 shrink-0">
              <Image
                src={selectedTool.logo}
                alt={selectedTool.name}
                width={18}
                height={18}
                unoptimized
                loading="eager"
                className="w-[18px] h-[18px] object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold text-zinc-950">
                  {selectedTool.name}
                </span>
                <span className="text-[11px] text-zinc-400">
                  · {selectedTool.integration}
                </span>
              </div>
              <p className="text-[12.5px] text-zinc-600 sm:truncate">
                {selectedTool.note}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-zinc-200/85 bg-white px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-zinc-400 font-mono text-[12px]">$</span>
              <code
                className="font-mono text-[12px] text-zinc-900 truncate"
                id="cliCommandText"
              >
                codiwi daemon start --watch ./src
              </code>
            </div>
            <button
              type="button"
              id="btnCopyCli"
              onClick={handleCopyCli}
              className="shrink-0 px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-[11.5px] font-medium transition-all active:scale-95 cursor-pointer"
            >
              {cliCopied ? "Copied ✓" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
