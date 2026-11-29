"use client";

import { useEffect } from "react";

// Reports one visit per browser session. It only runs in a real browser that
// loaded the authorized page, so email link scanners are not counted. It sends
// the resource id only: no token, and no URL.
export default function AccessBeacon({ resourceId }: { resourceId: string }) {
  useEffect(() => {
    const key = `recorded:${resourceId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // storage unavailable: still record once for this page view
    }
    fetch("/api/resource-record", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resourceId }),
      keepalive: true,
    }).catch(() => {});
  }, [resourceId]);
  return null;
}
