"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

export interface DocNavItem {
  id: string;
  label: string;
  group: "Overview" | "Setup & Auth" | "Sync Engine" | "Security & Reference";
  keywords: string;
}

interface DocsSidebarClientProps {
  sections: DocNavItem[];
}

const GROUPS: DocNavItem["group"][] = [
  "Overview",
  "Setup & Auth",
  "Sync Engine",
  "Security & Reference",
];

/** Sticky grouped scrollspy navigation + live section filter for /docs. */
export function DocsSidebarClient({ sections }: DocsSidebarClientProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const normalized = query.trim().toLowerCase();
  const filteredSections = normalized
    ? sections.filter(
        (s) =>
          s.label.toLowerCase().includes(normalized) ||
          s.keywords.toLowerCase().includes(normalized)
      )
    : sections;

  const jumpTo = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside className="lg:col-span-3">
      {/* Mobile Quick Section Picker */}
      <div className="lg:hidden rounded-xl border border-zinc-200/90 bg-white p-3 mb-6 shadow-sm">
        <label
          htmlFor="docs-mobile-jump"
          className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
        >
          Jump to section
        </label>
        <select
          id="docs-mobile-jump"
          value={activeId}
          onChange={(e) => jumpTo(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-[13px] font-medium text-zinc-900 focus:outline-none focus:border-zinc-900"
        >
          {sections.map((section) => (
            <option key={section.id} value={section.id}>
              {section.group} — {section.label}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop Sticky Grouped Sidebar */}
      <nav
        aria-label="Documentation sections"
        className="hidden lg:block sticky top-24 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-[0_10px_30px_-18px_rgba(9,9,11,0.08)]"
      >
        <div className="relative mb-4">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter docs sections..."
            aria-label="Filter documentation sections"
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50/70 pl-8 pr-7 py-1.5 text-[12.5px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-800"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="space-y-4 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
          {GROUPS.map((group) => {
            const items = filteredSections.filter((s) => s.group === group);
            if (items.length === 0) return null;

            return (
              <div key={group}>
                <p className="text-[10.5px] font-mono font-medium uppercase tracking-wider text-zinc-400 px-2.5 mb-1.5">
                  {group}
                </p>
                <ul className="space-y-0.5 text-[13px]">
                  {items.map((section) => {
                    const isActive = activeId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={() => setActiveId(section.id)}
                          className={`block px-2.5 py-1.5 rounded-lg transition-colors ${
                            isActive
                              ? "bg-zinc-950 text-white font-medium shadow-sm"
                              : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/80"
                          }`}
                        >
                          {section.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

          {filteredSections.length === 0 && (
            <p className="px-2.5 py-2 text-[12px] text-zinc-400">
              No matching documentation sections.
            </p>
          )}
        </div>
      </nav>
    </aside>
  );
}
