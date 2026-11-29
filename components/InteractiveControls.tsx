"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyableCodeBlockProps {
  filename: string;
  label?: string;
  code: string;
  variant?: "light" | "dark";
}

/** Architectural code/config block with one-click clipboard copy. */
export function CopyableCodeBlock({
  filename,
  label,
  code,
  variant = "light",
}: CopyableCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const isDark = variant === "dark";

  return (
    <div
      className={`rounded-xl border overflow-hidden ${
        isDark
          ? "border-zinc-800 bg-zinc-950 text-zinc-100 shadow-[0_14px_40px_-16px_rgba(9,9,11,0.35)]"
          : "border-zinc-200/90 bg-white text-zinc-900 shadow-[0_6px_24px_-12px_rgba(9,9,11,0.06)]"
      }`}
    >
      <div
        className={`px-4 py-2.5 border-b flex items-center justify-between gap-3 text-[12px] ${
          isDark
            ? "border-zinc-800/90 bg-zinc-900/70 text-zinc-400"
            : "border-zinc-200/80 bg-zinc-50/90 text-zinc-500"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isDark ? "bg-emerald-400" : "bg-zinc-950"
            }`}
          />
          <span
            className={`font-mono font-medium truncate ${
              isDark ? "text-zinc-200" : "text-zinc-900"
            }`}
          >
            {filename}
          </span>
          {label && (
            <span
              className={`hidden sm:inline-block text-[11px] px-2 py-0.5 rounded-full border ${
                isDark
                  ? "border-zinc-700/80 bg-zinc-900 text-zinc-400"
                  : "border-zinc-200 bg-white text-zinc-500"
              }`}
            >
              {label}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename}`}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors shrink-0 cursor-pointer ${
            isDark
              ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
              : "bg-white hover:bg-zinc-100 text-zinc-700 border border-zinc-200"
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-500" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre
        className={`p-4 sm:p-5 font-mono text-[12px] leading-relaxed overflow-x-auto ${
          isDark ? "text-zinc-200" : "text-zinc-800"
        }`}
      >
        {code}
      </pre>
    </div>
  );
}
