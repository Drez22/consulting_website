import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getResource } from "@/lib/resources/config";
import { recordAccess } from "@/lib/resources/apps-script";
import { cookieName, readSessionValue } from "@/lib/resources/session";
import { getClientIp, isSameOrigin, readJson } from "@/lib/resources/request";
import { rateLimit } from "@/lib/resources/rate-limit";

export const dynamic = "force-dynamic";

// Called by a small script on the protected toolkit page once a real browser has
// loaded it. Link scanners that only fetch the emailed URL never run this, so
// they do not count as a visit. Authorized by the signed session cookie.
export async function POST(req: Request) {
  const headers = { "Cache-Control": "no-store" };
  if (!isSameOrigin(req)) return new NextResponse(null, { status: 403, headers });

  const body = await readJson(req);
  const resource = getResource(body?.resourceId);
  if (!resource) return new NextResponse(null, { status: 400, headers });

  if (!rateLimit(`record:${getClientIp(req)}`, 20, 10 * 60_000)) return new NextResponse(null, { status: 429, headers });

  const jar = await cookies();
  const session = readSessionValue(jar.get(cookieName(resource.id))?.value, resource.id);
  if (!session) return new NextResponse(null, { status: 401, headers });

  try {
    await recordAccess(resource.id, session.sid); // Apps Script re-checks the row is Active
  } catch {
    return new NextResponse(null, { status: 502, headers });
  }
  return new NextResponse(null, { status: 204, headers });
}
