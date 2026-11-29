"use client";

import { useState } from "react";

// Copies the text of the element with id `targetId`. Reading from the DOM keeps
// the protected prompt text out of this component's props.
export default function CopyButton({ targetId, label = "Copy prompt" }: { targetId: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    const text = document.getElementById(targetId)?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for browsers/contexts without the async clipboard API.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (!ok) {
        setState("failed");
        setTimeout(() => setState("idle"), 2500);
        return;
      }
    }
    setState("copied");
    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-slate-200 bg-white text-sm font-medium [color:#26251e] hover:border-slate-400 transition-colors touch-manipulation"
    >
      <span aria-live="polite">{state === "copied" ? "Copied!" : state === "failed" ? "Press Ctrl/Cmd+C" : label}</span>
    </button>
  );
}
