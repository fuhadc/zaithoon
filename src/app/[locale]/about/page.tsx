import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";
import { CtaBand } from "@/components/sections/cta-band";
import { getPageCopy } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "/about", seo: STATIC_SEO.about });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = await getPageCopy("about");

  return (
    <>
      <PageHero
        eyebrow={pickLocale(copy, "about.eyebrow", locale)}
        title={locale === "ar" ? STATIC_SEO.about.h1.ar : STATIC_SEO.about.h1.en}
        body={`${locale === "ar" ? STATIC_SEO.about.intro.ar : STATIC_SEO.about.intro.en} ${pickLocale(copy, "about.body", locale)}`.trim()}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/clinic/interior-1.jpg"
            alt={locale === "ar" ? "داخل مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط" : "Inside Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat"}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="font-display text-3xl leading-snug text-foreground sm:text-4xl">
            {pickLocale(copy, "about.storyTitle", locale)}
          </p>
          <p className="mt-6 text-muted leading-relaxed">
            {pickLocale(copy, "about.storyBody1", locale)}
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            {pickLocale(copy, "about.storyBody2", locale)}
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
