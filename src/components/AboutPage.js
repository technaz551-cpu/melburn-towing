"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal, { useReveal } from "@/components/Reveal";

const SECTION_PAD = "py-12 sm:py-14 lg:py-16";

const INTRO_POINTS = [
  "Clear communication throughout your enquiry",
  "Understanding your vehicle and trip requirements",
  "Helping arrange the appropriate towing or transport service",
];

const HIGHLIGHT_CARDS = [
  {
    title: "Our Team",
    description:
      "Our team works together to make every towing and transport request simple. We listen to what you need, explain the next steps clearly, handle your vehicle with care and keep you informed from pick-up to drop-off.",
    image: "/images/roadside.jpg",
    alt: "Roadside assistance support",
  },
  {
    title: "Expertise",
    description:
      "We help with car towing, accident and vehicle recovery, roadside assistance and planned vehicle transport. Share your vehicle and location details, and we will discuss the right service for your situation.",
    image: "/images/recovery.jpg",
    alt: "Vehicle recovery on the roadside",
  },
];

export default function AboutPageContent() {
  return (
    <>
      <AboutBanner />
      <AboutIntro />
      <TeamExpertiseCards />
      <OurStory />
      <OurVehicles />
      <AboutContactCta />
    </>
  );
}

function AboutBanner() {
  return (
    <section
      className="relative isolate w-full min-w-0 overflow-hidden"
      aria-labelledby="about-page-title"
    >
      <div className="relative flex min-h-[min(20rem,50vh)] w-full items-center justify-center sm:min-h-[min(24rem,45vh)] lg:min-h-[min(26rem,40vh)]">
        <Image
          src="/images/hero-towing.jpg"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-navy/25 mix-blend-multiply"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy/35 via-navy/25 to-navy/40"
          aria-hidden
        />
        <div className="relative z-10 mx-auto w-full min-w-0 max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-14 lg:px-8">
          <Reveal>
            <h1
              id="about-page-title"
              className="text-balance text-3xl font-extrabold tracking-tight text-[#8A9BAE] sm:text-4xl lg:text-5xl"
            >
              About Melbourne Towing
            </h1>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AboutIntro() {
  return (
    <section
      className={`overflow-x-clip bg-slate-50 ${SECTION_PAD}`}
      aria-labelledby="about-intro-heading"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <Reveal className="order-1 flex min-w-0 flex-col justify-center lg:order-1">
          <h2
            id="about-intro-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            Who We Are
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Melbourne Towing aims to make vehicle towing and transport
            straightforward for customers. We provide a clear and helpful
            experience when you need to move a vehicle or discuss transport
            options.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Our focus is on clear communication, understanding each
            customer&apos;s requirements and helping arrange the appropriate
            service. Share your pick-up, destination and vehicle details so we
            can assess your request and explain the next steps.
          </p>
          <ul className="mt-6 space-y-3">
            {INTRO_POINTS.map((item) => (
              <li
                key={item}
                className="flex min-w-0 gap-2.5 text-sm font-medium text-navy sm:text-base"
              >
                <CheckIcon />
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <IntroPhotoStack />
      </div>
    </section>
  );
}

function TeamExpertiseCards() {
  return (
    <section
      className={`overflow-x-clip bg-white ${SECTION_PAD}`}
      aria-label="Our team and expertise"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-stretch sm:gap-8">
          {HIGHLIGHT_CARDS.map((card, index) => (
            <li key={card.title} className="flex h-full min-h-0">
              <Reveal
                className="flex h-full w-full min-w-0"
                delayMs={index * 120}
              >
                <article className="group relative aspect-[8/5] h-full w-full overflow-hidden rounded-2xl shadow-lg shadow-navy/10 transition-shadow duration-500 ease-out hover:shadow-xl hover:shadow-navy/25 motion-reduce:transition-none">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    unoptimized
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div
                    className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/25"
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/35"
                    aria-hidden
                  />
                  <h3 className="absolute top-0 left-0 z-10 p-5 text-left text-xl font-extrabold tracking-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] sm:p-6 sm:text-2xl">
                    {card.title}
                  </h3>
                  <div className="absolute inset-0 z-10 flex items-center justify-center p-5 sm:p-6">
                    <p className="max-w-none text-center text-[0.8125rem] leading-relaxed text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] sm:text-sm">
                      {card.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function IntroPhotoStack() {
  const { ref, visible } = useReveal();

  const motionBase =
    "transition-all duration-700 ease-out motion-reduce:!translate-x-0 motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none";

  return (
    <div
      ref={ref}
      className="relative order-2 mx-auto w-full min-w-0 max-w-md min-h-[19rem] sm:min-h-[23rem] lg:order-2 lg:mx-0 lg:max-w-none lg:min-h-[27rem]"
    >
      <div
        className={`relative z-0 ml-auto aspect-[4/5] w-[70%] overflow-hidden rounded-2xl shadow-lg shadow-navy/15 ${motionBase} ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0 motion-reduce:translate-y-0"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <Image
          src="/images/about.jpg"
          alt="Melbourne Towing service"
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 1024px) 45vw, 22vw"
        />
      </div>
      <div
        className={`absolute left-0 top-[16%] z-10 aspect-[3/4] w-[54%] overflow-hidden rounded-2xl shadow-xl shadow-navy/25 ${motionBase} ${
          visible
            ? "translate-x-0 opacity-100"
            : "-translate-x-14 opacity-0 motion-reduce:translate-x-0"
        }`}
        style={
          visible
            ? {
                transitionDelay: "500ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }
            : { transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }
        }
      >
        <Image
          src="/images/about-2.jpg"
          alt="Towing and transport support"
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 1024px) 42vw, 20vw"
        />
      </div>
    </div>
  );
}

function OurStory() {
  return (
    <section
      className={`relative isolate w-full overflow-x-clip bg-gradient-to-b from-[#061428] via-navy to-[#0a2744] text-white ${SECTION_PAD}`}
      aria-labelledby="our-story-heading"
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
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="our-story-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Our Story
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
            Melbourne Towing supports customers who need towing, recovery,
            roadside assistance or vehicle transport. We focus on clear enquiries
            so each request can be reviewed and the right service can be
            discussed with you.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Whether you are dealing with a breakdown, an incident or a planned
            move, you can share your vehicle and location details so our team can
            explain the next steps.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function OurVehicles() {
  return (
    <section
      className={`overflow-x-clip bg-white ${SECTION_PAD}`}
      aria-labelledby="our-vehicles-heading"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <Reveal className="relative order-2 aspect-[4/3] w-full min-w-0 overflow-hidden rounded-2xl shadow-lg shadow-navy/10 lg:order-1">
          <Image
            src="/images/transport.jpg"
            alt="Vehicle on a transport truck"
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </Reveal>
        <Reveal delayMs={100} className="order-1 min-w-0 lg:order-2">
          <h2
            id="our-vehicles-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            Our Vehicles
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            We use suitable equipment for towing and transport jobs according to
            the service arranged for your enquiry.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Equipment and availability can vary by location and the type of job.
            Share your details when you enquire so we can discuss what applies to
            your request.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function AboutContactCta() {
  return (
    <section
      className={`overflow-x-clip bg-slate-50 ${SECTION_PAD}`}
      aria-labelledby="about-cta-heading"
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="about-cta-heading"
            className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Ready to discuss your request?
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Share your vehicle and location details and our team will review your
            enquiry.
          </p>
          <Link
            href="/quote"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-md bg-navy px-8 text-sm font-semibold text-white transition-colors hover:bg-navy-dark sm:w-auto"
          >
            Contact Us
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-5 w-5 shrink-0 text-navy"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}