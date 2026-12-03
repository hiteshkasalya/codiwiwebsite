export type CodiwiEventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: Array<unknown>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Send a GA4 / Google Tag event (`gtag('event', ...)`) across all pages.
 * Automatically forwards to connected GA4 streams and GTM dataLayer.
 */
export function trackCodiwiEvent(
  event: string,
  params: CodiwiEventParams = {}
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
    return;
  }
  window.dataLayer.push(["event", event, params]);
}
