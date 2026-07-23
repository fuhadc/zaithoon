import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDoctors } from "@/lib/content/db";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export async function DoctorIntroSection() {
  const locale = await getLocale();
  const t = await getTranslations("doctors");
  const doctors = await getDoctors();
  const lead = doctors.find((d) => d.featured) ?? doctors[0];

  return (
    <section className="bg-cream py-24 dark:bg-card lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
            <Image
              src={lead.image}
              alt={tl(lead.name, locale)}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={tl(lead.name, locale)}
            body={tl(lead.bio, locale)}
          />
          <p className="mt-4 text-sm tracking-wide text-gold">
            {tl(lead.title, locale)}
          </p>
          <div className="mt-8 flex flex-wrap gap-8 border-t border-border pt-8">
            <div>
              <p className="font-display text-3xl">{lead.experienceYears}+</p>
              <p className="mt-1 text-xs text-muted">{t("experience")}</p>
            </div>
            <div>
              <p className="font-display text-lg">{lead.languages.join(" · ")}</p>
              <p className="mt-1 text-xs text-muted">{t("languages")}</p>
            </div>
          </div>
          <Button asChild variant="default" className="mt-10">
            <Link href="/doctors">{t("viewAll")}</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
