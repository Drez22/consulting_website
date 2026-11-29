import "server-only";
import { env } from "./env";
import { createSignup, resendLink, type SendResult } from "./apps-script";
import { renderAccessEmail } from "./email";
import { generateToken, hashToken } from "./token";
import type { ResourceConfig } from "./config";

// The single place that issues an access link. It does not care why access is
// being granted: a free signup calls it today, and a future payment webhook
// could call it after a successful purchase. The raw token is placed in the
// emailed URL only and is never returned to callers.

export function buildAccessUrl(resource: ResourceConfig, token: string): string {
  const u = new URL("/resources/access", env.siteUrl);
  u.searchParams.set("resource", resource.id);
  u.searchParams.set("token", token);
  return u.toString();
}

type Args = { resource: ResourceConfig; email: string; ipHash: string };

async function issue(mode: "signup" | "resend", { resource, email, ipHash }: Args): Promise<SendResult> {
  const token = generateToken();
  const accessUrl = buildAccessUrl(resource, token);
  const args = {
    email,
    resourceId: resource.id,
    tokenHash: hashToken(token),
    accessUrl,
    mail: renderAccessEmail(resource.emailSubject, accessUrl),
    ipHash,
  };
  return mode === "signup" ? createSignup(args) : resendLink(args);
}

export const grantAccessLink = (args: Args) => issue("signup", args);
export const replaceAccessLink = (args: Args) => issue("resend", args);
