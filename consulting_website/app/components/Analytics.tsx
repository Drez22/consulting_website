"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { OPT_OUT_KEY, track } from "../lib/analytics";

/*
  Google Analytics 4, loaded only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set
  (production only), the visitor has not sent a Global Privacy Control
  signal and has not opted out on /privacy. Advertising storage and signals are off: the site uses analytics
  for measurement only.

  Conversion and engagement events are captured with one delegated click
  listener, so components need no tracking markup:
    contact_cta_click      links to /contact (param: location, topic)
    calendly_click         links to the booking page
    assessment_cta_click   links to /assessment
    outbound_linkedin      links to LinkedIn
    case_study_engage      first interaction with an interactive demo
  contact_form_submit is sent by the contact form itself. Page views,
  scroll depth and outbound clicks come from GA4 enhanced measurement.
*/

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

function locationOf(el: Element): string {
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  const section = el.closest("section[aria-labelledby], section[id]");
  return section?.getAttribute("aria-labelledby") || section?.id || "page";
}

export default function Analytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    const optedOut = localStorage.getItem(OPT_OUT_KEY) === "1";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- GPC and the opt-out flag are only readable in the browser
    if (GA_ID && !gpc && !optedOut) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const engaged = new Set<string>();
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      const demo = target.closest("[data-analytics-demo]");
      if (demo && target.closest("button, input, label")) {
        const name = demo.getAttribute("data-analytics-demo") || "demo";
        if (!engaged.has(name)) {
          engaged.add(name);
          track("case_study_engage", { action: "demo_interaction", demo: name, page_path: location.pathname });
        }
        return;
      }
      const a = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      const where = locationOf(a);
      if (url.origin === location.origin && url.pathname === "/contact") {
        track("contact_cta_click", { location: where, topic: url.searchParams.get("topic") ?? "general", page_path: location.pathname });
      } else if (url.origin === location.origin && url.pathname === "/assessment") {
        track("assessment_cta_click", { location: where, page_path: location.pathname });
      } else if (url.hostname.endsWith("calendly.com")) {
        track("calendly_click", { location: where, page_path: location.pathname });
      } else if (url.hostname.endsWith("linkedin.com")) {
        track("outbound_linkedin", { location: where, page_path: location.pathname });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [enabled]);

  if (!enabled || !GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
      </Script>
    </>
  );
}
