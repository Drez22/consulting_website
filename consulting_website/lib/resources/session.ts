import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { env } from "./env";
import { validateSession } from "./apps-script";
import type { ResourceConfig } from "./config";

// Resource session cookie: a signed (HMAC-SHA256), HttpOnly cookie holding only
// the resource id, the opaque signup id and an expiry. It is NOT proof of
// access on its own: every protected request also re-checks the signup's
// "Access Status" in the sheet, so revoking a row cuts off existing cookies.

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

type Payload = { rid: string; sid: string; exp: number };

export function cookieName(resourceId: string): string {
  return `res_${resourceId.replace(/[^a-z0-9-]/gi, "")}`;
}

function sign(body: string): string {
  return createHmac("sha256", env.sessionSecret).update(body).digest("base64url");
}

export function createSessionValue(resourceId: string, signupId: string): string {
  const payload: Payload = {
    rid: resourceId,
    sid: signupId,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function readSessionValue(value: string | undefined, resourceId: string): Payload | null {
  if (!value) return null;
  const [body, sig] = value.split(".");
  if (!body || !sig) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as Payload;
    if (payload.rid !== resourceId) return null; // cookie is scoped to one resource
    if (typeof payload.sid !== "string" || typeof payload.exp !== "number") return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_MAX_AGE_SECONDS,
};

// Returns the signup id if the request carries a valid cookie AND the signup is
// still Active in the sheet; otherwise null.
export async function getAuthorizedSignup(resource: ResourceConfig): Promise<string | null> {
  const jar = await cookies();
  const payload = readSessionValue(jar.get(cookieName(resource.id))?.value, resource.id);
  if (!payload) return null;
  try {
    const ok = await validateSession(resource.id, payload.sid);
    return ok ? payload.sid : null;
  } catch {
    return null; // fail closed
  }
}
