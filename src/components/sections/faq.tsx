"use client";

import { useLocale } from "next-intl";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal } from "@/components/motion/reveal";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

export type FaqSectionCopy = {
  eyebrow: string;
  title: string;
  body: string;
};

export function FaqSection({
  limit,
  copy,
  items,
  className,
}: {
  className?: string;
  limit?: number;
  copy: FaqSectionCopy;
  items: FaqItem[];
}) {
  const locale = useLocale();
  const list = limit ? items.slice(0, limit) : items;

  return (
    <section
      id="faq"
      className={cn("content-visibility-auto bg-background py-24 lg:py-32", className)}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            body={copy.body}
          />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          {/* Answers are always open and in the server HTML, so search engines and AI crawlers can read them. */}
          <dl className="w-full divide-y divide-border border-y border-border">
            {list.map((item) => (
              <div key={item.id} className="py-6">
                <dt>
                  <h3 className="font-display text-lg text-foreground">
                    {tl(item.question, locale)}
                  </h3>
                </dt>
                <dd className="mt-3 leading-relaxed text-muted">
                  {tl(item.answer, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
