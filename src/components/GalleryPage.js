"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import Reveal from "@/components/Reveal";

const SECTION_PAD = "py-12 sm:py-14 lg:py-16";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "tow-trucks", label: "Tow Trucks" },
  { id: "vehicles-equipment", label: "Vehicles & Equipment" },
  { id: "our-team", label: "Our Team" },
  { id: "work-in-action", label: "Work in Action" },
];

const GALLERY_ITEMS = [
  {
    id: 1,
    src: "/images/gallery/1.jpg",
    alt: "Tow truck on the road",
    category: "tow-trucks",
  },
  {
    id: 2,
    src: "/images/gallery/2.jpg",
    alt: "Flatbed tow truck loading a vehicle",
    category: "tow-trucks",
  },
  {
    id: 3,
    src: "/images/gallery/3.jpg",
    alt: "Recovery equipment at a roadside scene",
    category: "vehicles-equipment",
  },
  {
    id: 4,
    src: "/images/gallery/4.jpg",
    alt: "Vehicle positioned for transport",
    category: "vehicles-equipment",
  },
  {
    id: 5,
    src: "/images/gallery/5.jpg",
    alt: "Team member assisting at a breakdown",
    category: "our-team",
  },
  {
    id: 6,
    src: "/images/gallery/6.jpg",
    alt: "Operator preparing a vehicle for towing",
    category: "our-team",
  },
  {
    id: 7,
    src: "/images/gallery/7.jpg",
    alt: "Vehicle recovery in progress",
    category: "work-in-action",
  },
  {
    id: 8,
    src: "/images/gallery/8.jpg",
    alt: "Car being loaded for towing",
    category: "work-in-action",
  },
];

export default function GalleryPageContent() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || filteredItems.length === 0) return current;
      return (current - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || filteredItems.length === 0) return current;
      return (current + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  useEffect(() => {
    if (lightboxIndex !== null && lightboxIndex >= filteredItems.length) {
      setLightboxIndex(filteredItems.length > 0 ? 0 : null);
    }
  }, [filteredItems.length, lightboxIndex]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <GalleryHero />
      <section
        className={`overflow-x-clip bg-white ${SECTION_PAD}`}
        aria-labelledby="gallery-grid-heading"
      >
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "border-navy bg-navy text-white shadow-md shadow-navy/15"
                      : "border-slate-200/90 bg-slate-50/80 text-navy hover:border-[#8A9BAE] hover:bg-[#8A9BAE]/10 hover:text-navy"
                  }`}
                  aria-pressed={isActive}
                >
                  {filter.label}
                </button>
              );
            })}
          </Reveal>

          <h2 id="gallery-grid-heading" className="sr-only">
            Gallery photos
          </h2>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {filteredItems.map((item, index) => (
              <li key={item.id}>
                <Reveal delayMs={index * 70}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-sm shadow-navy/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#8A9BAE]/50 hover:shadow-lg hover:shadow-navy/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      unoptimized
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/15 motion-reduce:transition-none" />
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {activeItem && lightboxIndex !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            type="button"
            className="absolute inset-0 bg-navy/90 backdrop-blur-[2px]"
            aria-label="Close preview"
            onClick={closeLightbox}
          />
          <div className="relative z-10 flex w-full max-w-5xl flex-col items-stretch">
            <GalleryLightboxImage item={activeItem} />
            <div className="mt-4 flex items-center justify-center gap-3">
              <IconButton label="Previous image" onClick={showPrev}>
                <ChevronLeftIcon />
              </IconButton>
              <IconButton label="Close preview" onClick={closeLightbox}>
                <CloseIcon />
              </IconButton>
              <IconButton label="Next image" onClick={showNext}>
                <ChevronRightIcon />
              </IconButton>
            </div>
            <p className="mt-3 text-center text-sm text-white/80">
              {lightboxIndex + 1} / {filteredItems.length}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

function GalleryHero() {
  return (
    <section
      className="relative isolate w-full overflow-x-clip bg-gradient-to-b from-[#061428] via-navy to-[#0a2744] text-white"
      aria-labelledby="gallery-page-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-dark/90 via-navy to-[#0c2d52]/95"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_42%,rgba(191,219,254,0.2),rgba(255,255,255,0.07)_38%,transparent_72%)]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-3xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8 lg:py-11">
        <Reveal>
          <h1
            id="gallery-page-title"
            className="text-balance text-3xl font-extrabold tracking-tight text-[#8A9BB0] sm:text-4xl lg:text-5xl"
          >
            Our Gallery
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white sm:mt-4 sm:text-lg">
            Take a look at our vehicles, equipment and day-to-day towing and
            transport work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function GalleryLightboxImage({ item }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/20 bg-navy shadow-2xl shadow-black/40 sm:aspect-[16/9]">
      <Image
        src={item.src}
        alt={item.alt}
        fill
        unoptimized
        className="object-contain object-center"
        sizes="(max-width: 1024px) 100vw, 80vw"
        priority
      />
    </div>
  );
}

function IconButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-navy"
    >
      {children}
    </button>
  );
}

function ChevronLeftIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
    </svg>
  );
}