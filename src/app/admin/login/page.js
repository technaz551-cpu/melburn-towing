"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { INVALID_LOGIN_MESSAGE } from "@/lib/authMessages";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.status === 401) {
        setError(INVALID_LOGIN_MESSAGE);
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        setError("Unable to sign in right now. Please try again.");
        return;
      }

      if (!data.ok) {
        setError(INVALID_LOGIN_MESSAGE);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-full flex-1 items-center justify-center px-4 py-12">
      <main className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy">
          Admin login
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Sign in with your admin email and password.
        </p>

        <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-semibold text-navy">Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-slate-200 px-3 py-2.5 text-base text-slate-700 outline-none focus:ring-2 focus:ring-navy/20 sm:text-sm"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-navy">Password</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-slate-200 px-3 py-2.5 text-base text-slate-700 outline-none focus:ring-2 focus:ring-navy/20 sm:text-sm"
            />
          </label>

          {error ? (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-md bg-navy text-sm font-semibold text-white transition-colors hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </main>
    </div>
  );
}