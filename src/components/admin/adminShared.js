"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";

export const STATUS_OPTIONS = ["New", "Contacted", "Done"];

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-AU", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function quoteDisplayName(item) {
  return item.fullName || "—";
}

export function bookingDisplayName(item) {
  return item.name || "—";
}

export function displayNameForKind(kind, item) {
  return kind === "quotes" ? quoteDisplayName(item) : bookingDisplayName(item);
}

export function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="mt-2 text-3xl font-extrabold text-navy">{value}</p>
    </div>
  );
}

export function StatusBadge({ status }) {
  const label = status || "New";
  return (
    <span className="inline-flex rounded-full bg-navy/10 px-2.5 py-0.5 text-xs font-semibold text-navy">
      {label}
    </span>
  );
}

function displayFieldValue(value) {
  return value && String(value).trim() ? value : "—";
}

function DetailField({ label, value, className = "" }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9BB0]">
        {label}
      </p>
      <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap text-navy">
        {displayFieldValue(value)}
      </p>
    </div>
  );
}

function DetailSection({ title, children }) {
  return (
    <section className="rounded-xl border border-[#8A9BB0]/20 bg-white p-4 shadow-sm shadow-navy/5">
      <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-navy">
        {title}
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function DetailRecordMeta({ status, createdAt }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#8A9BB0]/20 bg-[#8A9BB0]/10 px-4 py-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9BB0]">
          Status
        </p>
        <p className="mt-1 text-sm font-semibold text-navy">
          {displayFieldValue(status)}
        </p>
      </div>
      <div className="text-right">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9BB0]">
          Received
        </p>
        <p className="mt-1 text-sm font-semibold text-navy">
          {formatDate(createdAt)}
        </p>
      </div>
    </section>
  );
}

function DetailModalCloseFooter({ onClose }) {
  return (
    <div className="relative z-10 flex shrink-0 justify-end border-t border-[#8A9BB0]/25 bg-white px-5 py-4 shadow-[0_-4px_12px_rgba(11,31,58,0.06)] sm:px-6">
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        className="min-w-[6.5rem] rounded-lg bg-navy px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-navy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A9BB0] focus-visible:ring-offset-2"
      >
        Close
      </button>
    </div>
  );
}

function BookingDetailModal({ item, onClose }) {
  const content = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-detail-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[min(90vh,42rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#8A9BB0]/20 bg-slate-50 shadow-[0_12px_40px_-12px_rgba(11,31,58,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 border-b border-[#8A9BB0]/20 bg-navy px-5 py-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9BB0]">
            Booking
          </p>
          <h2
            id="booking-detail-title"
            className="mt-0.5 text-lg font-bold text-white sm:text-xl"
          >
            Booking details
          </h2>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          <DetailSection title="Contact">
            <DetailField label="Name" value={item.name} className="sm:col-span-2" />
            <DetailField label="Phone" value={item.phone} />
            <DetailField label="Email" value={item.email} />
          </DetailSection>

          <DetailSection title="Vehicle">
            <DetailField
              label="Vehicle type"
              value={item.vehicleType}
              className="sm:col-span-2"
            />
          </DetailSection>

          <DetailSection title="Pick-up location">
            <DetailField
              label="Address"
              value={item.pickupAddress}
              className="sm:col-span-2"
            />
            <DetailField label="Suburb" value={item.pickupSuburb} />
            <DetailField label="State" value={item.pickupState} />
            <DetailField label="Postcode" value={item.pickupPostcode} />
          </DetailSection>

          <DetailSection title="Drop-off location">
            <DetailField
              label="Address"
              value={item.dropoffAddress}
              className="sm:col-span-2"
            />
            <DetailField label="Suburb" value={item.dropoffSuburb} />
            <DetailField label="State" value={item.dropoffState} />
            <DetailField label="Postcode" value={item.dropoffPostcode} />
          </DetailSection>

          <DetailSection title="Service & timing">
            <DetailField label="Service type" value={item.serviceType} />
            <DetailField
              label="Preferred date / time"
              value={item.preferredDateTime}
            />
          </DetailSection>

          <DetailSection title="Additional notes">
            <DetailField
              label="Notes"
              value={item.additionalNotes}
              className="sm:col-span-2"
            />
          </DetailSection>

          <DetailRecordMeta
            status={item.status}
            createdAt={item.createdAt}
          />
        </div>

        <DetailModalCloseFooter onClose={onClose} />
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(content, document.body);
}

function QuoteDetailModal({ item, onClose }) {
  const content = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-detail-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[min(90vh,42rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#8A9BB0]/20 bg-slate-50 shadow-[0_12px_40px_-12px_rgba(11,31,58,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 border-b border-[#8A9BB0]/20 bg-navy px-5 py-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9BB0]">
            Quote
          </p>
          <h2
            id="quote-detail-title"
            className="mt-0.5 text-lg font-bold text-white sm:text-xl"
          >
            Quote details
          </h2>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          <DetailSection title="Contact">
            <DetailField
              label="Full name"
              value={item.fullName}
              className="sm:col-span-2"
            />
            <DetailField label="Phone" value={item.phone} />
            <DetailField label="Email" value={item.email} />
          </DetailSection>

          <DetailSection title="Vehicle">
            <DetailField
              label="Vehicle make and model"
              value={item.vehicle}
              className="sm:col-span-2"
            />
          </DetailSection>

          <DetailSection title="Locations">
            <DetailField
              label="Pick-up location"
              value={item.pickup}
              className="sm:col-span-2"
            />
            <DetailField
              label="Drop-off location"
              value={item.dropoff}
              className="sm:col-span-2"
            />
          </DetailSection>

          <DetailSection title="Service & timing">
            <DetailField label="Service required" value={item.service} />
            <DetailField
              label="Preferred date / time"
              value={item.preferredDateTime}
            />
          </DetailSection>

          <DetailSection title="Additional details">
            <DetailField
              label="Details"
              value={item.additionalDetails}
              className="sm:col-span-2"
            />
          </DetailSection>

          <DetailRecordMeta
            status={item.status}
            createdAt={item.createdAt}
          />
        </div>

        <DetailModalCloseFooter onClose={onClose} />
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(content, document.body);
}

export function DetailModal({ kind, item, onClose }) {
  if (kind === "bookings") {
    return <BookingDetailModal item={item} onClose={onClose} />;
  }

  return <QuoteDetailModal item={item} onClose={onClose} />;
}

export function ConfirmModal({
  title,
  message,
  confirmLabel,
  loading,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape" && !loading) {
        onCancel();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [loading, onCancel]);

  const dialog = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-message"
      onClick={() => {
        if (!loading) {
          onCancel();
        }
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-title" className="text-lg font-bold text-navy">
          {title}
        </h2>
        <p id="confirm-message" className="mt-2 text-sm text-slate-600">
          {message}
        </p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-navy hover:bg-slate-50 disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Deleting…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(dialog, document.body);
}