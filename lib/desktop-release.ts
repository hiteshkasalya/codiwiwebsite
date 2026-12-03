export const DEFAULT_DESKTOP_RELEASE_VERSION = "0.1.12";

export type DesktopDownloadTarget =
  | "windows_x64"
  | "macos_apple_silicon"
  | "macos_intel";

export interface DesktopInstallerSpec {
  target: DesktopDownloadTarget;
  os: "windows" | "macos";
  label: string;
  platformNote: string;
  filename: string;
  sizeLabel: string;
  sha256: string;
}

export const DESKTOP_INSTALLER_SPECS: Record<
  DesktopDownloadTarget,
  DesktopInstallerSpec
> = {
  windows_x64: {
    target: "windows_x64",
    os: "windows",
    label: "Codiwi for Windows",
    platformNote: "Windows 10 / 11 · 64-bit",
    filename: "Codiwi-Setup.exe",
    sizeLabel: "63.6 MB",
    sha256: "4e0efae058ae73119fd41d623709c6bae1ef26fb964fbd3f579216b463159b1f",
  },
  macos_apple_silicon: {
    target: "macos_apple_silicon",
    os: "macos",
    label: "Codiwi for macOS (Apple Silicon)",
    platformNote: "macOS 12+ · Apple Silicon (M1–M4)",
    filename: "Codiwi-mac-arm64.dmg",
    sizeLabel: "93.5 MB",
    sha256: "b0c7e86638190b092c55c6237ed41024ddd8da5178b195b08c46cc01c6a15c0f",
  },
  macos_intel: {
    target: "macos_intel",
    os: "macos",
    label: "Codiwi for macOS (Intel)",
    platformNote: "macOS 12+ · Intel (x86_64)",
    filename: "Codiwi-mac-x64.dmg",
    sizeLabel: "97.2 MB",
    sha256: "bfc63cb9486e11bb293c6abac984602686c6919ed747b92d4e8c64744ce7d02c",
  },
};

export function getDesktopRelease() {
  const version =
    process.env.CODIWI_RELEASE_VERSION?.trim() ||
    DEFAULT_DESKTOP_RELEASE_VERSION;
  if (
    !/^(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})\.(0|[1-9]\d{0,8})$/.test(version)
  ) {
    return null;
  }

  let base = "/downloads/";
  const rawBaseUrl = process.env.CODIWI_DOWNLOAD_BASE_URL?.trim();
  if (rawBaseUrl) {
    try {
      const url = new URL(rawBaseUrl);
      if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return null;
      base = url.href.replace(/\/?$/, "/");
    } catch {
      return null;
    }
  }

  return {
    version,
    downloads: {
      windows_x64: `${base}${DESKTOP_INSTALLER_SPECS.windows_x64.filename}`,
      macos_apple_silicon: `${base}${DESKTOP_INSTALLER_SPECS.macos_apple_silicon.filename}`,
      macos_intel: `${base}${DESKTOP_INSTALLER_SPECS.macos_intel.filename}`,
    },
  };
}
