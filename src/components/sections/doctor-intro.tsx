import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDoctors, getMergedPageCopy } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { realDoctors } from "@/lib/content/doctor-links";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export async function DoctorIntroSection() {
  const locale = await getLocale();
  const [copy, doctors] = await Promise.all([
    getMergedPageCopy(),
    getDoctors(),
  ]);
  const real = realDoctors(doctors);
  const lead = real.find((d) => d.featured) ?? real[0];
  if (!lead) return null;

  return (
    <section className="bg-cream py-24 dark:bg-card lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={lead.image}
              alt={tl(lead.name, locale)}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-6 bg-gold" aria-hidden />
            <p className="text-[11px] tracking-[0.18em] text-muted uppercase">
              {pickLocale(copy, "doctors.eyebrow", locale)}
            </p>
          </div>
          <p className="text-sm text-muted">{tl(lead.title, locale)}</p>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-[2.75rem]">
            {tl(lead.name, locale)}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {tl(lead.bio, locale)}
          </p>
          <div className="mt-8 flex flex-wrap gap-10 border-t border-border pt-8">
            <div>
              <p className="font-display text-2xl">{lead.experienceYears}+</p>
              <p className="mt-1 text-xs text-muted">
                {pickLocale(copy, "doctors.experience", locale)}
              </p>
            </div>
            <div>
              <p className="text-sm tracking-wide text-foreground">
                {lead.languages.join(" · ")}
              </p>
              <p className="mt-1 text-xs text-muted">
                {pickLocale(copy, "doctors.languages", locale)}
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="mt-10">
            <Link href="/doctors">
              {pickLocale(copy, "doctors.viewAll", locale)}
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
