import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPageCopy, getTechnologies } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";
import { CtaBand } from "@/components/sections/cta-band";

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
          {technologies.map((tech) => (
            <Link
              key={tech.id}
              href={`/technology/${tech.slug}`}
              className="group overflow-hidden rounded-[2rem] border border-border bg-cream transition hover:border-gold/40 dark:bg-card"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={tech.image}
                  alt={tl(tech.name, locale)}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-8">
                <h2 className="font-display text-2xl">
                  {tl(tech.name, locale)}
                </h2>
                <p className="mt-3 text-muted leading-relaxed">
                  {tl(tech.shortDescription, locale)}
                </p>
                <p className="mt-6 text-sm text-gold">
                  {pickLocale(copy, "technology.learnMore", locale)} →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
