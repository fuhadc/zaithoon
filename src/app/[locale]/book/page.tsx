import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { getPageCopy } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = await getPageCopy("book");
  return {
    title: pickLocale(copy, "book.title", locale),
    description: pickLocale(copy, "book.subtitle", locale),
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = await getPageCopy("book");

  return (
    <>
      <PageHero
        title={pickLocale(copy, "book.title", locale)}
        body={pickLocale(copy, "book.subtitle", locale)}
      />
      <section className="mx-auto max-w-2xl px-6 py-16 lg:px-8 lg:py-24">
        <AppointmentForm />
      </section>
    </>
  );
}
