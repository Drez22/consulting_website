import { NextRequest, NextResponse } from "next/server";
import { getResource } from "@/lib/resources/config";
import { validateToken } from "@/lib/resources/apps-script";
import { env } from "@/lib/resources/env";
import { cookieName, createSessionValue, sessionCookieOptions } from "@/lib/resources/session";
import { hashToken, looksLikeToken } from "@/lib/resources/token";

export const dynamic = "force-dynamic";

// Exchanges the emailed link (?resource=…&token=…) for a signed session cookie,
// then redirects to the clean toolkit URL. Nothing is rendered here, so the
// token never appears in a page, and the response is uncacheable, unindexed and
// sends no referrer.
function redirectTo(path: string) {
  const res = NextResponse.redirect(new URL(path, env.siteUrl), 303);
  res.headers.set("Cache-Control", "private, no-store, max-age=0");
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return res;
}

export async function GET(req: NextRequest) {
  const resource = getResource(req.nextUrl.searchParams.get("resource"));
  const token = req.nextUrl.searchParams.get("token");

  // Unknown resource: nowhere meaningful to send them but the hub.
  if (!resource) return redirectTo("/ai-outside-the-9-to-5");
  if (!looksLikeToken(token)) return redirectTo(`${resource.landingUrl}?access=invalid`);

  let signupId: string | null;
  try {
    signupId = await validateToken(resource.id, hashToken(token));
  } catch {
    return redirectTo(`${resource.landingUrl}?access=error`);
  }
  if (!signupId) return redirectTo(`${resource.landingUrl}?access=invalid`);

  const res = redirectTo(resource.toolkitUrl);
  res.cookies.set(cookieName(resource.id), createSessionValue(resource.id, signupId), sessionCookieOptions);
  return res;
}
