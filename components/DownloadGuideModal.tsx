"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, X } from "lucide-react";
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

const MACOS_TERMINAL_COMMAND = "xattr -cr /Applications/Codiwi.app";

/** Clean, minimal post-download modal showing plain Windows or macOS first-run instructions. */
export function DownloadGuideModal({
  target,
  downloadHref,
  onClose,
}: DownloadGuideModalProps) {
  const [copiedCommand, setCopiedCommand] = useState(false);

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

  const copyCommand = () => {
    navigator.clipboard?.writeText(MACOS_TERMINAL_COMMAND);
    setCopiedCommand(true);
    window.setTimeout(() => setCopiedCommand(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-[2px] animate-soft-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200 p-6 sm:p-7 shadow-[0_20px_50px_-12px_rgba(9,9,11,0.2)] text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-950 shrink-0">
              {isWindows ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802" />
                </svg>
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.44c.66-.82 1.11-1.96.99-3.1-.96.04-2.13.64-2.82 1.45-.61.71-1.14 1.86-1 2.98 1.07.08 2.17-.51 2.83-1.33z" />
                </svg>
              )}
            </div>
            <div>
              <h3
                id="download-guide-title"
                className="text-[17px] font-semibold tracking-[-0.015em] text-zinc-950"
              >
                Downloading Codiwi
              </h3>
              <p className="text-[12.5px] text-zinc-500">
                {spec.filename} ({spec.sizeLabel})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-zinc-400 hover:text-zinc-900 p-1 -mr-1 -mt-1 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Plain explanation */}
        <p className="mt-4 text-[13.5px] text-zinc-600 leading-relaxed">
          {isWindows
            ? "Because Codiwi is a brand-new release, your browser or Windows may show a warning before installing:"
            : "Because Codiwi is a brand-new release, macOS may ask you to approve it once before opening:"}
        </p>

        {/* Simple numbered steps */}
        {isWindows ? (
          <ol className="mt-4 space-y-3 text-[13.5px] text-zinc-700 leading-relaxed">
            <li className="flex gap-3">
              <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <span>
                If your browser blocks the file, click{" "}
                <strong className="font-semibold text-zinc-950">Keep</strong>{" "}
                (or <strong className="font-semibold text-zinc-950">Keep anyway</strong>).
              </span>
            </li>
            <li className="flex gap-3">
              <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <span>
                Open <span className="font-mono text-[12.5px] text-zinc-900">{spec.filename}</span>. If Windows shows{" "}
                <em>&ldquo;Windows protected your PC&rdquo;</em>, click{" "}
                <strong className="font-semibold text-zinc-950">More info</strong> →{" "}
                <strong className="font-semibold text-zinc-950">Run anyway</strong>.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <span>
                Finish setup and sign in with GitHub inside Codiwi.
              </span>
            </li>
          </ol>
        ) : (
          <div className="mt-4 space-y-3.5">
            <ol className="space-y-3 text-[13.5px] text-zinc-700 leading-relaxed">
              <li className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>
                  Open the <span className="font-mono text-[12.5px] text-zinc-900">.dmg</span> and drag{" "}
                  <strong className="font-semibold text-zinc-950">Codiwi</strong> into{" "}
                  <strong className="font-semibold text-zinc-950">Applications</strong>.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  Try opening Codiwi once and click{" "}
                  <strong className="font-semibold text-zinc-950">Done</strong> on the popup.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>
                  Go to{" "}
                  <strong className="font-semibold text-zinc-950">
                    System Settings → Privacy &amp; Security
                  </strong>
                  , scroll down, and click{" "}
                  <strong className="font-semibold text-zinc-950">Open Anyway</strong>.
                </span>
              </li>
            </ol>

            <div className="pt-1">
              <p className="text-[11.5px] text-zinc-500 mb-1.5">
                Or run once in Terminal:
              </p>
              <div className="flex items-center justify-between gap-2 rounded-lg bg-zinc-100/90 border border-zinc-200/80 px-3 py-2">
                <code className="font-mono text-[12px] text-zinc-900 truncate">
                  {MACOS_TERMINAL_COMMAND}
                </code>
                <button
                  type="button"
                  onClick={copyCommand}
                  className="inline-flex items-center gap-1 text-[11.5px] font-medium text-zinc-700 hover:text-zinc-950 shrink-0 cursor-pointer"
                >
                  {copiedCommand ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-zinc-900" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[12.5px]">
            <a
              href={downloadHref}
              download={spec.filename}
              className="text-zinc-600 hover:text-zinc-950 underline underline-offset-4"
            >
              Download again
            </a>
            <span className="text-zinc-300">·</span>
            <Link
              href="/security"
              onClick={onClose}
              className="text-zinc-500 hover:text-zinc-950"
            >
              Verify checksum
            </Link>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-zinc-950 hover:bg-black text-white text-[13px] font-medium transition-colors cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
