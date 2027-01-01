import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { getTechnologyBySlug } from "@/lib/content/db";
import { technologies } from "@/lib/content/technology";
import { t as tl } from "@/lib/content";
import { LongFormDetail } from "@/components/content/long-form-detail";
import { CLINIC } from "@/constants/clinic";
import { buildMetadata } from "@/lib/seo/metadata";
import { TECHNOLOGY_SEO, type PageSeo } from "@/lib/seo/pages";

function techSeo(tech: { slug: string; name: { en: string; ar: string } }): PageSeo {
  const known = TECHNOLOGY_SEO[tech.slug];
  if (known) return known;
  const en = tech.name.en;
  const ar = tech.name.ar || en;
  return {
    title: {
      en: `Best ${en} in Al Amerat, Muscat | Zaytoon Dental`,
      ar: `أفضل ${ar} في العامرات، مسقط | مركز زيتون لطب الأسنان والتقويم`,
    },
    description: {
      en: `${en} at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat. See how it helps your treatment, then book a consultation.`,
      ar: `${ar} في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط. تعرّف كيف يساعد علاجك، ثم احجز استشارتك.`,
    },
    h1: { en: `${en} in Al Amerat, Muscat`, ar: `${ar} في العامرات، مسقط` },
    intro: {
      en: `We use ${en} at our clinic in Al Amerat, Muscat.`,
      ar: `نستخدم ${ar} في عيادتنا في العامرات، مسقط.`,
    },
  };
}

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
  return buildMetadata({
    locale,
    path: `/technology/${tech.slug}`,
    seo: techSeo(tech),
    image: tech.image,
  });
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
  const seo = techSeo(tech);

  return (
    <LongFormDetail
      item={tech}
      locale={locale}
      heading={locale === "ar" ? seo.h1.ar : seo.h1.en}
      intro={locale === "ar" ? seo.intro.ar : seo.intro.en}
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
