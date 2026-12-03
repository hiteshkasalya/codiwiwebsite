"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, ShieldCheck, Terminal, X } from "lucide-react";
import {
  DESKTOP_INSTALLER_SPECS,
  type DesktopDownloadTarget,
} from "@/lib/desktop-release";

interface DownloadGuideModalProps {
  target: DesktopDownloadTarget | null;
  version: string;
  downloadHref: string | null;
  onClose: () => void;
}

const WINDOWS_STEPS = [
  {
    step: "01",
    title: "Allow the download in your browser",
    body: "If Chrome or Edge warns that Codiwi-Setup.exe is not commonly downloaded, open the downloads bar and click Keep (or ••• → Keep → Keep anyway).",
  },
  {
    step: "02",
    title: 'Click "More info" on Windows SmartScreen',
    body: 'When opening Codiwi-Setup.exe, Windows Defender SmartScreen may show "Windows protected your PC". Click More info, then click Run anyway.',
  },
  {
    step: "03",
    title: "Launch & sign in with GitHub",
    body: "Once installed, open Codiwi Desktop and click Sign in with GitHub to link your authorized local workspace.",
  },
];

const MACOS_STEPS = [
  {
    step: "01",
    title: "Move Codiwi into Applications",
    body: "Open the downloaded .dmg file and drag Codiwi.app into your Applications folder.",
  },
  {
    step: "02",
    title: 'Allow in Privacy & Security (macOS 15+)',
    body: "Double-click Codiwi once, click Done on the Gatekeeper dialog, then open System Settings → Privacy & Security, scroll to Security, and click Open Anyway. (On macOS 14 or earlier, right-click Codiwi → Open.)",
  },
];

const MACOS_TERMINAL_COMMAND = "xattr -cr /Applications/Codiwi.app";

/** Theme-matched popup shown when starting a download with OS-specific install steps for new unsigned builds. */
export function DownloadGuideModal({
  target,
  version,
  downloadHref,
  onClose,
}: DownloadGuideModalProps) {
  const [copiedKey, setCopiedKey] = useState<"command" | "checksum" | null>(
    null
  );

  useEffect(() => {
    if (!target) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [target, onClose]);

  if (!target || !downloadHref) return null;

  const spec = DESKTOP_INSTALLER_SPECS[target];
  const isWindows = spec.os === "windows";
  const steps = isWindows ? WINDOWS_STEPS : MACOS_STEPS;

  const copyText = (text: string, key: "command" | "checksum") => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-zinc-950/45 backdrop-blur-sm animate-soft-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200/90 shadow-[0_24px_64px_-16px_rgba(9,9,11,0.22)] text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-zinc-200/80 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center text-zinc-950 shrink-0">
              {isWindows ? (
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802" />
                </svg>
              ) : (
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.44c.66-.82 1.11-1.96.99-3.1-.96.04-2.13.64-2.82 1.45-.61.71-1.14 1.86-1 2.98 1.07.08 2.17-.51 2.83-1.33z" />
                </svg>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 border border-zinc-200/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Downloading v{version}
                </span>
                <span className="text-[11px] text-zinc-400 font-mono">
                  {spec.sizeLabel}
                </span>
              </div>
              <h3
                id="download-guide-title"
                className="text-[17px] sm:text-lg font-semibold tracking-tight text-zinc-950 leading-snug"
              >
                Installing {spec.label}
              </h3>
              <p className="text-[12px] text-zinc-500 mt-0.5 truncate font-mono">
                {spec.filename} · {spec.platformNote}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close install guide"
            className="w-8 h-8 rounded-lg border border-zinc-200/80 bg-zinc-50 hover:bg-zinc-100 text-zinc-500 hover:text-zinc-950 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 sm:px-6 py-4 space-y-4">
          {/* Why warning notice */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/90 px-4 py-3 flex items-start gap-3">
            <ShieldCheck
              className="w-4 h-4 text-zinc-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[12.5px] text-zinc-600 leading-relaxed">
              <strong className="font-semibold text-zinc-900">
                Heads up before you open the file:
              </strong>{" "}
              {isWindows
                ? "Codiwi is a newly launched desktop app, so Microsoft Windows Defender SmartScreen and browsers may show a warning until download reputation builds up."
                : "Codiwi is a newly launched desktop app without Apple notarization yet, so macOS Gatekeeper may block first launch until you approve it once."}
            </p>
          </div>

          {/* Step-by-step */}
          <div className="space-y-2.5">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-zinc-200/80 bg-white px-4 py-3 flex items-start gap-3"
              >
                <span className="text-[11px] font-mono font-semibold text-zinc-500 bg-zinc-100 border border-zinc-200/80 rounded-md px-1.5 py-0.5 shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-zinc-950 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[12.5px] text-zinc-600 mt-1 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}

            {!isWindows && (
              <div className="rounded-xl border border-zinc-900 bg-zinc-950 px-4 py-3 text-white space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-zinc-300">
                    <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                    <span>03 · Or allow immediately via Terminal</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(MACOS_TERMINAL_COMMAND, "command")}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-[11px] font-medium text-zinc-100 transition-colors cursor-pointer"
                  >
                    {copiedKey === "command" ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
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
                <pre className="font-mono text-[12px] text-zinc-100 overflow-x-auto">
                  {MACOS_TERMINAL_COMMAND}
                </pre>
              </div>
            )}
          </div>

          {/* SHA-256 verification strip */}
          <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-zinc-500">
                Official SHA-256 checksum
              </p>
              <p className="font-mono text-[11px] text-zinc-800 truncate">
                {spec.sha256}
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyText(spec.sha256, "checksum")}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-zinc-200 bg-white hover:bg-zinc-100 text-[11px] font-medium text-zinc-700 shrink-0 transition-colors cursor-pointer"
            >
              {copiedKey === "checksum" ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy SHA-256</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-zinc-50/80 border-t border-zinc-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
            <a
              href={downloadHref}
              download={spec.filename}
              className="inline-flex items-center gap-1.5 font-medium text-zinc-900 hover:underline underline-offset-4"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download again</span>
            </a>
            <Link
              href="/security"
              onClick={onClose}
              className="text-zinc-500 hover:text-zinc-900 underline underline-offset-4"
            >
              Security details →
            </Link>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-zinc-950 hover:bg-black text-white text-[13px] font-medium transition-all active:scale-95 cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
