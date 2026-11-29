import "server-only";

// ── RESOURCE CONFIGURATION ────────────────────────────────────────────────────
// One entry per educational resource. The signup, access and session code is
// generic: adding a resource means adding an entry here plus its pages.
//
// `accessType` is informational today ("free"). Access itself is granted by
// lib/resources/access.ts, which does not care HOW access was earned, so a
// future paid flow can call the same function after a successful payment.

export type ResourceConfig = {
  id: string;
  name: string;
  summary: string; // shown on the hub page
  landingUrl: string; // public landing page path
  toolkitUrl: string; // protected page path
  emailSubject: string;
  accessType: "free" | "paid";
};

export const resources: Record<string, ResourceConfig> = {
  "ai-health-assistant": {
    id: "ai-health-assistant",
    name: "Personal AI Health Assistant",
    summary:
      "Build your own health and fitness assistant with ChatGPT and Google Sheets: goals, weekly plans, daily tracking, recipes, meal prep and weekly reviews.",
    landingUrl: "/ai-outside-the-9-to-5/health-assistant",
    toolkitUrl: "/ai-outside-the-9-to-5/health-assistant/toolkit",
    emailSubject: "Your Free AI Health Assistant Toolkit",
    accessType: "free",
  },
};

export function getResource(id: unknown): ResourceConfig | null {
  if (typeof id !== "string") return null;
  return Object.prototype.hasOwnProperty.call(resources, id) ? resources[id] : null;
}
