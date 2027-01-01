"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    step: 1,
    title: "Contact Us",
    description: "Call us or send a request online.",
    icon: ContactIcon,
  },
  {
    step: 2,
    title: "Share Details",
    description:
      "Tell us your vehicle, pick-up location and destination.",
    icon: DetailsIcon,
  },
  {
    step: 3,
    title: "Confirm the Quote",
    description: "We explain the price and arrange a time.",
    icon: QuoteIcon,
  },
  {
    step: 4,
    title: "Pick-up and Delivery",
    description:
      "We load your vehicle carefully and take it to your chosen location.",
    icon: DeliveryIcon,
  },
];

function useReveal({ threshold = 0.12, rootMargin = "0px 0px -48px 0px" } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, visible };
}

function Reveal({ children, className = "", delayMs = 0 }) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
      style={visible ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export default function Process() {
  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl overflow-x-clip px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#8A9BAE] sm:text-sm">
            OUR PROCESS
          </p>
          <h2
            id="process-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            How Our Towing Process Works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Getting your vehicle moved is simple.
          </p>
        </Reveal>

        <ol className="relative mt-12 sm:mt-14 lg:mt-16">
          <TimelineSpine />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((item, index) => (
              <li key={item.title} className="relative list-none">
                <Reveal delayMs={index * 100}>
                  <ProcessStep item={item} />
                </Reveal>
              </li>
            ))}
          </div>
        </ol>
      </div>
    </section>
  );
}

function TimelineSpine() {
  return (
    <div
      className="pointer-events-none absolute top-[2.75rem] right-[12.5%] left-[12.5%] hidden h-0.5 bg-gradient-to-r from-navy/5 via-navy/25 to-navy/5 lg:block"
      aria-hidden
    />
  );
}

function ProcessStep({ item }) {
  const Icon = item.icon;

  return (
    <article className="group relative flex flex-col items-center text-center sm:items-start sm:text-left lg:items-center lg:text-center">
      <div className="relative z-10 flex flex-col items-center sm:items-start lg:items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#8A9BAE]/60 bg-white shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:border-[#8A9BAE] group-hover:bg-navy group-hover:shadow-md group-hover:shadow-navy/10 motion-reduce:group-hover:translate-y-0">
          <Icon className="h-6 w-6 text-navy transition-colors duration-300 group-hover:text-white" />
        </div>
        <span className="mt-3 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-navy px-2 text-xs font-bold text-white">
          {item.step}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 sm:max-w-none">
        {item.description}
      </p>
    </article>
  );
}

function ContactIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function DetailsIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z" />
      <path d="M12 11h4" />
      <path d="M12 16h4" />
      <path d="M8 11h.01" />
      <path d="M8 16h.01" />
    </svg>
  );
}

function QuoteIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15l2 2 4-4" />
    </svg>
  );
}

function DeliveryIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 18h2" />
      <path d="M17 18h2" />
      <path d="M7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      <path d="M17 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      <path d="M5 16V8l3-4h6l4 4v8" />
      <path d="M5 8h14" />
      <path d="M10 4v4" />
    </svg>
  );
}