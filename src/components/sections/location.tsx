import { getLocale, getTranslations } from "next-intl/server";
import { CLINIC } from "@/constants/clinic";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal } from "@/components/motion/reveal";

export async function LocationSection() {
  const t = await getTranslations("location");
  const locale = await getLocale();
  const isAr = locale === "ar";

  return (
    <section className="bg-cream py-24 dark:bg-card lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-4">
          <SectionHeader eyebrow={t("eyebrow")} title={t("title")} />
          <div className="mt-10 space-y-6 text-sm">
            <div>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                {t("address")}
              </p>
              <p className="mt-2 leading-relaxed text-foreground">
                {isAr ? CLINIC.address.ar : CLINIC.address.en}
              </p>
              <p className="mt-1 text-muted">
                {isAr ? CLINIC.city.ar : CLINIC.city.en}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                {t("hours")}
              </p>
              <p className="mt-2 leading-relaxed text-foreground">
                {isAr ? CLINIC.hours.ar : CLINIC.hours.en}
              </p>
            </div>
            <a
              href={`tel:${CLINIC.phone}`}
              className="inline-block text-foreground transition hover:text-gold"
            >
              {CLINIC.phoneDisplay}
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={0.1}>
          <div className="overflow-hidden rounded-[2rem] border border-border bg-background">
            <iframe
              title="Zaytoon Dental location"
              src={CLINIC.mapEmbedUrl}
              className="h-80 w-full grayscale-[30%] contrast-110 lg:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
