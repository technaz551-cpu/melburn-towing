"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const HERO_IMAGE = "/images/hero-towing.jpg";
const HERO_VIDEO = "/videos/hero.mp4";

const HERO_ANIMATE_BASE =
  "transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0";

export default function Hero() {
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setContentVisible(true);
      return;
    }
    const frame = requestAnimationFrame(() => setContentVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const animateIn = () =>
    `${HERO_ANIMATE_BASE} ${
      contentVisible
        ? "translate-y-0 opacity-100"
        : "translate-y-7 opacity-0 motion-reduce:translate-y-0"
    }`;

  return (
    <section
      className="relative isolate w-full overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="relative min-h-[calc(100dvh-4rem)] w-full lg:min-h-[calc(100dvh-4.5rem)]">
        <HeroMedia />

        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-navy/45 mix-blend-multiply"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-navy/65 via-navy/45 to-navy/30"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-navy/55 via-transparent to-navy/10"
          aria-hidden
        />

        <div className="relative z-[2] mx-auto flex h-full min-h-[inherit] w-full min-w-0 max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="min-w-0 max-w-2xl lg:max-w-3xl">
            <h1
              id="hero-heading"
              className={`${animateIn()} text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-[#8A9BAE] sm:text-5xl lg:text-6xl`}
              style={contentVisible ? { transitionDelay: "0ms" } : undefined}
            >
              Reliable Towing Services Across Melbourne
            </h1>

            <p
              className={`${animateIn()} mt-5 max-w-xl text-lg leading-relaxed text-white/85 sm:mt-6 sm:text-xl`}
              style={contentVisible ? { transitionDelay: "120ms" } : undefined}
            >
              From breakdowns to vehicle transport, we&apos;re here to help you
              get your vehicle where it needs to be.
            </p>

            <div
              className={`${animateIn()} mt-8 flex w-full min-w-0 flex-col gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8`}
              style={contentVisible ? { transitionDelay: "240ms" } : undefined}
            >
              <Link
                href="#our-services"
                className="group inline-flex items-center gap-2 text-base font-semibold text-[#8A9BAE] transition-colors hover:text-[#8A9BAE]/90"
              >
                Explore Our Services
                <ArrowRight className="transition-transform group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0" />
              </Link>
              <a
                href="tel:[Business Phone]"
                className="group inline-flex items-center gap-2 text-base font-semibold text-[#8A9BAE] transition-colors hover:text-[#8A9BAE]/90"
              >
                Call Now
                <ArrowRight className="transition-transform group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroMedia() {
  const videoRef = useRef(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [usePhotoOnly, setUsePhotoOnly] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUsePhotoOnly(true);
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    const markFailed = () => {
      setUsePhotoOnly(true);
      setVideoPlaying(false);
    };

    video.addEventListener("error", markFailed);
    video.play().catch(markFailed);

    return () => {
      video.removeEventListener("error", markFailed);
    };
  }, [usePhotoOnly]);

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="relative size-full min-h-full">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          unoptimized
          className="z-0 object-cover object-center"
          sizes="100vw"
        />
        {!usePhotoOnly && (
          <video
            ref={videoRef}
            className={`absolute inset-0 z-[1] size-full object-cover object-center transition-opacity duration-500 ${
              videoPlaying ? "opacity-100" : "opacity-0"
            }`}
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_IMAGE}
            preload="auto"
            onPlaying={() => setVideoPlaying(true)}
            onCanPlay={() => {
              const video = videoRef.current;
              if (video && !video.paused) setVideoPlaying(true);
            }}
            onError={() => {
              setUsePhotoOnly(true);
              setVideoPlaying(false);
            }}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        )}
      </div>
    </div>
  );
}

function ArrowRight({ className }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 ${className ?? ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}