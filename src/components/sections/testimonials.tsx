"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { t as tl } from "@/lib/content";
import { CLINIC } from "@/constants/clinic";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

export type TestimonialsCopy = {
  eyebrow: string;
  title: string;
  body: string;
};

function GoogleMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function StarRow({ rating }: { rating: number }) {
  const count = Math.max(1, Math.min(5, Math.round(rating || 5)));
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="currentColor"
          className={cn(
            "h-4 w-4",
            i < count ? "text-[#f5a623]" : "text-border"
          )}
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 0 0-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.28-3.957Z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection({
  copy,
  items,
}: {
  copy: TestimonialsCopy;
  items: Testimonial[];
}) {
  const locale = useLocale();
  const isAr = locale === "ar";
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items.length) return null;

  const safeIndex = activeIndex % items.length;
  const current = items[safeIndex];
  const avg =
    items.reduce((sum, item) => sum + (item.rating || 5), 0) / items.length;
  const quote = tl(current.quote, locale).trim();
  const role = tl(current.role, locale).trim();
  const initial = (current.name.trim()[0] || "Z").toUpperCase();

  const goPrev = () =>
    setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const goNext = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <section className="content-visibility-auto bg-cream py-24 dark:bg-card lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-display text-3xl leading-[1.15] tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.75rem]">
              {copy.title}
            </h2>
            {copy.body && (
              <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                {copy.body}
              </p>
            )}
          </div>
        </Reveal>

        {/* Google Reviews Summary Card */}
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-between gap-5 rounded-2xl border border-border/80 bg-[#FAF8F5] px-6 py-5 shadow-sm sm:flex-row dark:bg-[#221913]">
          <div className="text-center sm:text-start">
            <div className="inline-flex items-center gap-2">
              <GoogleMark className="h-5 w-5" />
              <span className="text-base font-semibold text-foreground">
                {isAr ? "تقييمات جوجل" : "Reviews"}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-center gap-2.5 sm:justify-start">
              <span className="text-xl font-bold tabular-nums text-foreground">
                {avg.toFixed(1)}
              </span>
              <StarRow rating={avg} />
            </div>
          </div>

          <a
            href={CLINIC.mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#150e0c] px-5 py-2.5 text-sm font-medium text-[#faf8f5] transition hover:opacity-90 dark:bg-[#faf8f5] dark:text-[#150e0c]"
          >
            <GoogleMark className="h-4 w-4" />
            <span>
              {isAr ? "أضف تقييمك على جوجل" : "Leave a Review on Google"}
            </span>
          </a>
        </div>

        {/* Single Review Carousel Card */}
        <div className="relative mx-auto mt-6 max-w-2xl">
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label={isAr ? "التقييم السابق" : "Previous review"}
                className="absolute top-1/2 -start-3 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#3d352e] text-[#faf8f5] shadow-md transition hover:bg-[#150e0c] sm:-start-4.5"
              >
                {isAr ? (
                  <ChevronRight className="h-4 w-4" aria-hidden />
                ) : (
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                )}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={isAr ? "التقييم التالي" : "Next review"}
                className="absolute top-1/2 -end-3 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#3d352e] text-[#faf8f5] shadow-md transition hover:bg-[#150e0c] sm:-end-4.5"
              >
                {isAr ? (
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                ) : (
                  <ChevronRight className="h-4 w-4" aria-hidden />
                )}
              </button>
            </>
          )}

          <article className="rounded-2xl border border-border/80 bg-[#FAF8F5] px-8 py-7 shadow-sm sm:px-10 sm:py-8 dark:bg-[#221913]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#4a423b] text-base font-semibold text-[#faf8f5]">
                  {current.image ? (
                    <Image
                      src={current.image}
                      alt={current.name}
                      fill
                      className="rounded-full object-cover"
                      sizes="44px"
                    />
                  ) : (
                    <span>{initial}</span>
                  )}
                  <span className="absolute -end-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow">
                    <GoogleMark className="h-2.5 w-2.5" />
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {current.name}
                  </h3>
                  <p className="text-xs text-muted">
                    {role || (isAr ? "تقييم جوجل" : "Google Review")}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-cream/80 px-3 py-1 text-xs font-medium text-muted dark:bg-[#2d221a]">
                <GoogleMark className="h-3.5 w-3.5" />
                <span>Google</span>
              </span>
            </div>

            <div className="mt-4">
              <StarRow rating={current.rating} />
            </div>

            <blockquote className="mt-3.5">
              <p className="whitespace-pre-line text-[15px] leading-relaxed text-foreground/90">
                {quote}
              </p>
            </blockquote>
          </article>

          {items.length > 1 && (
            <div
              className="mt-4 flex items-center justify-center gap-2"
              role="tablist"
              aria-label={copy.title}
            >
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  aria-label={`${isAr ? "تقييم" : "Review"} ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === safeIndex
                      ? "w-5 bg-foreground"
                      : "w-2 bg-border hover:bg-muted"
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
