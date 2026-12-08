"use client";

import { useEffect, useState } from "react";
import { OPT_OUT_KEY } from "../lib/analytics";

// Lets a visitor switch site analytics off (or back on) for this browser.
export default function AnalyticsOptOut() {
  const [optedOut, setOptedOut] = useState<boolean | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable in the browser
    setOptedOut(localStorage.getItem(OPT_OUT_KEY) === "1");
  }, []);

  const toggle = () => {
    const next = !optedOut;
    if (next) localStorage.setItem(OPT_OUT_KEY, "1");
    else localStorage.removeItem(OPT_OUT_KEY);
    setOptedOut(next);
  };

  if (optedOut === null) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-6">
      <button type="button" onClick={toggle} className="btn btn-secondary">
        {optedOut ? "Turn analytics back on" : "Opt out of analytics"}
      </button>
      <p role="status" className="text-sm muted">
        {optedOut ? "Analytics is off in this browser." : "Analytics is on in this browser."}
      </p>
    </div>
  );
}
