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
  if (localStorage.getItem(OPT_OUT_KEY) === "1") return;
  window.gtag("event", event, params);
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Opt out (or back in) for this browser. Opting out stops collection
// immediately, even if GA4 already loaded on this page, and deletes the GA
// cookies. The flag in localStorage keeps it off on later visits.
export function setAnalyticsOptOut(optOut: boolean) {
  if (optOut) localStorage.setItem(OPT_OUT_KEY, "1");
  else localStorage.removeItem(OPT_OUT_KEY);
  if (!GA_ID) return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = optOut;
  if (optOut) {
    const host = location.hostname.split(".").slice(-2).join(".");
    for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
      if (name === "_ga" || name.startsWith("_ga_")) {
        for (const domain of ["", `; domain=.${host}`, `; domain=${location.hostname}`]) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        }
      }
    }
  }
}
