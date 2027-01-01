"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import {
  ConfirmModal,
  DetailModal,
  STATUS_OPTIONS,
  displayNameForKind,
  formatDate,
} from "@/components/admin/adminShared";

const FILTER_OPTIONS = ["All", ...STATUS_OPTIONS];
const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

const quotesToolbarControlClass =
  "rounded-lg border border-[#8A9BB0]/30 bg-white text-sm font-medium text-navy shadow-sm outline-none transition-all duration-300 focus:border-navy/40 focus:ring-2 focus:ring-[#8A9BB0]/25";

export default function AdminRecordsPage({ kind, enhancedLayout = false }) {
  const label = kind === "quotes" ? "quote" : "booking";
  const apiBase =
    kind === "quotes" ? "/api/admin/quotes" : "/api/admin/bookings";

  const [search, setSearch] = useState("");
  const [searchDebounced, setSearchDebounced] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewItem, setViewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSearchDebounced(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const url = searchDebounced
        ? `${apiBase}?search=${encodeURIComponent(searchDebounced)}`
        : apiBase;
      const res = await fetch(url);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load records.");
        setItems([]);
        return;
      }
      setItems(data.items || []);
    } catch {
      setError("Could not load records.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [apiBase, searchDebounced]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const filteredItems = useMemo(() => {
    if (statusFilter === "All") return items;
    return items.filter((row) => (row.status || "New") === statusFilter);
  }, [items, statusFilter]);

  async function handleStatusChange(id, status) {
    setActionLoading(true);
    try {
      const res = await fetch(`${apiBase}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) return;
      const data = await res.json();
      setItems((prev) =>
        prev.map((row) => (row.id === id ? data.item : row)),
      );
      if (viewItem?.id === id) {
        setViewItem(data.item);
      }
    } finally {
      setActionLoading(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      const res = await fetch(`${apiBase}/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) return;
      setItems((prev) => prev.filter((row) => row.id !== deleteTarget.id));
      if (viewItem?.id === deleteTarget.id) {
        setViewItem(null);
      }
      setDeleteTarget(null);
    } finally {
      setActionLoading(false);
    }
  }

  const serviceLabel = (item) =>
    kind === "quotes" ? item.service : item.serviceType;

  if (enhancedLayout) {
    return (
      <>
        <QuotesEnhancedLayout
          label={label}
          kind={kind}
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          error={error}
          loading={loading}
          filteredItems={filteredItems}
          actionLoading={actionLoading}
          onStatusChange={handleStatusChange}
          onView={setViewItem}
          onDeleteTarget={setDeleteTarget}
          serviceLabel={serviceLabel}
        />

        {viewItem ? (
          <DetailModal
            kind={kind}
            item={viewItem}
            onClose={() => setViewItem(null)}
          />
        ) : null}

        {deleteTarget ? (
          <ConfirmModal
            title={`Delete ${label}?`}
            message={`This will permanently delete the ${label} for ${deleteTarget.name}. This action cannot be undone.`}
            confirmLabel="Delete"
            loading={actionLoading}
            onCancel={() => setDeleteTarget(null)}
            onConfirm={confirmDelete}
          />
        ) : null}
      </>
    );
  }

  return (
    <>
      <Module className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-200/80 p-4 sm:flex-row sm:flex-wrap sm:items-center sm:p-6">
          <label className="min-w-0 flex-1 sm:max-w-xs">
            <span className="sr-only">Search by name or phone</span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or phone…"
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-navy/20"
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-navy">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:ring-2 focus:ring-navy/20"
            >
              {FILTER_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        {error ? (
          <p className="px-6 py-4 text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50 text-navy">
                <th className="px-4 py-3 font-semibold sm:px-6">Received</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold sm:px-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    Loading…
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    No {label}s found.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100 text-slate-700 last:border-0"
                  >
                    <td className="whitespace-nowrap px-4 py-3 sm:px-6">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="max-w-[10rem] truncate px-4 py-3 font-medium text-navy">
                      {displayNameForKind(kind, item)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {item.phone}
                    </td>
                    <td className="max-w-[12rem] truncate px-4 py-3">
                      {serviceLabel(item)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={item.status || "New"}
                        disabled={actionLoading}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-navy outline-none focus:ring-2 focus:ring-navy/20 disabled:opacity-60"
                        aria-label={`Status for ${displayNameForKind(kind, item)}`}
                      >
                        {STATUS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 sm:px-6">
                      <span className="inline-flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setViewItem(item)}
                          className="rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-dark"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              id: item.id,
                              name: displayNameForKind(kind, item),
                            })
                          }
                          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Module>

      {viewItem ? (
        <DetailModal
          kind={kind}
          item={viewItem}
          onClose={() => setViewItem(null)}
        />
      ) : null}

      {deleteTarget ? (
        <ConfirmModal
          title={`Delete ${label}?`}
          message={`This will permanently delete the ${label} for ${deleteTarget.name}. This action cannot be undone.`}
          confirmLabel="Delete"
          loading={actionLoading}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      ) : null}
    </>
  );
}

function QuotesEnhancedLayout({
  label,
  kind,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  error,
  loading,
  filteredItems,
  actionLoading,
  onStatusChange,
  onView,
  onDeleteTarget,
  serviceLabel,
}) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter, pageSize, totalItems]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const visibleItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredItems.slice(start, start + pageSize);
  }, [filteredItems, page, pageSize]);

  const rangeStart = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const rangeEnd = Math.min(page * pageSize, totalItems);

  const pageCrumb = kind === "quotes" ? "Quotes" : "Bookings";

  return (
    <div className="mx-auto max-w-6xl">
      <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5">
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          <li>
            <Link
              href="/admin"
              className="font-medium text-[#8A9BB0] transition-colors hover:text-navy"
            >
              Dashboard
            </Link>
          </li>
          <li className="text-[#8A9BB0]" aria-hidden>
            /
          </li>
          <li className="font-semibold text-navy" aria-current="page">
            {pageCrumb}
          </li>
        </ol>
      </nav>
      <Reveal>
        <Module className="overflow-hidden rounded-2xl border border-[#8A9BB0]/20 bg-white shadow-[0_4px_24px_-6px_rgba(11,31,58,0.12)] transition-shadow duration-500 hover:shadow-[0_8px_32px_-8px_rgba(11,31,58,0.14)] motion-reduce:transition-none">
          <div className="border-b border-[#8A9BB0]/15 bg-gradient-to-r from-white to-[#8A9BB0]/6 px-5 py-4 sm:px-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-4 sm:gap-y-3">
              <label className="flex shrink-0 items-center gap-2 text-sm text-slate-600">
                <span className="whitespace-nowrap">Show</span>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className={`${quotesToolbarControlClass} px-2.5 py-2`}
                  aria-label="Entries per page"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                <span className="whitespace-nowrap">entries</span>
              </label>

              <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-1 sm:flex-row sm:flex-nowrap sm:items-center sm:justify-end sm:gap-3 sm:w-auto">
                <label className="flex w-full items-center gap-2 text-sm sm:w-auto sm:shrink-0">
                  <span className="whitespace-nowrap font-semibold text-navy">
                    Status filter
                  </span>
                  <select
                    value={statusFilter}
                    onChange={(e) => onStatusFilterChange(e.target.value)}
                    className={`min-w-0 flex-1 px-3 py-2.5 sm:flex-initial ${quotesToolbarControlClass}`}
                    aria-label="Filter by status"
                  >
                    {FILTER_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="relative w-full sm:min-w-[12rem] sm:max-w-[220px] sm:flex-initial">
                  <span className="sr-only">Search by name or phone</span>
                  <SearchIcon className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#8A9BB0]" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search name or phone…"
                    className={`w-full py-2.5 pr-3 pl-10 ${quotesToolbarControlClass}`}
                  />
                </label>
              </div>
            </div>
          </div>

          {error ? (
            <p className="px-6 py-4 text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : null}

          <div className="hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#8A9BB0]/10 bg-white">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Received
                    </th>
                    <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Name
                    </th>
                    <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Phone
                    </th>
                    <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Service
                    </th>
                    <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-navy/75">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wide text-navy/75">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#8A9BB0]/10">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-14 text-center text-slate-500"
                      >
                        Loading…
                      </td>
                    </tr>
                  ) : totalItems === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-14 text-center text-slate-500"
                      >
                        No {label}s found.
                      </td>
                    </tr>
                  ) : (
                    visibleItems.map((item, index) => (
                      <Reveal
                        key={item.id}
                        as="tr"
                        delayMs={60 + index * 40}
                        className="text-slate-700 transition-colors duration-300 hover:bg-[#8A9BB0]/6"
                      >
                        <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                          {formatDate(item.createdAt)}
                        </td>
                        <td className="max-w-[11rem] truncate px-4 py-4 font-semibold text-navy">
                          {displayNameForKind(kind, item)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          {item.phone}
                        </td>
                        <td className="max-w-[14rem] truncate px-4 py-4 text-slate-600">
                          {serviceLabel(item)}
                        </td>
                        <td className="px-4 py-4">
                          <StatusSelect
                            value={item.status || "New"}
                            disabled={actionLoading}
                            onChange={(status) =>
                              onStatusChange(item.id, status)
                            }
                            name={displayNameForKind(kind, item)}
                          />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <RowActions
                            onView={() => onView(item)}
                            onDelete={() =>
                              onDeleteTarget({
                                id: item.id,
                                name: displayNameForKind(kind, item),
                              })
                            }
                          />
                        </td>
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
            ) : totalItems === 0 ? (
              <p className="px-5 py-12 text-center text-sm text-slate-500">
                No {label}s found.
              </p>
            ) : (
              visibleItems.map((item, index) => (
                <Reveal key={item.id} delayMs={60 + index * 40}>
                  <article className="space-y-3 px-5 py-5 transition-colors duration-300 hover:bg-[#8A9BB0]/6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-[#8A9BB0]">
                          {formatDate(item.createdAt)}
                        </p>
                        <p className="mt-1 truncate text-base font-semibold text-navy">
                          {displayNameForKind(kind, item)}
                        </p>
                      </div>
                      <QuoteStatusBadge status={item.status} />
                    </div>
                    <dl className="grid gap-2 text-sm">
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-[#8A9BB0]">
                          Phone
                        </dt>
                        <dd className="text-slate-700">{item.phone}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-[#8A9BB0]">
                          Service
                        </dt>
                        <dd className="text-slate-700">{serviceLabel(item)}</dd>
                      </div>
                    </dl>
                    <StatusSelect
                      value={item.status || "New"}
                      disabled={actionLoading}
                      onChange={(status) => onStatusChange(item.id, status)}
                      name={displayNameForKind(kind, item)}
                      fullWidth
                    />
                    <RowActions
                      fullWidth
                      onView={() => onView(item)}
                      onDelete={() =>
                        onDeleteTarget({
                          id: item.id,
                          name: displayNameForKind(kind, item),
                        })
                      }
                    />
                  </article>
                </Reveal>
              ))
            )}
          </div>

          {!loading && totalItems > 0 ? (
            <QuotesPaginationFooter
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              totalItems={totalItems}
              totalPages={totalPages}
              page={page}
              setPage={setPage}
            />
          ) : null}
        </Module>
      </Reveal>
    </div>
  );
}

function QuotesPaginationFooter({
  rangeStart,
  rangeEnd,
  totalItems,
  totalPages,
  page,
  setPage,
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-[#8A9BB0]/10 bg-[#8A9BB0]/5 px-5 py-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-7">
      <p>
        Showing {rangeStart}–{rangeEnd} of {totalItems} entries
      </p>
      {totalPages > 1 ? (
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-[#8A9BB0]/30 bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-xs font-medium text-navy">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-[#8A9BB0]/30 bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}

function StatusSelect({ value, disabled, onChange, name, fullWidth = false }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${fullWidth ? "w-full" : ""}`}
    >
      <QuoteStatusBadge status={value} />
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`rounded-lg border border-[#8A9BB0]/30 bg-white px-2.5 py-2 text-xs font-semibold text-navy shadow-sm outline-none transition-all duration-300 focus:border-navy/40 focus:ring-2 focus:ring-[#8A9BB0]/25 disabled:opacity-60 ${fullWidth ? "min-w-0 flex-1" : ""}`}
        aria-label={`Status for ${name}`}
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function QuoteStatusBadge({ status }) {
  const label = status || "New";
  let styles = "border border-[#8A9BB0]/30 bg-white text-navy";
  if (label === "New") styles = "bg-navy/10 text-navy";
  if (label === "Contacted") styles = "bg-[#8A9BB0]/20 text-navy";
  if (label === "Done") styles = "bg-navy text-white";

  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${styles}`}
    >
      {label}
    </span>
  );
}

function RowActions({ onView, onDelete, fullWidth = false }) {
  const layout = fullWidth
    ? "grid grid-cols-2 gap-2"
    : "inline-flex flex-wrap justify-end gap-2";
  return (
    <span className={layout}>
      <button
        type="button"
        onClick={onView}
        className="rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-dark hover:shadow-md motion-reduce:hover:translate-y-0"
      >
        View
      </button>
      <button
        type="button"
        onClick={onDelete}
        className="rounded-lg border border-red-200/80 bg-white px-4 py-2 text-xs font-semibold text-red-600 transition-all duration-300 hover:bg-red-50"
      >
        Delete
      </button>
    </span>
  );
}

function SearchIcon({ className }) {
  return (
    <svg
      className={`h-4 w-4 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function Module({ className, children }) {
  return <div className={className}>{children}</div>;
}