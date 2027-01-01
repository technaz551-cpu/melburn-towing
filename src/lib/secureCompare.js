import { timingSafeEqual } from "crypto";

/** Constant-time string comparison to reduce credential timing leaks. */
export function secureCompare(a, b) {
  const left = Buffer.from(String(a), "utf8");
  const right = Buffer.from(String(b), "utf8");

  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }

  return timingSafeEqual(left, right);
}