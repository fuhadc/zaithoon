"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import interior1 from "../../../public/images/clinic/interior-1.jpg";

export type AboutSectionCopy = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  imageAlt: string;
};

export function AboutSection({
  copy,
  stats,
}: {
  copy: AboutSectionCopy;
  stats: { value: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-8">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeader
              eyebrow={copy.eyebrow}
              title={copy.title}
              body={copy.body}
            />
            <Button asChild variant="outline" className="mt-8">
              <Link href="/about">{copy.cta}</Link>
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl text-foreground sm:text-3xl">
                    {stat.value}
                  </dd>
                  <p className="mt-2 text-xs leading-snug text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <Reveal delay={0.08}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[4/3]">
              <Image
                src={interior1}
                alt={copy.imageAlt}
                fill
                placeholder="blur"
                quality={70}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
