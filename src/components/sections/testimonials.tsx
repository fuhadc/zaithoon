"use client";

import { useLocale, useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { testimonials, t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const locale = useLocale();

  return (
    <section className="content-visibility-auto bg-cream py-24 dark:bg-card lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            body={t("body")}
            className="mb-14"
          />
        </Reveal>

        <Stagger className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <StaggerItem key={item.id}>
              <blockquote className="flex h-full flex-col rounded-[1.75rem] border border-border bg-background p-8">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-6 flex-1 font-display text-xl leading-relaxed text-foreground">
                  “{tl(item.quote, locale)}”
                </p>
                <footer className="mt-8 border-t border-border pt-6">
                  <p className="font-medium">{item.name}</p>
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
