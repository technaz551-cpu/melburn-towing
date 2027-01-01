"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SERVICES = [
  {
    title: "Car Towing (including breakdowns)",
    description:
      "Safe towing when your vehicle will not start or has broken down. We help move it to your chosen destination.",
    image: "/images/car-towing.jpg",
    imageAlt: "Car being loaded for towing",
    href: "/services#car-towing",
    Icon: CarTowingIcon,
  },
  {
    title: "Accident / Vehicle Recovery",
    description:
      "Careful recovery after collisions and roadside incidents. We load and transport your vehicle as arranged.",
    image: "/images/recovery.jpg",
    imageAlt: "Vehicle recovery on the roadside",
    href: "/services#vehicle-recovery",
    Icon: RecoveryIcon,
  },
  {
    title: "Roadside Assistance",
    description:
      "Practical on-site support when you are stuck or unsure what to do next. Our team talks you through the options.",
    image: "/images/roadside.jpg",
    imageAlt: "Mechanic providing roadside assistance",
    href: "/services#roadside-assistance",
    Icon: RoadsideIcon,
  },
  {
    title: "Vehicle Transport",
    description:
      "Planned moves between homes, workshops, dealerships, or other locations. Share your trip details to get started.",
    image: "/images/transport.jpg",
    imageAlt: "Vehicle on a transport truck",
    href: "/services#vehicle-transport",
    Icon: TransportIcon,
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

function Reveal({
  children,
  className = "",
  delayMs = 0,
  as: Component = "div",
}) {
  const { ref, visible } = useReveal();

  return (
    <Component
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
      style={visible ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Component>
  );
}

export default function Services() {
  return (
    <section
      id="our-services"
      className="overflow-x-clip bg-slate-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#8A9BAE] sm:text-sm">
            OUR SERVICES
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            Towing Services to Meet Your Needs
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-base leading-snug text-slate-600 sm:text-lg">
            Professional towing and vehicle transport solutions, tailored to
            your needs. Contact our team to get started.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:items-stretch">
          {SERVICES.map((service, index) => (
            <li key={service.title} className="flex">
              <Reveal className="flex w-full" delayMs={index * 100}>
                <ServiceCard service={service} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 text-center sm:mt-14" delayMs={200}>
          <Link
            href="/services"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-navy px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-dark hover:shadow-md motion-reduce:transition-none"
          >
            View All Services
            <span
              className="transition-transform group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
              aria-hidden
            >
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  const [active, setActive] = useState(false);
  const Icon = service.Icon;

  const handleContentClick = (event) => {
    if (event.target.closest("a")) return;
    if (window.matchMedia("(hover: none)").matches) {
      setActive((value) => !value);
    }
  };

  return (
    <article
      className={`group flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:border-navy/15 hover:shadow-lg hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${active ? "is-active" : ""}`}
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-200">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-[1.03] group-[.is-active]:scale-[1.03] motion-reduce:group-hover:scale-100"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div
        className="relative flex min-h-[11.5rem] flex-1 flex-col overflow-hidden p-5 sm:p-6"
        onClick={handleContentClick}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleContentClick(event);
          }
        }}
        role="presentation"
      >
        <div
          className="absolute inset-0 translate-y-full bg-navy transition-transform duration-[400ms] ease-out group-hover:translate-y-0 group-[.is-active]:translate-y-0 motion-reduce:transition-none"
          aria-hidden
        />
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          <div className="mb-2 flex h-8 shrink-0 items-center" aria-hidden>
            <Icon className="h-7 w-7 text-white opacity-0 transition-opacity duration-[400ms] ease-out group-hover:opacity-100 group-[.is-active]:opacity-100" />
          </div>
          <h3 className="text-lg font-bold leading-snug break-words text-navy transition-colors duration-[400ms] ease-out group-hover:text-white group-[.is-active]:text-white">
            {service.title}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-snug text-slate-600 transition-colors duration-[400ms] ease-out group-hover:text-white/90 group-[.is-active]:text-white/90">
            {service.description}
          </p>
          <div className="mt-4 shrink-0 border-t border-slate-200 pt-4 transition-colors duration-[400ms] ease-out group-hover:border-white/35 group-[.is-active]:border-white/35">
            <Link
              href={service.href}
              className="inline-flex items-center gap-1 text-xs font-bold tracking-[0.15em] text-navy uppercase transition-colors duration-[400ms] ease-out group-hover:text-white group-[.is-active]:text-white"
            >
              VIEW SERVICE
              <span
                className="inline-block transition-transform duration-[400ms] ease-out group-hover:translate-x-1 group-[.is-active]:translate-x-1 motion-reduce:group-hover:translate-x-0"
                aria-hidden
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function CarTowingIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M7 17h.01M17 17h.01" />
      <path d="M5 17h2v-3H4.5a1 1 0 0 1-.97-.76L3 10.5V7a1 1 0 0 1 1-1h2" />
      <path d="M7 6h8l2 4h3a1 1 0 0 1 1 1v5h-2" />
      <path d="M9 17h6" />
    </svg>
  );
}

function RecoveryIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M12 3v5" />
      <path d="M8 6h8" />
      <path d="M6 14h12" />
      <path d="M8 14l-2 4h12l-2-4" />
      <path d="M10 10h4v4h-4z" />
    </svg>
  );
}

function RoadsideIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function TransportIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M3 6h11v9H3z" />
      <path d="M14 8h4l3 4v3h-7V8z" />
      <path d="M7 18h.01M17 18h.01" />
      <path d="M5 18h2M15 18h2" />
    </svg>
  );
}