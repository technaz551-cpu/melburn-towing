"use client";

import Reveal from "@/components/Reveal";

const REASONS = [
  {
    title: "Clear Communication",
    description:
      "We explain the information needed for your towing request.",
    icon: ChatIcon,
  },
  {
    title: "Careful Vehicle Handling",
    description:
      "We aim to treat vehicles with care during loading and transport.",
    icon: ShieldIcon,
  },
  {
    title: "Helpful Support",
    description: "Our team can guide you through your enquiry.",
    icon: HeadsetIcon,
  },
  {
    title: "Straightforward Quotes",
    description:
      "Share your trip details so we can assess your request.",
    icon: DocIcon,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-slate-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="why-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            Why Choose Melbourne Towing?
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            We aim to make arranging vehicle towing and transport as clear and
            convenient as possible.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {REASONS.map((item, index) => (
            <li key={item.title}>
              <Reveal delayMs={index * 100}>
                <ReasonCard item={item} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ReasonCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="group flex h-full flex-col rounded-xl border border-slate-200/80 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-navy hover:bg-navy hover:shadow-lg hover:shadow-navy/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white transition-colors duration-300 ease-out group-hover:bg-white/15">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-lg font-bold text-navy transition-colors duration-300 ease-out group-hover:text-white">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 transition-colors duration-300 ease-out group-hover:text-white/90">
        {item.description}
      </p>
    </article>
  );
}

function ChatIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function ShieldIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function HeadsetIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M3 11h1a2 2 0 0 0 2-2V6a7 7 0 0 1 14 0v3a2 2 0 0 0 2 2h1v5a4 4 0 0 1-4 4h-2" />
      <path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4" />
    </svg>
  );
}

function DocIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}