export const DEFAULT_DESKTOP_RELEASE_VERSION = "0.1.12";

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
      windows_x64: `${base}Codiwi-Setup.exe`,
      macos_apple_silicon: `${base}Codiwi-mac-arm64.dmg`,
      macos_intel: `${base}Codiwi-mac-x64.dmg`,
    },
  };
}
