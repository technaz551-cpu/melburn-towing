"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function ServiceAreas() {
  return (
    <section
      className="relative isolate w-full overflow-x-clip bg-gradient-to-b from-[#061428] via-navy to-[#0a2744] py-12 text-white sm:py-14 lg:py-16"
      aria-labelledby="areas-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-dark/90 via-navy to-[#0c2d52]/95"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_42%,rgba(191,219,254,0.2),rgba(255,255,255,0.07)_38%,transparent_72%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061428] via-[#0B1F3A] to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="areas-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Areas We Service
          </h2>
          <p className="mt-4 text-base text-white/90 sm:text-lg">
            Check if we cover your pick-up or drop-off location. Contact us to
            confirm availability.
          </p>
        </Reveal>

        <Reveal className="mt-8 sm:mt-10" delayMs={120}>
          <Link
            href="/service-areas"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-navy shadow-sm transition-all hover:bg-navy-dark hover:text-white hover:shadow-md motion-reduce:transition-none"
          >
            View All Service Areas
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