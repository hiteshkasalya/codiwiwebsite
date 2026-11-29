"use client";

import Image from "next/image";
import { useState } from "react";

export interface UseCaseItem {
  id: string;
  filterGroup: "Education" | "Startups & Speed" | "Engineering Stack";
  tag: string;
  title: string;
  problem: string;
  workflow: string;
  examplePath: string;
  tools: { name: string; logo: string }[];
}

const FILTER_TABS: ("All" | UseCaseItem["filterGroup"])[] = [
  "All",
  "Education",
  "Startups & Speed",
  "Engineering Stack",
];

/** Interactive filterable use-case showcase with real AI tool badges. */
export function UseCasesInteractive({ items }: { items: UseCaseItem[] }) {
  const [selectedGroup, setSelectedGroup] =
    useState<(typeof FILTER_TABS)[number]>("All");

  const visibleItems =
    selectedGroup === "All"
      ? items
      : items.filter((item) => item.filterGroup === selectedGroup);

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-zinc-200/90 bg-zinc-50/90 p-1"
          role="tablist"
          aria-label="Filter team use cases"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedGroup === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGroup(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-zinc-950 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
        <span className="text-[12px] font-mono text-zinc-400">
          Showing {visibleItems.length} of {items.length} workflows
        </span>
      </div>

      {/* Architectural Hairline Cards */}
      <div className="space-y-6">
        {visibleItems.map((uc) => (
          <section
            key={uc.id}
            id={uc.id}
            className="rounded-2xl border border-zinc-200/90 bg-white overflow-hidden scroll-mt-24 shadow-[0_6px_26px_-16px_rgba(9,9,11,0.08)] hover:border-zinc-300 transition-colors"
          >
            {/* Card Header */}
            <div className="px-6 py-4 sm:px-7 bg-zinc-50/75 border-b border-zinc-200/80 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11.5px] font-mono uppercase tracking-wider text-zinc-400 block">
                  {uc.tag}
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 mt-0.5">
                  {uc.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {uc.tools.map((tool) => (
                  <div
                    key={tool.name}
                    title={tool.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-white px-2.5 py-1 text-[11.5px] font-medium text-zinc-700"
                  >
                    <Image
                      src={tool.logo}
                      alt={tool.name}
                      width={14}
                      height={14}
                      unoptimized
                      className="w-3.5 h-3.5 object-contain"
                    />
                    <span className="hidden sm:inline">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Problem vs With Codiwi Architectural Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80 text-sm leading-relaxed">
              <div className="p-6 sm:p-7 bg-zinc-50/35">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Without Codiwi · Friction
                </span>
                <p className="text-zinc-600">{uc.problem}</p>
              </div>
              <div className="p-6 sm:p-7 bg-white">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-zinc-950 font-medium mb-2">
                  With Codiwi · Connected Flow
                </span>
                <p className="text-zinc-700">{uc.workflow}</p>
                <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11.5px]">
                  <span className="text-zinc-400">Example synced path</span>
                  <code className="font-mono text-zinc-800 bg-zinc-100 px-2 py-0.5 rounded">
                    {uc.examplePath}
                  </code>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
