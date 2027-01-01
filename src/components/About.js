"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const CHECKPOINTS = [
  "Clear communication throughout your enquiry",
  "Understanding your vehicle and trip requirements",
  "Helping arrange the appropriate towing or transport service",
];

export default function About() {
  return (
    <section
      className="bg-slate-50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative mx-auto aspect-[4/5] w-full min-w-0 max-w-lg overflow-hidden rounded-2xl shadow-lg shadow-navy/10 lg:mx-0 lg:max-w-none lg:min-h-full">
          <Image
            src="/images/hero-towing.jpg"
            alt="[Business photo]"
            fill
            unoptimized
            className="object-cover transition duration-500 hover:scale-[1.02] motion-reduce:hover:scale-100"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0 bg-navy/20 mix-blend-multiply"
            aria-hidden
          />
        </Reveal>

        <Reveal
          delayMs={100}
          className="flex flex-col justify-center lg:py-4"
        >
          <h2
            id="about-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            About Melbourne Towing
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
            {CHECKPOINTS.map((item) => (
              <li
                key={item}
                className="flex min-w-0 gap-2.5 text-sm font-medium text-navy sm:text-base"
              >
                <CheckIcon />
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-8 inline-flex h-11 w-fit items-center justify-center rounded-md border-2 border-navy px-6 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            Learn More About Us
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