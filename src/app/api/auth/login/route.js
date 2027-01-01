import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  signAdminToken,
} from "@/lib/auth";
import { INVALID_LOGIN_MESSAGE } from "@/lib/authMessages";
import { isRateLimited } from "@/lib/publicApi";
import { secureCompare } from "@/lib/secureCompare";

export async function POST(request) {
  try {
    if (
      isRateLimited(request, { windowMs: 60_000, max: 20 })
    ) {
      return NextResponse.json(
        { ok: false, error: "Too many sign-in attempts. Please try again later." },
        { status: 429 },
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;

    if (!adminEmail || !adminPassword || !jwtSecret) {
      return NextResponse.json(
        { ok: false, error: "Unable to sign in right now. Please try again." },
        { status: 503 },
      );
    }

    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { ok: false, error: INVALID_LOGIN_MESSAGE },
        { status: 401 },
      );
    }

    if (
      !secureCompare(email, adminEmail) ||
      !secureCompare(password, adminPassword)
    ) {
      return NextResponse.json(
        { ok: false, error: INVALID_LOGIN_MESSAGE },
        { status: 401 },
      );
    }

    const token = await signAdminToken(email);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to sign in right now. Please try again." },
      { status: 500 },
    );
  }
}