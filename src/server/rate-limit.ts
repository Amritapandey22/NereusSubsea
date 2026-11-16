import "server-only";

// Small in-memory limiter: at most `limit` hits per `windowMs` for each key (an IP address). It lives in this server
// process, which suits a single Node server; behind several instances, use a shared store instead.
const hits = new Map<string, number[]>();

export function allowRequest(key: string, limit = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((at) => now - at < windowMs);
  const allowed = recent.length < limit;
  if (allowed) recent.push(now);
  hits.set(key, recent);
  // Forget idle addresses so the map cannot grow without bound.
  if (hits.size > 5000) for (const [k, times] of hits) if (times.every((at) => now - at >= windowMs)) hits.delete(k);
  return allowed;
}
