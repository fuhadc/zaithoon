"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { beforeAfter, t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export function BeforeAfterSection() {
  const t = useTranslations("beforeAfter");
  const locale = useLocale();

  return (
    <section className="content-visibility-auto bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            body={t("body")}
            className="mb-14"
          />
        </Reveal>

        <Stagger className="grid gap-10 lg:grid-cols-2">
          {beforeAfter.map((item) => (
            <StaggerItem key={item.id}>
              <div className="overflow-hidden rounded-[2rem] border border-border bg-cream dark:bg-card">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-square">
                    <Image
                      src={item.before}
                      alt={`${tl(item.title, locale)} before`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="absolute start-3 bottom-3 rounded-full bg-chocolate/80 px-3 py-1 text-[10px] tracking-widest text-warm-white uppercase">
                      {t("before")}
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
                    <span className="absolute start-3 bottom-3 rounded-full bg-gold px-3 py-1 text-[10px] tracking-widest text-chocolate uppercase">
                      {t("after")}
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
