const PLACEHOLDER_URL = "https://yourdomain.com";
const PRODUCTION_ORIGIN = "https://www.codiwi.com";

function normalizeOrigin(raw: string): string {
  const cleaned = raw.trim().replace(/\/+$/, "");
  const withProtocol = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;
  return /^https?:\/\/(?:www\.)?codiwi\.com$/i.test(withProtocol)
    ? PRODUCTION_ORIGIN
    : withProtocol;
}

export function getCanonicalOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured !== PLACEHOLDER_URL) {
    return normalizeOrigin(configured);
  }

  return PRODUCTION_ORIGIN;
}

export function canonicalUrl(path = "/"): string {
  const origin = getCanonicalOrigin();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? origin : `${origin}${normalized}`;
}
