"use client";

import { WINDOWS_MICROSOFT_STORE_URL } from "@/lib/desktop-release";
import { trackCodiwiEvent } from "@/lib/analytics";
import type { TeamGuideLanguage } from "@/lib/team-guide";

export function TeamGuideStoreLink({ language, label }: { language: TeamGuideLanguage; label: string }) {
  return (
    <a
      href={WINDOWS_MICROSOFT_STORE_URL}
      onClick={() => trackCodiwiEvent("download_click", {
        platform: "windows_store",
        location: "team_guide",
        language,
      })}
      className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white"
    >
      {label}
    </a>
  );
}
