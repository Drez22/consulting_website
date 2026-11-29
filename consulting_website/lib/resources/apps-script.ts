import "server-only";
import { env } from "./env";

// Thin client for the Google Apps Script web app. Called only from server code.
// The shared secret is sent in the POST body (Apps Script cannot read custom
// headers). Payloads can contain the emailed access link, so they are never
// logged here.

type Json = Record<string, unknown>;

export class AppsScriptError extends Error {}

async function call(op: string, payload: Json): Promise<Json> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    const res = await fetch(env.appsScriptEndpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // avoids a CORS-style preflight
      body: JSON.stringify({ ...payload, op, secret: env.appsScriptSecret }),
      redirect: "follow", // Apps Script answers POSTs with a redirect to the result
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) throw new AppsScriptError(`Apps Script HTTP ${res.status}`);
    const data = (await res.json()) as Json;
    if (!data || typeof data !== "object") throw new AppsScriptError("Bad Apps Script response");
    return data;
  } catch (err) {
    if (err instanceof AppsScriptError) throw err;
    throw new AppsScriptError("Apps Script request failed");
  } finally {
    clearTimeout(timer);
  }
}

export type MailPayload = {
  subject: string;
  html: string;
  text: string;
};

export type SendResult = "sent" | "existing" | "send_failed" | "rate_limited" | "noop" | "error";

type SendArgs = {
  email: string;
  resourceId: string;
  tokenHash: string;
  accessUrl: string;
  mail: MailPayload;
  ipHash: string;
};

function toSendResult(data: Json): SendResult {
  const s = data.status;
  if (data.ok === true && (s === "sent" || s === "existing" || s === "noop")) return s;
  if (s === "send_failed" || s === "rate_limited") return s;
  return "error";
}

export async function createSignup(a: SendArgs): Promise<SendResult> {
  return toSendResult(await call("createSignup", a));
}

export async function resendLink(a: SendArgs): Promise<SendResult> {
  return toSendResult(await call("resendLink", a));
}

// Returns the opaque signup id when the token hash matches an Active signup.
export async function validateToken(resourceId: string, tokenHash: string): Promise<string | null> {
  const data = await call("validateToken", { resourceId, tokenHash });
  return data.ok === true && data.authorized === true && typeof data.signupId === "string"
    ? data.signupId
    : null;
}

export async function validateSession(resourceId: string, signupId: string): Promise<boolean> {
  const data = await call("validateSession", { resourceId, signupId });
  return data.ok === true && data.authorized === true;
}

export async function recordAccess(resourceId: string, signupId: string): Promise<void> {
  await call("recordAccess", { resourceId, signupId });
}
