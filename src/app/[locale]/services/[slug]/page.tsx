import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { getServiceBySlug } from "@/lib/content/db";
import { services, t as tl } from "@/lib/content";
import { LongFormDetail } from "@/components/content/long-form-detail";
import { CLINIC } from "@/constants/clinic";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: tl(service.name, locale),
    description: tl(service.summary ?? service.shortDescription, locale).slice(0, 160),
    openGraph: {
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  const t = await getTranslations("services");
  const nav = await getTranslations("nav");
  const name = tl(service.name, locale);

  return (
    <LongFormDetail
      item={service}
      locale={locale}
      labels={{
        eyebrow: t("eyebrow"),
        atAGlance: t("atAGlance"),
        onThisPage: t("onThisPage"),
        readGuide: t("readGuide"),
        faqEyebrow: t("faqEyebrow"),
        faqTitle: t("faqTitle", { name }),
        faqBody: t("faqBody"),
        book: nav("book"),
      }}
      breadcrumb={[
        { name: "Home", url: `${CLINIC.url}/${locale}` },
        { name: nav("services"), url: `${CLINIC.url}/${locale}/services` },
        { name, url: `${CLINIC.url}/${locale}/services/${service.slug}` },
      ]}
      extraFacts={service.duration ? [{ label: t("duration"), value: service.duration }] : []}
    />
  );
}
