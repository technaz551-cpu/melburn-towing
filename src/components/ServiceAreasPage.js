"use client";

import Link from "next/link";
import { useId, useState } from "react";
import Reveal from "@/components/Reveal";

const SECTION_PAD = "py-12 sm:py-14 lg:py-16";

const SERVICE_REGIONS = [
  "Melbourne CBD",
  "Northern Suburbs",
  "Southern Suburbs",
  "Eastern Suburbs",
  "Western Suburbs",
  "South-Eastern Suburbs",
];

const MELBOURNE_MAP_EMBED =
  "https://maps.google.com/maps?q=-37.8136,144.9631&hl=en&z=10&output=embed";

const COMMON_QUESTIONS = [
  {
    question: "How do I check if you cover my suburb?",
    answer:
      "Check the service regions on this page. If you are unsure, contact us with your suburb and trip details so we can confirm availability.",
  },
  {
    question: "Do you service both pick-up and drop-off locations?",
    answer:
      "Check whether your pick-up or delivery location is within our service area. Contact us with your addresses and trip details so we can confirm whether we can assist.",
  },
  {
    question: "What information should I send to confirm coverage?",
    answer:
      "Share your vehicle details, pick-up location, destination, and any preferred date or time. Our team will review your enquiry and contact you about the next steps.",
  },
  {
    question: "What if my suburb is not listed on this page?",
    answer:
      "Suburb listings are still being confirmed. Send your pick-up or drop-off address and we will confirm whether we can assist with your request.",
  },
];

export default function ServiceAreasPageContent() {
  return (
    <>
      <AreasHero />
      <AreasCards />
      <AreasMap />
      <AreasBookingBanner />
      <AreasFaq />
    </>
  );
}

function AreasHero() {
  return (
    <section
      className={`overflow-x-clip bg-white ${SECTION_PAD}`}
      aria-labelledby="service-areas-page-heading"
    >
      <div className="mx-auto w-full min-w-0 max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h1
            id="service-areas-page-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl"
          >
            Towing Service Areas Melbourne
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Check whether we cover your pick-up or drop-off location in
            Melbourne and nearby suburbs.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <Link
              href="/book"
              className="inline-flex h-11 items-center justify-center rounded-md bg-navy px-8 text-sm font-semibold text-white transition-colors hover:bg-navy-dark"
            >
              Book Now
            </Link>
            <a
              href="#"
              className="inline-flex h-11 items-center justify-center rounded-md border-2 border-navy px-8 text-sm font-semibold text-navy transition-colors hover:border-[#8A9BAE] hover:bg-[#8A9BAE] hover:text-white"
            >
              Call Us — [Business Phone]
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AreasCards() {
  return (
    <section
      className="overflow-x-clip bg-white pb-12 pt-4 sm:pb-14 sm:pt-6 lg:pb-16 lg:pt-8"
      aria-labelledby="service-regions-heading"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="service-regions-heading" className="sr-only">
          Service regions
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {SERVICE_REGIONS.map((region, index) => (
            <li key={region}>
              <Reveal delayMs={index * 80}>
                <article className="group flex h-full min-h-[8.5rem] flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/80 p-5 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:border-navy hover:bg-navy hover:shadow-lg hover:shadow-navy/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
                  <LocationIcon className="h-7 w-7 text-navy transition-colors duration-300 group-hover:text-white" />
                  <h3 className="mt-3 text-lg font-bold text-navy transition-colors duration-300 group-hover:text-white">
                    {region}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-300 group-hover:text-white/90">
                    [Suburb list to be confirmed]
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AreasMap() {
  return (
    <section
      className={`overflow-x-clip bg-slate-50 ${SECTION_PAD}`}
      aria-labelledby="areas-map-heading"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="areas-map-heading"
            className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Melbourne service area
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Map view for general reference. Contact us to confirm coverage at your
            address.
          </p>
        </Reveal>
        <Reveal className="mt-8 sm:mt-10" delayMs={100}>
          <div className="mx-auto w-full max-w-[900px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-navy/5">
            <iframe
              title="Melbourne Victoria map"
              src={MELBOURNE_MAP_EMBED}
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AreasBookingBanner() {
  return (
    <section
      className="relative isolate w-full overflow-x-clip bg-gradient-to-b from-[#061428] via-navy to-[#0a2744] text-white"
      aria-labelledby="areas-booking-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-dark/90 via-navy to-[#0c2d52]/95"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_42%,rgba(191,219,254,0.2),rgba(255,255,255,0.07)_38%,transparent_72%)]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <Reveal>
          <h2
            id="areas-booking-heading"
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            Book a Towing Service Today
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Need to move your vehicle? Call us on [Business Phone] or fill in
            our online form to request a booking.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function AreasFaq() {
  return (
    <section
      className="overflow-x-clip bg-white py-12 sm:py-16 lg:py-20"
      aria-labelledby="areas-faq-heading"
    >
      <div className="mx-auto w-full min-w-0 max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2
            id="areas-faq-heading"
            className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Common Questions
          </h2>
        </Reveal>
        <Reveal className="mt-8 sm:mt-10" delayMs={80}>
          <ul className="space-y-3">
            {COMMON_QUESTIONS.map((item) => (
              <li key={item.question}>
                <FaqAccordionItem item={item} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function FaqAccordionItem({ item }) {
  const [open, setOpen] = useState(false);
  const headingId = useId();
  const panelId = useId();

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/80">
      <h3>
        <button
          type="button"
          id={headingId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-navy transition-colors hover:bg-white/80 sm:px-6 sm:py-5"
        >
          <span>{item.question}</span>
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-white text-navy transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? "rotate-180" : "rotate-0"}`}
            aria-hidden
          >
            <ChevronDownIcon className="h-4 w-4" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={headingId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <p
            className={`px-5 pb-5 pt-0 text-sm leading-relaxed text-slate-600 transition-opacity duration-300 ease-out motion-reduce:transition-none sm:px-6 sm:pb-6 sm:text-base ${open ? "opacity-100" : "opacity-0"}`}
          >
            {item.answer}
          </p>
        </div>
      </div>
    </article>
  );
}

function ChevronDownIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LocationIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}