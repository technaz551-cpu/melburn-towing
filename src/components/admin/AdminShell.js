"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const NAV = [
  {
    href: "/admin",
    label: "Dashboard",
    match: (path) => path === "/admin",
    icon: "M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  },
  {
    href: "/admin/quotes",
    label: "Quotes",
    match: (path) => path.startsWith("/admin/quotes"),
    icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  },
  {
    href: "/admin/bookings",
    label: "Bookings",
    match: (path) => path.startsWith("/admin/bookings"),
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z",
  },
];

const PAGE_META = {
  "/admin": {
    title: "Dashboard",
    subtitle: "Overview of quotes, bookings, and recent queries",
  },
  "/admin/quotes": {
    title: "Quotes",
    subtitle: "Review and manage quote requests",
  },
  "/admin/bookings": {
    title: "Bookings",
    subtitle: "Review and manage booking requests",
  },
};

function pageMeta(pathname) {
  if (PAGE_META[pathname]) return PAGE_META[pathname];
  return { title: "Admin", subtitle: "Melbourne Towing" };
}

function NavIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const page = pageMeta(pathname);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const sidebar = (
    <>
      <div className="border-b border-slate-200/80 px-5 py-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#8A9BAE] uppercase">
          Melbourne Towing
        </p>
        <p className="mt-1 text-lg font-extrabold text-navy">Admin</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        {NAV.map((item) => {
          const isActive = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileNavOpen(false)}
              className={
                isActive
                  ? "flex w-full items-center gap-2 rounded-lg bg-navy px-3 py-2.5 text-sm font-semibold text-white shadow-sm"
                  : "flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-navy transition hover:bg-navy/10"
              }
            >
              <NavIcon path={item.icon} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <div className="flex min-h-0 flex-1 bg-slate-100">
      <aside className="sticky top-0 hidden h-full min-h-0 w-64 shrink-0 flex-col border-r border-slate-200/80 bg-slate-50 lg:flex">
        {sidebar}
      </aside>

      {mobileNavOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-[55] bg-navy/40 lg:hidden"
          aria-label="Close navigation menu"
          onClick={() => setMobileNavOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-[56] flex w-64 flex-col border-r border-slate-200/80 bg-slate-50 shadow-xl transition-transform duration-300 lg:hidden ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebar}
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-50 flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 py-4 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-navy lg:hidden"
              aria-expanded={mobileNavOpen}
              aria-label="Open navigation menu"
              onClick={() => setMobileNavOpen(true)}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-extrabold text-navy sm:text-xl">
                {page.title}
              </h1>
              <p className="truncate text-sm text-slate-600">{page.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white disabled:opacity-60"
          >
            {loggingOut ? "Logging out…" : "Logout"}
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}