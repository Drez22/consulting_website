"use client";

import { useEffect } from "react";

// Collapsed practice groups hide their projects. When a link targets a project
// inside one (for example /work#lead-generation-engine), open its group first
// so the browser can scroll to it.
export default function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const details = el?.closest("details");
      if (el && details && !details.open) {
        details.open = true;
        requestAnimationFrame(() => el.scrollIntoView());
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
