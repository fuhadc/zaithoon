"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Link } from "@/i18n/navigation";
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

  return (
    <section className="content-visibility-auto bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            body={copy.body}
            className="mb-14"
          />
        </Reveal>

        <Stagger className="grid gap-10 lg:grid-cols-2">
          {items.map((item, index) => {
            const title = tl(item.title, locale).replace(/\s+/g, " ").trim();
            const treatment = tl(item.treatment, locale).replace(/\s+/g, " ").trim();
            const isAr = locale === "ar";
            const caseLabel = isAr ? `الحالة ${index + 1}` : `case ${index + 1}`;
            const describe = [title, treatment].filter(Boolean).join(isAr ? "، " : ", ");
            const altBefore = isAr
              ? `${describe}، ${caseLabel}: قبل العلاج`
              : `${describe}, ${caseLabel}: before treatment`;
            const altAfter = isAr
              ? `${describe}، ${caseLabel}: بعد العلاج`
              : `${describe}, ${caseLabel}: after treatment`;
            const service = serviceFor(item.title.en || title);
            return (
            <StaggerItem key={item.id}>
              <div className="overflow-hidden rounded-2xl border border-border bg-cream dark:bg-card">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-square">
                    <Image
                      src={item.before}
                      alt={altBefore}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="absolute start-3 bottom-3 bg-[#150e0c]/85 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#faf8f5] uppercase">
                      {copy.before}
                    </span>
                  </div>
                  <div className="relative aspect-square">
                    <Image
                      src={item.after}
                      alt={altAfter}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="absolute start-3 bottom-3 bg-gold px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#150e0c] uppercase">
                      {copy.after}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl">
                    {tl(item.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {tl(item.treatment, locale)}
                  </p>
                  {service && (
                    <Link
                      href={`/services/${service}`}
                      className="mt-3 inline-block text-sm text-foreground underline decoration-gold underline-offset-4 hover:text-gold"
                    >
                      {isAr ? `عن ${title}` : `About ${title.toLowerCase()}`}
                    </Link>
                  )}
                </div>
              </div>
            </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
