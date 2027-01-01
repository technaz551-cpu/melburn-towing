/**
 * Shared helpers for public POST APIs (quotes, bookings).
 */

const DEFAULT_RATE_WINDOW_MS = 60_000;
const DEFAULT_RATE_MAX = 15;

const buckets = new Map();

function pruneBuckets(now) {
  if (buckets.size < 500) {
    return;
  }
  for (const [key, entry] of buckets) {
    if (now > entry.reset) {
      buckets.delete(key);
    }
  }
}

export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

/**
 * Simple fixed-window rate limit (per IP). Suitable for a single Node instance;
 * for multi-region serverless, add edge/WAF rate limiting in your host.
 */
export function isRateLimited(
  request,
  { windowMs = DEFAULT_RATE_WINDOW_MS, max = DEFAULT_RATE_MAX } = {},
) {
  const key = getClientIp(request);
  const now = Date.now();
  pruneBuckets(now);

  let entry = buckets.get(key);
  if (!entry || now > entry.reset) {
    entry = { count: 0, reset: now + windowMs };
    buckets.set(key, entry);
  }

  entry.count += 1;
  return entry.count > max;
}

export function clampString(value, maxLength) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    return "";
  }
  return trimmed.length > maxLength ? trimmed.slice(0, maxLength) : trimmed;
}

export const FIELD_LIMITS = {
  short: 120,
  medium: 280,
  long: 2000,
  email: 254,
};