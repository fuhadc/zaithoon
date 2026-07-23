import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { AppointmentForm } from "@/components/forms/appointment-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "book" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("book");

  return (
    <>
      <PageHero title={t("title")} body={t("subtitle")} />
      <section className="mx-auto max-w-2xl px-6 py-16 lg:px-8 lg:py-24">
        <AppointmentForm />
      </section>
    </>
  );
}
