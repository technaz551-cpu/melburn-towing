import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, verifyAdminToken } from "@/lib/auth";

export const ADMIN_STATUS_OPTIONS = ["New", "Contacted", "Done"];

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return { ok: false, status: 401 };
  }

  try {
    await verifyAdminToken(token);
    return { ok: true };
  } catch {
    return { ok: false, status: 401 };
  }
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function isValidAdminStatus(status) {
  return ADMIN_STATUS_OPTIONS.includes(status);
}