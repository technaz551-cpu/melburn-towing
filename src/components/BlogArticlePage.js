"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const SECTION_PAD = "py-12 sm:py-14 lg:py-16";

export default function BlogArticlePageContent({ post }) {
  return (
    <>
      <ArticleBanner post={post} />
      <article
        className={`overflow-x-clip bg-white ${SECTION_PAD}`}
        aria-labelledby="article-title"
      >
        <div className="mx-auto w-full min-w-0 max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-lg shadow-navy/10 sm:mb-10">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                unoptimized
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <h1
              id="article-title"
              className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-4xl"
            >
              {post.title}
            </h1>
          </Reveal>
          <div className="mt-2">
            {post.body.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 40)} delayMs={120 + index * 70}>
                <p
                  className={`text-base leading-relaxed text-slate-600 sm:text-lg ${index === 0 ? "mt-6" : "mt-5"}`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 border-t border-slate-200/80 pt-8" delayMs={100}>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-[#8A9BAE]"
            >
              <span aria-hidden>←</span>
              Back to Towing Tips &amp; Updates
            </Link>
          </Reveal>
        </div>
      </article>
    </>
  );
}

function ArticleBanner({ post }) {
  return (
    <section
      className="relative isolate w-full min-w-0 overflow-hidden"
      aria-labelledby="article-banner-heading"
    >
      <div className="relative flex min-h-[min(14rem,38vh)] w-full items-center justify-center sm:min-h-[min(16rem,32vh)]">
        <Image
          src={post.image}
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-navy/50 mix-blend-multiply"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy/55 via-navy/40 to-navy/55"
          aria-hidden
        />
        <div className="relative z-10 mx-auto w-full min-w-0 max-w-4xl px-4 py-10 text-center sm:px-6 sm:py-12 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-white/75 uppercase sm:text-sm">
              Blog
            </p>
            <h2
              id="article-banner-heading"
              className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-[#8A9BAE] sm:text-3xl"
            >
              {post.title}
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  );
}