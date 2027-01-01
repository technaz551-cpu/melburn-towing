"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const SERVICE_OPTIONS = [
  "Car Towing (including breakdowns)",
  "Accident / Vehicle Recovery",
  "Roadside Assistance",
  "Vehicle Transport",
];

export default function BookNow() {
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "We could not submit your booking request right now. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text:
          data.message ||
          "Thank you. Your booking request has been received.",
      });
      form.reset();
    } catch {
      setFeedback({
        type: "error",
        text: "We could not submit your booking request right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="book-heading"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-navy/5 via-transparent to-navy/10"
        aria-hidden
      />

      <div className="relative mx-auto w-full min-w-0 max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2
            id="book-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            Book a Towing Service
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Provide your contact details, vehicle information, and locations. Our
            team will review your booking request and confirm availability.
          </p>
        </Reveal>

        <Reveal className="mt-10 sm:mt-12" delayMs={120}>
          <form
            className="w-full min-w-0 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
            onSubmit={handleSubmit}
            aria-label="Book a towing service"
          >
            <p className="mb-6 text-sm text-slate-500">
              Form destination: [Book form recipient]
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" type="text" required />
              <Field label="Phone" name="phone" type="tel" required />
              <Field
                label="Email"
                name="email"
                type="email"
                className="sm:col-span-2"
                required
              />
              <Field
                label="Vehicle Type"
                name="vehicleType"
                type="text"
                className="sm:col-span-2"
                required
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                label="Pick-up Address"
                name="pickupAddress"
                type="text"
                className="sm:col-span-2"
                required
              />
              <Field
                label="Pick-up Suburb"
                name="pickupSuburb"
                type="text"
                required
              />
              <Field
                label="Pick-up State"
                name="pickupState"
                type="text"
                required
              />
              <Field
                label="Pick-up Postcode"
                name="pickupPostcode"
                type="text"
                className="sm:col-span-2 sm:max-w-xs"
                required
              />
              <Field
                label="Drop-off Address"
                name="dropoffAddress"
                type="text"
                className="sm:col-span-2"
                required
              />
              <Field
                label="Drop-off Suburb"
                name="dropoffSuburb"
                type="text"
                required
              />
              <Field
                label="Drop-off State"
                name="dropoffState"
                type="text"
                required
              />
              <Field
                label="Drop-off Postcode"
                name="dropoffPostcode"
                type="text"
                className="sm:col-span-2 sm:max-w-xs"
                required
              />
            </div>

            <label className="mt-6 block">
              <span className="text-sm font-semibold text-navy">
                Service Type
              </span>
              <select
                name="serviceType"
                required
                className="mt-1.5 w-full min-w-0 max-w-full rounded-md border border-slate-200 px-3 py-2.5 text-base text-slate-700 outline-none focus:ring-2 focus:ring-navy/20 sm:text-sm"
                defaultValue=""
              >
                <option value="" disabled>
                  Select a service
                </option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <Field
              label="Preferred Date / Time"
              name="preferredDateTime"
              type="text"
              className="mt-4"
            />

            <label className="mt-4 block">
              <span className="text-sm font-semibold text-navy">
                Additional Notes
              </span>
              <textarea
                name="additionalNotes"
                className="mt-1.5 min-h-[100px] w-full min-w-0 max-w-full resize-y rounded-md border border-slate-200 px-3 py-2.5 text-base text-slate-700 outline-none focus:ring-2 focus:ring-navy/20 sm:text-sm"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-md bg-navy text-sm font-semibold text-white transition-colors hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-8"
            >
              {submitting ? "Submitting…" : "Request Service"}
            </button>

            {feedback ? (
              <p
                role="status"
                className={`mt-4 text-sm leading-relaxed ${
                  feedback.type === "error" ? "text-red-600" : "text-navy"
                }`}
              >
                {feedback.text}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, type, className = "", required = false }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-navy">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-1.5 w-full min-w-0 max-w-full rounded-md border border-slate-200 px-3 py-2.5 text-base text-slate-700 outline-none focus:ring-2 focus:ring-navy/20 sm:text-sm"
      />
    </label>
  );
}