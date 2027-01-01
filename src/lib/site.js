/** Canonical public site URL (no trailing slash). Set in production for SEO metadata. */
export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return null;
  }
  try {
    const url = new URL(raw);
    return url.origin;
  } catch {
    return null;
  }
}