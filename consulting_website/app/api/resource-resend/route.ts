import { NextResponse } from "next/server";
import { getResource } from "@/lib/resources/config";
import { replaceAccessLink } from "@/lib/resources/access";
import { getClientIp, hashIp, isSameOrigin, normalizeEmail, readJson } from "@/lib/resources/request";
import { rateLimit } from "@/lib/resources/rate-limit";

export const dynamic = "force-dynamic";

// Always answers with the same generic body (when the request is well formed),
// so the response never reveals whether an email has a signup. The replacement
// token is only ever delivered by email.
const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
const GENERIC = { status: "requested" };

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return json({ status: "error" }, 403);

  const body = await readJson(req);
  if (!body) return json({ status: "invalid" }, 400);
  if (typeof body.website === "string" && body.website.trim() !== "") return json(GENERIC);

  const resource = getResource(body.resourceId);
  const email = normalizeEmail(body.email);
  if (!resource || !email) return json({ status: "invalid" }, 400);

  const ip = getClientIp(req);
  if (!rateLimit(`resend:${ip}`, 3, 10 * 60_000) || !rateLimit(`resend-email:${resource.id}:${email}`, 2, 60 * 60_000)) {
    return json({ status: "rate_limited" }, 429);
  }

  try {
    await replaceAccessLink({ resource, email, ipHash: hashIp(ip) });
  } catch {
    // Swallow: failures must not change the response shape.
  }
  return json(GENERIC);
}
