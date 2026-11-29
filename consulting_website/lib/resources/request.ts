import "server-only";
import { createHash } from "crypto";
import { env } from "./env";

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length < 5 || email.length > 254) return null;
  return /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(email) ? email : null;
}

export function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0].trim() : req.headers.get("x-real-ip")) || "unknown";
}

// Hash the IP with a server secret so Apps Script can rate limit per client
// without ever receiving or storing a raw IP address.
export function hashIp(ip: string): string {
  return createHash("sha256").update(`${ip}|${env.sessionSecret}`).digest("hex");
}

// Reject cross-site POSTs. Requests with no Origin header (server-to-server,
// curl) pass this check but still face rate limits and the honeypot.
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const host = new URL(origin).host;
    return host === req.headers.get("host") || host === new URL(env.siteUrl).host;
  } catch {
    return false;
  }
}

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}
