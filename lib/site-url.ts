const PLACEHOLDER_URL = "https://yourdomain.com";
const DEFAULT_FALLBACK_ORIGIN = "https://codiwi.app";

export function getCanonicalOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured !== PLACEHOLDER_URL) {
    return configured.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return DEFAULT_FALLBACK_ORIGIN;
}

export function canonicalUrl(path = "/"): string {
  const origin = getCanonicalOrigin();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? origin : `${origin}${normalized}`;
}
