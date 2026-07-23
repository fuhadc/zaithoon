"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const frames = 48;
    const tick = () => {
      frame += 1;
      setValue(Math.round((to * frame) / frames));
      if (frame < frames) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const t = useTranslations("about");
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeader
              eyebrow={t("eyebrow")}
              title={t("title")}
              body={t("body")}
            />
            <Button asChild variant="outline" className="mt-8">
              <Link href="/about">{t("cta")}</Link>
            </Button>
          </Reveal>

          <Stagger className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-10">
            <StaggerItem>
              <p className="font-display text-3xl text-foreground sm:text-4xl">
                <Counter to={12000} suffix="+" />
              </p>
              <p className="mt-2 text-xs tracking-wide text-muted">
                {t("statPatients")}
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-display text-3xl text-foreground sm:text-4xl">
                <Counter to={18} suffix="+" />
              </p>
              <p className="mt-2 text-xs tracking-wide text-muted">
                {t("statYears")}
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-display text-3xl text-foreground sm:text-4xl">
                <Counter to={8} />
              </p>
              <p className="mt-2 text-xs tracking-wide text-muted">
                {t("statSpecialists")}
              </p>
            </StaggerItem>
          </Stagger>
        </div>

        <div className="relative lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/3]">
              <Image
                src="/images/clinic/interior-1.jpg"
                alt={locale === "ar" ? "داخل العيادة" : "Clinic interior"}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/40 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -start-4 hidden w-48 overflow-hidden rounded-3xl border border-border shadow-2xl sm:block lg:-start-10 lg:w-56">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/clinic/interior-2.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="224px"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
