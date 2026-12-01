export type CodiwiEventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Push a structured analytics event to Google Tag Manager's dataLayer.
 * Works across all current and future App Router pages automatically.
 */
export function trackCodiwiEvent(
  event: string,
  params: CodiwiEventParams = {}
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...params,
  });
}
