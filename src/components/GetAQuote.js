"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const SERVICE_OPTIONS = [
  "Car Towing (including breakdowns)",
  "Accident / Vehicle Recovery",
  "Roadside Assistance",
  "Vehicle Transport",
];

export default function GetAQuote() {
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
      const response = await fetch("/api/quotes", {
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
            "We could not submit your quote request right now. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text:
          data.message ||
          "Thank you. Your quote request has been received.",
      });
      form.reset();
    } catch {
      setFeedback({
        type: "error",
        text: "We could not submit your quote request right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="quote-heading"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-navy/5 via-transparent to-navy/10"
        aria-hidden
      />

      <div className="relative mx-auto w-full min-w-0 max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2
            id="quote-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            Request a Towing Quote
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Tell us about your vehicle, pick-up location and destination. Our
            team will review your request and contact you about the next steps.
          </p>
        </Reveal>

        <Reveal className="mt-10 sm:mt-12" delayMs={120}>
          <form
            className="w-full min-w-0 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
            onSubmit={handleSubmit}
            aria-label="Quote request form"
          >
            <p className="mb-6 text-sm text-slate-500">
              Form destination: [Quote form recipient]
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" name="fullName" type="text" required />
              <Field label="Phone" name="phone" type="tel" required />
              <Field
                label="Email"
                name="email"
                type="email"
                className="sm:col-span-2"
                required
              />
              <Field
                label="Vehicle Make and Model"
                name="vehicle"
                type="text"
                className="sm:col-span-2"
                required
              />
              <Field
                label="Pick-up Location"
                name="pickup"
                type="text"
                required
              />
              <Field
                label="Drop-off Location"
                name="dropoff"
                type="text"
                required
              />
            </div>

            <label className="mt-4 block">
              <span className="text-sm font-semibold text-navy">
                Service Required
              </span>
              <select
                name="service"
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
                Additional Details
              </span>
              <textarea
                name="additionalDetails"
                className="mt-1.5 min-h-[100px] w-full min-w-0 max-w-full resize-y rounded-md border border-slate-200 px-3 py-2.5 text-base text-slate-700 outline-none focus:ring-2 focus:ring-navy/20 sm:text-sm"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-md bg-navy text-sm font-semibold text-white transition-colors hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-8"
            >
              {submitting ? "Submitting…" : "Submit Quote Request"}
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