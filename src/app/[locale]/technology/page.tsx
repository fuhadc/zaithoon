import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPageCopy, getTechnologies } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { SERVICE_SEO, STATIC_SEO } from "@/lib/seo/pages";
import { CtaBand } from "@/components/sections/cta-band";

const TECH_SERVICES: Record<string, string[]> = {
  "cbct-3d-imaging": ["dental-implants", "wisdom-tooth-removal", "root-canal-treatment"],
  "intraoral-3d-scanner": ["clear-aligners", "dental-crowns", "porcelain-veneers"],
  "digital-x-rays": ["dental-exam", "root-canal-treatment", "tooth-colored-fillings"],
  "laser-dentistry": ["gum-contouring", "gum-disease-treatment", "teeth-whitening"],
  "3d-printing-lab": ["retainers", "night-guards", "clear-aligners"],
  "digital-smile-design": ["smile-designing", "hollywood-smile", "porcelain-veneers"],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "/technology", seo: STATIC_SEO.technology });
}

export default async function TechnologyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const [copy, technologies] = await Promise.all([
    getPageCopy("technology"),
    getTechnologies(),
  ]);

  return (
    <>
      <PageHero
        eyebrow={pickLocale(copy, "technology.eyebrow", locale)}
        title={locale === "ar" ? STATIC_SEO.technology.h1.ar : STATIC_SEO.technology.h1.en}
        body={`${locale === "ar" ? STATIC_SEO.technology.intro.ar : STATIC_SEO.technology.intro.en} ${pickLocale(copy, "technology.body", locale)}`.trim()}
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => {
            const related = (TECH_SERVICES[tech.slug] ?? []).filter(
              (s) => SERVICE_SEO[s]?.name
            );
            const isAr = locale === "ar";
            return (
              <div
                key={tech.id}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-border bg-cream transition hover:border-gold/40 dark:bg-card"
              >
                <Link href={`/technology/${tech.slug}`} className="relative aspect-[16/10] block">
                  <Image
                    src={tech.image}
                    alt={tl(tech.name, locale)}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-8">
                  <h2 className="font-display text-2xl">
                    <Link
                      href={`/technology/${tech.slug}`}
                      className="transition hover:text-gold"
                    >
                      {tl(tech.name, locale)}
                    </Link>
                  </h2>
                  <p className="mt-3 text-muted leading-relaxed">
                    {tl(tech.shortDescription, locale)}
                  </p>
                  <p className="mt-2 text-sm text-muted/85 leading-relaxed">
                    {tl(tech.description, locale)}
                  </p>
                  {related.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {related.map((slug) => (
                        <Link
                          key={slug}
                          href={`/services/${slug}`}
                          className="rounded-full border border-border px-3 py-1 text-xs text-foreground transition hover:border-gold hover:text-gold"
                        >
                          {isAr ? SERVICE_SEO[slug].name!.ar : SERVICE_SEO[slug].name!.en}
                        </Link>
                      ))}
                    </div>
                  )}
                  <Link
                    href={`/technology/${tech.slug}`}
                    className="mt-auto inline-block pt-6 text-sm text-gold hover:underline"
                  >
                    {pickLocale(copy, "technology.learnMore", locale)} →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
