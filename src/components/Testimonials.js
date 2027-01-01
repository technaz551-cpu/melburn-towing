"use client";

import Reveal from "@/components/Reveal";

const PLACEHOLDER_SLOTS = 3;

export default function Testimonials() {
  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2
            id="testimonials-heading"
            className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl"
          >
            What Our Customers Say
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Customer feedback helps others understand what it is like to arrange
            a towing service with Melbourne Towing.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Only real testimonials with name or initials (with permission) and
            genuine star ratings.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 md:grid-cols-3 md:gap-8">
          {Array.from({ length: PLACEHOLDER_SLOTS }).map((_, index) => (
            <li key={index}>
              <Reveal delayMs={index * 100}>
                <TestimonialPlaceholder />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TestimonialPlaceholder() {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-navy/15 hover:bg-white hover:shadow-lg hover:shadow-navy/5 motion-reduce:hover:translate-y-0 sm:p-7">
      <p className="text-sm font-medium text-navy/70">[Star rating]</p>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
        [Customer comment]
      </blockquote>
      <figcaption className="mt-5 border-t border-slate-200/80 pt-4">
        <p className="font-semibold text-navy">[Name or initials]</p>
      </figcaption>
    </figure>
  );
}