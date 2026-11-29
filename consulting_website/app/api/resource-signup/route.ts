import { NextResponse } from "next/server";
import { getResource } from "@/lib/resources/config";
import { grantAccessLink } from "@/lib/resources/access";
import { getClientIp, hashIp, isSameOrigin, normalizeEmail, readJson } from "@/lib/resources/request";
import { rateLimit } from "@/lib/resources/rate-limit";

export const dynamic = "force-dynamic";

// Responses never include the access token. The browser only learns whether
// the email was sent, a signup already existed (generic), or something failed.
const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return json({ status: "error" }, 403);

  const body = await readJson(req);
  if (!body) return json({ status: "invalid" }, 400);

  // Honeypot: real users never see or fill this field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ status: "sent" });

  const resource = getResource(body.resourceId);
  const email = normalizeEmail(body.email);
  if (!resource || !email) return json({ status: "invalid" }, 400);

  const ip = getClientIp(req);
  if (!rateLimit(`signup:${ip}`, 5, 10 * 60_000)) return json({ status: "rate_limited" }, 429);

  try {
    const result = await grantAccessLink({ resource, email, ipHash: hashIp(ip) });
    switch (result) {
      case "sent":
        return json({ status: "sent" });
      case "existing":
        return json({ status: "existing" });
      case "rate_limited":
        return json({ status: "rate_limited" }, 429);
      default:
        return json({ status: "send_failed" }, 502);
    }
  } catch {
    return json({ status: "send_failed" }, 502);
  }
}
