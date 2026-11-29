import "server-only";

// Server-only environment access. None of these are NEXT_PUBLIC_ variables,
// so they can never be bundled into browser code.

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const env = {
  get appsScriptEndpoint() {
    return required("GOOGLE_SIGNUP_ENDPOINT");
  },
  get appsScriptSecret() {
    return required("GOOGLE_SIGNUP_SECRET");
  },
  get sessionSecret() {
    const s = required("RESOURCE_SESSION_SECRET");
    if (s.length < 32) throw new Error("RESOURCE_SESSION_SECRET must be at least 32 characters");
    return s;
  },
  // Public origin, e.g. https://www.drezdandale.com (no trailing slash).
  get siteUrl() {
    return required("SITE_URL").replace(/\/+$/, "");
  },
};
