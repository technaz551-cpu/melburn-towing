"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import {
  DetailModal,
  bookingDisplayName,
  formatDate,
  quoteDisplayName,
} from "@/components/admin/adminShared";

const SLATE = "#8A9BB0";

const STAT_CARDS = [
  {
    key: "totalQuotes",
    label: "Total Quotes",
    iconPath:
      "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    accent: "from-navy/[0.06] to-[#8A9BB0]/10",
  },
  {
    key: "totalBookings",
    label: "Total Bookings",
    iconPath:
      "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z",
    accent: "from-[#8A9BB0]/12 to-white",
  },
  {
    key: "newQueries",
    label: "New Queries",
    iconPath:
      "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
    accent: "from-white to-navy/[0.07]",
  },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalQuotes: 0,
    totalBookings: 0,
    newQueries: 0,
  });
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewItem, setViewItem] = useState(null);
  const [viewKind, setViewKind] = useState("quotes");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, quotesRes, bookingsRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/quotes"),
        fetch("/api/admin/bookings"),
      ]);
      if (statsRes.ok) {
        const data = await statsRes.json();
        setStats({
          totalQuotes: data.totalQuotes ?? 0,
          totalBookings: data.totalBookings ?? 0,
          newQueries: data.newQueries ?? 0,
        });
      }

      const quotes = quotesRes.ok
        ? ((await quotesRes.json()).items ?? [])
        : [];
      const bookings = bookingsRes.ok
        ? ((await bookingsRes.json()).items ?? [])
        : [];

      const merged = [
        ...quotes.map((item) => ({
          kind: "quotes",
          item,
          createdAt: item.createdAt,
        })),
        ...bookings.map((item) => ({
          kind: "bookings",
          item,
          createdAt: item.createdAt,
        })),
      ];
      merged.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );
      setLatest(merged.slice(0, 5));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function openView(kind, item) {
    setViewKind(kind);
    setViewItem(item);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 lg:space-y-10">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
        {STAT_CARDS.map((card, index) => (
          <Reveal key={card.key} delayMs={index * 90}>
            <DashboardStatCard
              label={card.label}
              value={stats[card.key]}
              iconPath={card.iconPath}
              accent={card.accent}
              loading={loading}
            />
          </Reveal>
        ))}
      </div>

      <Reveal delayMs={220}>
        <section className="overflow-hidden rounded-2xl border border-[#8A9BB0]/20 bg-white shadow-[0_4px_24px_-6px_rgba(11,31,58,0.12)] transition-shadow duration-500 hover:shadow-[0_8px_32px_-8px_rgba(11,31,58,0.16)] motion-reduce:transition-none">
          <div className="border-b border-[#8A9BB0]/15 bg-gradient-to-r from-white via-white to-[#8A9BB0]/8 px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-navy sm:text-xl">
                  Latest queries
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">
                  Newest five requests across quotes and bookings.
                </p>
              </div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: SLATE }}
              >
                Live submissions
              </p>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#8A9BB0]/10 bg-white">
                    <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Type
                    </th>
                    <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Name
                    </th>
                    <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Phone
                    </th>
                    <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Status
                    </th>
                    <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Received
                    </th>
                    <th className="px-6 py-3.5 text-right text-xs font-bold uppercase tracking-wide text-navy/75">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#8A9BB0]/10">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-14 text-center text-sm text-slate-500"
                      >
                        Loading…
                      </td>
                    </tr>
                  ) : latest.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-14 text-center text-sm text-slate-500"
                      >
                        No queries yet.
                      </td>
                    </tr>
                  ) : (
                    latest.map(({ kind, item }, index) => (
                      <Reveal
                        key={`${kind}-${item.id}`}
                        delayMs={80 + index * 50}
                        as="tr"
                        className="text-slate-700 transition-colors duration-300 hover:bg-[#8A9BB0]/6"
                      >
                        <QueryTableRow
                          kind={kind}
                          item={item}
                          onView={() => openView(kind, item)}
                        />
                      </Reveal>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="divide-y divide-[#8A9BB0]/10 md:hidden">
            {loading ? (
              <p className="px-5 py-12 text-center text-sm text-slate-500">
                Loading…
              </p>
            ) : latest.length === 0 ? (
              <p className="px-5 py-12 text-center text-sm text-slate-500">
                No queries yet.
              </p>
            ) : (
              latest.map(({ kind, item }, index) => (
                <Reveal key={`${kind}-${item.id}`} delayMs={80 + index * 50}>
                  <QueryMobileCard
                    kind={kind}
                    item={item}
                    onView={() => openView(kind, item)}
                  />
                </Reveal>
              ))
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#8A9BB0]/10 bg-[#8A9BB0]/5 px-5 py-4 sm:px-7">
            <Link
              href="/admin/quotes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors duration-300 hover:text-[#8A9BB0]"
            >
              View all quotes
              <span
                className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              >
                →
              </span>
            </Link>
            <Link
              href="/admin/bookings"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors duration-300 hover:text-[#8A9BB0]"
            >
              View all bookings
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </Reveal>

      {viewItem ? (
        <DetailModal
          kind={viewKind}
          item={viewItem}
          onClose={() => setViewItem(null)}
        />
      ) : null}
    </div>
  );
}

function DashboardStatCard({ label, value, iconPath, accent, loading }) {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl border border-[#8A9BB0]/20 bg-white p-5 shadow-[0_4px_20px_-6px_rgba(11,31,58,0.14)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#8A9BB0]/35 hover:shadow-[0_12px_28px_-8px_rgba(11,31,58,0.18)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent} opacity-100 transition-opacity duration-500 group-hover:opacity-100`}
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-navy transition-transform duration-500 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 sm:text-[2rem] sm:leading-none">
            {loading ? "—" : value}
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8A9BB0]/30 bg-white text-navy shadow-[0_2px_8px_-2px_rgba(11,31,58,0.12)] transition-all duration-500 group-hover:scale-105 group-hover:border-navy/20 group-hover:bg-navy group-hover:text-white motion-reduce:group-hover:scale-100">
          <StatIcon path={iconPath} />
        </span>
      </div>
    </div>
  );
}

function StatIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

function QueryTableRow({ kind, item, onView }) {
  const name =
    kind === "quotes" ? quoteDisplayName(item) : bookingDisplayName(item);

  return (
    <>
      <td className="px-6 py-4">
        <TypePill kind={kind} />
      </td>
      <td className="max-w-[11rem] truncate px-4 py-4 font-semibold text-navy">
        {name}
      </td>
      <td className="whitespace-nowrap px-4 py-4 text-slate-600">{item.phone}</td>
      <td className="px-4 py-4">
        <DashboardStatusBadge status={item.status} />
      </td>
      <td className="whitespace-nowrap px-4 py-4 text-slate-600">
        {formatDate(item.createdAt)}
      </td>
      <td className="px-6 py-4 text-right">
        <button
          type="button"
          onClick={onView}
          className="rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-dark hover:shadow-md motion-reduce:hover:translate-y-0"
        >
          View
        </button>
      </td>
    </>
  );
}

function QueryMobileCard({ kind, item, onView }) {
  const name =
    kind === "quotes" ? quoteDisplayName(item) : bookingDisplayName(item);

  return (
    <article className="space-y-3 px-5 py-4 transition-colors duration-300 hover:bg-[#8A9BB0]/6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <TypePill kind={kind} />
          <p className="mt-2 truncate text-base font-semibold text-navy">{name}</p>
        </div>
        <DashboardStatusBadge status={item.status} />
      </div>
      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[#8A9BB0]">
            Phone
          </dt>
          <dd className="mt-0.5 text-slate-700">{item.phone}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[#8A9BB0]">
            Received
          </dt>
          <dd className="mt-0.5 text-slate-700">{formatDate(item.createdAt)}</dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={onView}
        className="w-full rounded-lg border border-[#8A9BB0]/35 bg-white py-2.5 text-sm font-semibold text-navy shadow-sm transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white hover:shadow-md"
      >
        View details
      </button>
    </article>
  );
}

function TypePill({ kind }) {
  const isQuote = kind === "quotes";
  return (
    <span
      className={
        isQuote
          ? "inline-flex rounded-full bg-navy px-2.5 py-1 text-xs font-semibold text-white"
          : "inline-flex rounded-full bg-[#8A9BB0]/25 px-2.5 py-1 text-xs font-semibold text-navy"
      }
    >
      {isQuote ? "Quote" : "Booking"}
    </span>
  );
}

function DashboardStatusBadge({ status }) {
  const label = status || "New";
  let styles = "bg-white border border-[#8A9BB0]/25 text-navy";
  if (label === "New") styles = "bg-navy/10 text-navy";
  if (label === "Contacted") styles = "bg-[#8A9BB0]/20 text-navy";
  if (label === "Done") styles = "bg-navy text-white";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles}`}
    >
      {label}
    </span>
  );
}