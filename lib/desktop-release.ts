export const DEFAULT_DESKTOP_RELEASE_VERSION = "0.1.13";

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
    sha256: "027902bb317a4f8810add57497b9e1fc43260c45bf838341f8ea7dcf89f95e62",
  },
  macos_apple_silicon: {
    target: "macos_apple_silicon",
    os: "macos",
    label: "Codiwi for macOS (Apple Silicon)",
    platformNote: "macOS 12+ · Apple Silicon (M1–M4)",
    filename: "Codiwi-mac-arm64.dmg",
    sizeLabel: "92.3 MB",
    sha256: "d0203e4b884ac1229a825d0136c40650c7302b43f7891a977426b18aa63a2f7d",
  },
  macos_intel: {
    target: "macos_intel",
    os: "macos",
    label: "Codiwi for macOS (Intel)",
    platformNote: "macOS 12+ · Intel (x86_64)",
    filename: "Codiwi-mac-x64.dmg",
    sizeLabel: "96.3 MB",
    sha256: "8e27c9fb9f477c355d76bc6a328be906b408a3b7bacb0d1f8f9ba6184aa82eb2",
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

  const download = (filename: string) =>
    rawBaseUrl ? base + filename : base + filename + "?v=" + version;

  return {
    version,
    downloads: {
      windows_x64: download(DESKTOP_INSTALLER_SPECS.windows_x64.filename),
      macos_apple_silicon: download(DESKTOP_INSTALLER_SPECS.macos_apple_silicon.filename),
      macos_intel: download(DESKTOP_INSTALLER_SPECS.macos_intel.filename),
    },
  };
}
