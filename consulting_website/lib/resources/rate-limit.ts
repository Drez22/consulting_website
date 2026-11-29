import "server-only";

// Best-effort, per-instance limiter. On serverless hosting each instance has its
// own memory, so this only blunts bursts. The durable limits (per-IP-hash,
// per-email cooldown, daily mail quota guard) live in the Apps Script, which is
// shared by every instance.

const hits = new Map<string, number[]>();

export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return true;
}
