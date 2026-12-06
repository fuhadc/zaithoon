"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal } from "@/components/motion/reveal";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { BeforeAfterItem } from "@/types";

/** Links each before-and-after case to the service it proves. */
function serviceFor(title: string): string | undefined {
  const t = title.toLowerCase();
  if (/ortho|brace|align|تقويم/.test(t)) return "orthodontics";
  if (/crown|تاج|تيجان/.test(t)) return "dental-crowns";
  if (/scal|polish|clean|تنظيف|جير/.test(t)) return "teeth-scaling-polishing";
  if (/implant|زراعة/.test(t)) return "dental-implants";
  if (/veneer|قشور/.test(t)) return "porcelain-veneers";
  if (/whiten|تبييض/.test(t)) return "teeth-whitening";
  if (/smile|ابتسامة/.test(t)) return "smile-designing";
  return undefined;
}

export type BeforeAfterCopy = {
  eyebrow: string;
  title: string;
  body: string;
  before: string;
  after: string;
};

export function BeforeAfterSection({
  copy,
  items,
}: {
  copy: BeforeAfterCopy;
  items: BeforeAfterItem[];
}) {
  const locale = useLocale();
  const isAr = locale === "ar";
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const selectCase = useCallback((index: number) => {
    setActiveIndex(index);
    setPosition(50);
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  if (!items.length) return null;

  const safeIndex = activeIndex % items.length;
  const current = items[safeIndex];
  const title = tl(current.title, locale).replace(/\s+/g, " ").trim();
  const treatment = tl(current.treatment, locale).replace(/\s+/g, " ").trim();
  const caseLabel = isAr ? `الحالة ${safeIndex + 1}` : `case ${safeIndex + 1}`;
  const describe = [title, treatment].filter(Boolean).join(isAr ? "، " : ", ");
  const altBefore = isAr
    ? `${describe}، ${caseLabel}: قبل العلاج`
    : `${describe}, ${caseLabel}: before treatment`;
  const altAfter = isAr
    ? `${describe}، ${caseLabel}: بعد العلاج`
    : `${describe}, ${caseLabel}: after treatment`;
  const service = serviceFor(current.title.en || title);

  const goPrev = () =>
    selectCase((safeIndex - 1 + items.length) % items.length);
  const goNext = () => selectCase((safeIndex + 1) % items.length);

  return (
    <section
      id="before-after"
      className="content-visibility-auto bg-background py-24 lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            body={copy.body}
            className="mb-10"
          />
        </Reveal>

        <div
          className="mb-5 flex flex-wrap items-center gap-4 sm:gap-5"
          role="tablist"
          aria-label={copy.title}
        >
          {items.map((item, idx) => {
            const active = idx === safeIndex;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCase(idx)}
                className={cn(
                  "cursor-pointer border-b-2 pb-1 text-xs tabular-nums tracking-[0.14em] transition-colors",
                  active
                    ? "border-foreground font-semibold text-foreground"
                    : "border-transparent text-muted/65 hover:text-foreground"
                )}
              >
                {num}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#150e0c] p-1.5 shadow-[0_24px_60px_-15px_rgba(21,14,12,0.35)] sm:p-2">
          <div
            ref={stageRef}
            dir="ltr"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setIsDragging(true);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDragging && e.buttons !== 1) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-lg bg-[#0d0907] select-none touch-pan-y"
          >
            {/* After image (base layer) */}
            <Image
              key={`after-${current.id}`}
              src={current.after}
              alt={altAfter}
              fill
              draggable={false}
              className="pointer-events-none object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />

            {/* Before image (clipped left layer) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                key={`before-${current.id}`}
                src={current.before}
                alt={altBefore}
                fill
                draggable={false}
                className="pointer-events-none object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>

            {/* Subtle top-left editorial corner mark */}
            <span
              aria-hidden
              className="pointer-events-none absolute top-3 left-3 z-10 h-4 w-4 border-t border-l border-gold/80"
            />

            {/* Vertical divider + center drag handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
              style={{ left: `${position}%` }}
            >
              <div className="mx-auto h-full w-[1.5px] bg-gold shadow-[0_0_8px_rgba(0,0,0,0.55)]" />
              <div
                role="slider"
                tabIndex={0}
                aria-label={isAr ? "مقارنة قبل وبعد" : "Before and after comparison slider"}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                onKeyDown={(e) => {
                  const step = e.shiftKey ? 10 : 3;
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    setPosition((p) => Math.max(0, p - step));
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    setPosition((p) => Math.min(100, p + step));
                  }
                }}
                className="pointer-events-auto absolute top-1/2 left-1/2 flex h-9 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 bg-[#150e0c]/95 text-[#faf8f5] shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5"
                  aria-hidden
                >
                  <path
                    d="M6 5L3.5 8L6 11M10 5L12.5 8L10 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Corner labels */}
            <span
              className={cn(
                "pointer-events-none absolute bottom-3.5 left-3.5 z-10 rounded border border-white/10 bg-[#150e0c]/80 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-[#faf8f5] uppercase backdrop-blur-sm transition-opacity duration-200",
                position < 12 ? "opacity-0" : "opacity-100"
              )}
            >
              {copy.before}
            </span>
            <span
              className={cn(
                "pointer-events-none absolute right-3.5 bottom-3.5 z-10 rounded border border-white/10 bg-[#150e0c]/80 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-[#faf8f5] uppercase backdrop-blur-sm transition-opacity duration-200",
                position > 88 ? "opacity-0" : "opacity-100"
              )}
            >
              {copy.after}
            </span>
          </div>
        </div>

        {/* Bottom case title & Previous/Next controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
              {title}
            </h3>
            {treatment && (
              <span className="text-xs text-muted">{treatment}</span>
            )}
            {service && (
              <Link
                href={`/services/${service}`}
                className="text-xs text-foreground underline decoration-gold underline-offset-4 hover:text-gold"
              >
                {isAr ? `عن ${title}` : `About ${title.toLowerCase()}`}
              </Link>
            )}
          </div>

          {items.length > 1 && (
            <div className="flex items-center gap-5 text-xs">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex cursor-pointer items-center gap-1.5 text-muted transition-colors hover:text-foreground"
              >
                {isAr ? (
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                )}
                <span>{isAr ? "السابق" : "Previous"}</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex cursor-pointer items-center gap-1.5 text-muted transition-colors hover:text-foreground"
              >
                <span>{isAr ? "التالي" : "Next"}</span>
                {isAr ? (
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
