"use client";

import Reveal from "@/components/Reveal";

const PARTNER_LOGO_COUNT = 8;

export default function PartnerLogos() {
  return (
    <section
      className="overflow-x-clip border-y border-slate-200/80 bg-white py-12 sm:py-14"
      aria-labelledby="partners-heading"
    >
      <style>{`
        @keyframes partner-marquee-rtl {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .partner-marquee-track {
          animation: partner-marquee-rtl var(--marquee-duration, 45s) linear infinite;
        }
        .partner-marquee-row:hover .partner-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .partner-marquee-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="partners-heading"
            className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Our Partners
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            We value professional relationships that help us support customers
            and businesses with their towing and transport needs.
          </p>
        </Reveal>

        <div className="mt-8 sm:mt-10">
          <MarqueeRow slotCount={PARTNER_LOGO_COUNT} duration="45s" />
        </div>
      </div>
    </section>
  );
}

function MarqueeRow({ slotCount, duration }) {
  const items = Array.from({ length: slotCount }, (_, index) => index);

  return (
    <div
      className="partner-marquee-row relative overflow-hidden"
      style={{ "--marquee-duration": duration }}
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-16"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-16"
        aria-hidden
      />

      <div className="partner-marquee-track flex w-max items-center gap-4 sm:gap-6">
        {[...items, ...items].map((key, index) => (
          <PartnerLogoPlaceholder key={`${key}-${index}`} />
        ))}
      </div>
    </div>
  );
}

function PartnerLogoPlaceholder() {
  return (
    <div
      className="flex h-16 min-w-[10rem] shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 transition duration-300 hover:-translate-y-0.5 hover:border-navy/25 hover:bg-white motion-reduce:hover:translate-y-0 sm:min-w-[11rem]"
      aria-label="Partner logo"
    >
      <span className="sr-only">Partner logo</span>
    </div>
  );
}