import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { getTechnologyBySlug } from "@/lib/content/db";
import { technologies } from "@/lib/content/technology";
import { t as tl } from "@/lib/content";
import { LongFormDetail } from "@/components/content/long-form-detail";
import { CLINIC } from "@/constants/clinic";

export function generateStaticParams() {
  return technologies.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const tech = await getTechnologyBySlug(slug);
  if (!tech) return {};
  return {
    title: tl(tech.name, locale),
    description: tl(tech.summary ?? tech.shortDescription, locale).slice(0, 160),
    openGraph: {
      images: [tech.image],
    },
  };
}

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const tech = await getTechnologyBySlug(slug);
  if (!tech) notFound();
  const t = await getTranslations("services");
  const tt = await getTranslations("technology");
  const nav = await getTranslations("nav");
  const name = tl(tech.name, locale);

  return (
    <LongFormDetail
      item={tech}
      locale={locale}
      labels={{
        eyebrow: tt("eyebrow"),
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
        { name: nav("technology"), url: `${CLINIC.url}/${locale}/technology` },
        { name, url: `${CLINIC.url}/${locale}/technology/${tech.slug}` },
      ]}
    />
  );
}
