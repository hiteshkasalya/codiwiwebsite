const PLACEHOLDER_URL = "https://yourdomain.com";
const DEFAULT_FALLBACK_ORIGIN = "https://codiwi.com";

function normalizeOrigin(raw: string): string {
  const cleaned = raw.trim().replace(/\/+$/, "");
  const withProtocol = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;
  return withProtocol.replace(/^https?:\/\/www\.codiwi\.com$/i, DEFAULT_FALLBACK_ORIGIN);
}

export function getCanonicalOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured !== PLACEHOLDER_URL) {
    return normalizeOrigin(configured);
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return normalizeOrigin(vercelProd);
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return normalizeOrigin(vercelUrl);
  }

  return DEFAULT_FALLBACK_ORIGIN;
}

export function canonicalUrl(path = "/"): string {
  const origin = getCanonicalOrigin();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? origin : `${origin}${normalized}`;
}
