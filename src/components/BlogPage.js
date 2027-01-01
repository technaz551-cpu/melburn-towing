"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { BLOG_POSTS } from "@/lib/blogPosts";

export default function BlogPageContent() {
  return (
    <>
      <BlogHero />
      <section
        className="overflow-x-clip bg-white pt-12 pb-12 lg:pt-24 lg:pb-24"
        aria-labelledby="blog-posts-heading"
      >
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="blog-posts-heading" className="sr-only">
            Blog posts
          </h2>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:gap-10">
            {BLOG_POSTS.map((post, index) => (
              <li key={post.slug} className="h-full">
                <Reveal className="h-full" delayMs={index * 90}>
                  <BlogCard post={post} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function BlogHero() {
  return (
    <section
      className="relative isolate w-full overflow-x-clip bg-gradient-to-b from-[#061428] via-navy to-[#0a2744] text-white"
      aria-labelledby="blog-page-title"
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
            id="blog-page-title"
            className="text-balance text-3xl font-extrabold tracking-tight text-[#8A9BB0] sm:text-4xl lg:text-5xl"
          >
            Towing Tips &amp; Updates
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white sm:mt-4 sm:text-lg">
            Find helpful information about towing, breakdown preparation and
            arranging vehicle transport.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function BlogCard({ post }) {
  const href = `/blog/${post.slug}`;

  return (
    <Link href={href} className="block h-full min-h-full w-full">
      <article className="group flex h-full min-h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-1.5 hover:border-navy/15 hover:shadow-lg hover:shadow-navy/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        <div className="relative h-56 w-full shrink-0 overflow-hidden bg-slate-200 sm:h-64">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            unoptimized
            className="object-cover object-center transition duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden p-5 sm:p-6">
          <div
            className="absolute inset-0 translate-y-full bg-[#0B1F3A] transition-transform duration-[400ms] ease-out group-hover:translate-y-0 motion-reduce:transition-none"
            aria-hidden
          />
          <div className="relative z-10 flex min-h-0 flex-1 flex-col">
            <div className="mb-2 flex h-8 shrink-0 items-center" aria-hidden>
              <BlogPostIcon className="h-7 w-7 text-white opacity-0 transition-opacity duration-[400ms] ease-out group-hover:opacity-100" />
            </div>
            <h3 className="line-clamp-3 min-h-[4.5rem] text-lg font-bold leading-snug text-navy transition-colors duration-[400ms] ease-out group-hover:text-white sm:min-h-[5rem] sm:text-xl">
              {post.title}
            </h3>
            <p className="mt-3 line-clamp-4 min-h-[5.5rem] flex-1 text-sm leading-relaxed text-slate-600 transition-colors duration-[400ms] ease-out group-hover:text-white/90 sm:min-h-[6rem] sm:text-base">
              {post.description}
            </p>
            <div className="mt-auto shrink-0 border-t border-slate-200/80 pt-4 transition-colors duration-[400ms] ease-out group-hover:border-white/35">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors duration-[400ms] ease-out group-hover:text-white">
                Read More
                <span
                  className="inline-block transition-transform duration-[400ms] ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                  aria-hidden
                >
                  →
                </span>
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

function BlogPostIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}