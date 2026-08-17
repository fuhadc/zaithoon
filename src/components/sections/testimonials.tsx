"use client";

import { useLocale } from "next-intl";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import type { Testimonial } from "@/types";

export type TestimonialsCopy = {
  eyebrow: string;
  title: string;
  body: string;
};

export function TestimonialsSection({
  copy,
  items,
}: {
  copy: TestimonialsCopy;
  items: Testimonial[];
}) {
  const locale = useLocale();

  return (
    <section className="content-visibility-auto bg-cream py-24 dark:bg-card lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            body={copy.body}
            className="mb-16"
          />
        </Reveal>

        <Stagger className="grid gap-12 border-t border-border pt-12 lg:grid-cols-3 lg:gap-10">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <blockquote className="flex h-full flex-col">
                <p className="flex-1 font-display text-xl leading-relaxed text-foreground sm:text-[1.35rem]">
                  “{tl(item.quote, locale)}”
                </p>
                <footer className="mt-8">
                  <p className="text-sm font-medium text-foreground">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {tl(item.role, locale)}
                  </p>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
