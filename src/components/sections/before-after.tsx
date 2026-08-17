"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import type { BeforeAfterItem } from "@/types";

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
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <div className="overflow-hidden rounded-2xl border border-border bg-cream dark:bg-card">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-square">
                    <Image
                      src={item.before}
                      alt={`${tl(item.title, locale)} before`}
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
                      alt={`${tl(item.title, locale)} after`}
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
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
