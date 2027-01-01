"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal, { useReveal } from "@/components/Reveal";

const SECTION_PAD = "py-12 sm:py-14 lg:py-16";

const SERVICE_SECTIONS = [
  {
    id: "car-towing",
    title: "Car Towing",
    description:
      "Has your car broken down or stopped starting? We can help move it safely to your home, mechanic or chosen location. Tell us where the vehicle is, its make and model, and where you need it taken. We will explain the next steps and keep you informed throughout the process.",
    image: "/images/car-towing.jpg",
    imageAlt: "Car being loaded for towing",
  },
  {
    id: "vehicle-recovery",
    title: "Accident / Vehicle Recovery",
    description:
      "A damaged or stuck vehicle needs careful handling. Share what happened, where the vehicle is and any access problems, such as a tight car park or narrow driveway. We will discuss the safest way to recover your vehicle and where you want it delivered.",
    image: "/images/recovery.jpg",
    imageAlt: "Vehicle recovery on the roadside",
  },
  {
    id: "roadside-assistance",
    title: "Roadside Assistance",
    description:
      "A flat tyre, flat battery or unexpected vehicle fault can stop your day. Contact us with your location and describe the problem. We will explain what help is available. If the issue cannot be fixed on the spot, we can discuss towing your vehicle",
    image: "/images/roadside.jpg",
    imageAlt: "Mechanic providing roadside assistance",
  },
  {
    id: "vehicle-transport",
    title: "Vehicle Transport",
    description:
      "Need to move a vehicle between homes, workshops or dealerships? We can help with planned vehicle transport. Share the pick-up and drop-off addresses, vehicle details and your preferred time. We will discuss the transport arrangements and provide a quote.",
    image: "/images/transport.jpg",
    imageAlt: "Vehicle on a transport truck",
  },
];

export default function ServicesPageContent() {
  return (
    <>
      <ServicesBanner />
      <ServicesIntro />
      {SERVICE_SECTIONS.map((service, index) => (
        <ServiceBlock key={service.id} service={service} index={index} />
      ))}
    </>
  );
}

function ServicesBanner() {
  return (
    <section
      className="relative isolate w-full min-w-0 overflow-hidden"
      aria-labelledby="services-page-title"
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
              id="services-page-title"
              className="text-balance text-3xl font-extrabold tracking-tight text-[#8A9BAE] sm:text-4xl lg:text-5xl"
            >
              Our Services
            </h1>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServicesIntro() {
  return (
    <section
      className={`overflow-x-clip bg-slate-50 ${SECTION_PAD}`}
      aria-labelledby="services-intro-heading"
    >
      <div className="mx-auto w-full min-w-0 max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.25em] text-[#8A9BAE] sm:text-sm">
            OUR SERVICES
          </p>
          <h2
            id="services-intro-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            Towing Services to Meet Your Needs
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Professional towing and vehicle transport solutions, tailored to
            your needs. Contact our team to get started.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const REVEAL_STEP =
  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0";

function revealStepClass(visible) {
  return `${REVEAL_STEP} ${
    visible
      ? "translate-y-0 opacity-100"
      : "translate-y-8 opacity-0 motion-reduce:translate-y-0"
  }`;
}

function ServiceBlock({ service, index }) {
  const { ref, visible } = useReveal();
  const imageFirst = index % 2 === 0;
  const bg = index % 2 === 0 ? "bg-white" : "bg-slate-50";

  return (
    <section
      id={service.id}
      className={`overflow-x-clip ${bg} ${SECTION_PAD} scroll-mt-[7.5rem] sm:scroll-mt-28`}
      aria-labelledby={`${service.id}-heading`}
    >
      <div
        ref={ref}
        className="mx-auto grid w-full min-w-0 max-w-[1000px] grid-cols-1 items-center gap-16 px-4 sm:px-6 md:grid-cols-2"
      >
        <div
          className={`relative w-full aspect-[5/6] overflow-hidden rounded-2xl shadow-lg shadow-navy/15 ${revealStepClass(visible)} ${
            imageFirst ? "md:order-1" : "md:order-2"
          }`}
          style={visible ? { transitionDelay: "0ms" } : undefined}
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 480px"
          />
        </div>

        <div
          className={`flex min-w-0 flex-col justify-center ${
            imageFirst ? "md:order-2" : "md:order-1"
          }`}
        >
          <h2
            id={`${service.id}-heading`}
            className={`text-2xl font-extrabold tracking-tight text-navy sm:text-3xl ${revealStepClass(visible)}`}
            style={visible ? { transitionDelay: "200ms" } : undefined}
          >
            {service.title}
          </h2>
          <p
            className={`mt-4 hyphens-none text-justify text-base leading-relaxed text-last-left text-slate-600 ${revealStepClass(visible)}`}
            style={visible ? { transitionDelay: "400ms" } : undefined}
          >
            {service.description}
          </p>
          <Link
            href="/quote"
            className={`group mt-6 inline-flex h-11 w-fit items-center justify-center gap-2 rounded-md bg-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-dark ${revealStepClass(visible)}`}
            style={visible ? { transitionDelay: "600ms" } : undefined}
          >
            View Service
            <span
              className="transition-transform group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
              aria-hidden
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
