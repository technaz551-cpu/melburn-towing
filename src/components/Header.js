"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SCROLL_DOWN_THRESHOLD = 8;
const SCROLL_STOP_MS = 160;
const TOP_ALWAYS_VISIBLE = 24;

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
];

function NavLink({ href, label, onClick, className = "" }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`text-sm font-medium text-navy/90 transition-colors hover:text-[#8A9BAE] ${className}`}
    >
      {label}
    </Link>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);
  const scrollStopTimer = useRef(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      setHeaderVisible(true);
    }
  }, [menuOpen]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setHeaderVisible(true);
      return;
    }

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;

      if (y <= TOP_ALWAYS_VISIBLE) {
        setHeaderVisible(true);
      } else if (delta > SCROLL_DOWN_THRESHOLD) {
        setHeaderVisible(false);
      }

      lastScrollY.current = y;

      if (scrollStopTimer.current) {
        clearTimeout(scrollStopTimer.current);
      }
      scrollStopTimer.current = setTimeout(() => {
        setHeaderVisible(true);
      }, SCROLL_STOP_MS);
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollStopTimer.current) {
        clearTimeout(scrollStopTimer.current);
      }
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const showBar = menuOpen || headerVisible;

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 w-full overflow-x-clip bg-white shadow-sm transition-transform duration-300 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 ${
          showBar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
      <div className="border-b border-slate-200/80">
        <div className="mx-auto flex h-16 min-w-0 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
          <Link
            href="/"
            className="min-w-0 shrink text-lg font-bold tracking-tight text-navy transition-colors hover:text-[#8A9BAE] sm:text-xl"
            onClick={closeMenu}
          >
            Melbourne{" "}
            <span className="font-extrabold text-navy">Towing</span>
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => (
              <NavLink key={item.href} href={item.href} label={item.label} />
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/quote"
              className="inline-flex h-10 items-center justify-center rounded-md border-2 border-navy px-4 text-sm font-semibold text-navy transition-colors hover:border-[#8A9BAE] hover:bg-[#8A9BAE] hover:text-white"
            >
              Get A Quote
            </Link>
            <Link
              href="/book"
              className="inline-flex h-10 items-center justify-center rounded-md bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-[#8A9BAE]"
            >
              Book Now
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-navy transition-colors hover:border-[#8A9BAE] hover:text-[#8A9BAE]"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`lg:hidden ${menuOpen ? "block" : "hidden"}`}
        aria-hidden={!menuOpen}
      >
        <div className="max-h-[min(28rem,calc(100dvh-4rem))] overflow-y-auto overscroll-contain border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                onClick={closeMenu}
                className="rounded-md px-3 py-2.5 text-base hover:bg-[#8A9BAE]/10 hover:text-[#8A9BAE]"
              />
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/quote"
              onClick={closeMenu}
              className="inline-flex h-11 items-center justify-center rounded-md border-2 border-navy text-sm font-semibold text-navy transition-colors hover:border-[#8A9BAE] hover:bg-[#8A9BAE] hover:text-white"
            >
              Get A Quote
            </Link>
            <Link
              href="/book"
              onClick={closeMenu}
              className="inline-flex h-11 items-center justify-center rounded-md bg-navy text-sm font-semibold text-white transition-colors hover:bg-[#8A9BAE]"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </header>
      <div className="h-16 shrink-0 lg:h-[4.5rem]" aria-hidden />
    </>
  );
}