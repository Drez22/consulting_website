// Thin wrapper over gtag. A no-op until GA4 is configured and loaded.
// Never pass personal information (names, emails, message text) as params.

// localStorage flag set by the opt-out control on /privacy.
export const OPT_OUT_KEY = "da-analytics-opt-out";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}
