import { isIP } from "node:net";

const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_TRACKED_IPS = 10_000;
const requestsByIp = new Map<string, number[]>();

function unavailable(message: string): Response {
  console.error(message);
  return Response.json(
    { success: false, error: "Service is temporarily unavailable" },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}

export function rateLimitIp(request: Request): Response | null {
  if (process.env.NODE_ENV === "development") {
    return null;
  }

  const cloudflareIp = process.env.CLOUDFLARE_PROXIED === "true"
    ? request.headers.get("cf-connecting-ip")
    : null;
  const forwardedIp = process.env.PROXY_IP_TRUSTED === "true"
    ? request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim()
    : null;
  const clientIp = cloudflareIp ?? forwardedIp;
  const ipVersion = clientIp ? isIP(clientIp) : 0;
  if (!clientIp || !ipVersion) {
    return unavailable("Request is missing a valid trusted client IP.");
  }

  const ip = ipVersion === 6
    ? new URL(`http://[${clientIp}]/`).hostname
    : clientIp;
  const now = Date.now();
  const cutoff = now - WINDOW_MS;

  for (const [key, timestamps] of requestsByIp) {
    if (timestamps[timestamps.length - 1] > cutoff) break;
    requestsByIp.delete(key);
  }

  const timestamps = (requestsByIp.get(ip) ?? []).filter((time) => time > cutoff);
  if (timestamps.length >= LIMIT) {
    const retryAfter = Math.max(1, Math.ceil((timestamps[0] + WINDOW_MS - now) / 1000));
    return Response.json(
      { success: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter), "Cache-Control": "no-store" } },
    );
  }

  if (!requestsByIp.has(ip) && requestsByIp.size >= MAX_TRACKED_IPS) {
    return unavailable("Rate limiter is at capacity.");
  }

  timestamps.push(now);
  requestsByIp.delete(ip);
  requestsByIp.set(ip, timestamps);
  return null;
}
