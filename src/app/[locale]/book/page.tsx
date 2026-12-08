import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { getPageCopy, getSiteSettings } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "/book", seo: STATIC_SEO.book });
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [copy, settings] = await Promise.all([
    getPageCopy("book"),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        title={locale === "ar" ? STATIC_SEO.book.h1.ar : STATIC_SEO.book.h1.en}
        body={`${locale === "ar" ? STATIC_SEO.book.intro.ar : STATIC_SEO.book.intro.en} ${pickLocale(copy, "book.subtitle", locale)}`.trim()}
      />
      <section className="mx-auto max-w-2xl px-6 py-16 lg:px-8 lg:py-24">
        <AppointmentForm whatsapp={settings.whatsapp} />
      </section>
    </>
  );
}
