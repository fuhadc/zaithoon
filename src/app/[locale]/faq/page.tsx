import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { faqs, t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";
import { FaqSection } from "@/components/sections/faq";
import { faqJsonLd } from "@/lib/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });
  return { title: t("title"), description: t("body") };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const t = await getTranslations("faq");

  const jsonLd = faqJsonLd(
    faqs.map((f) => ({
      question: tl(f.question, locale),
      answer: tl(f.answer, locale),
    }))
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero eyebrow={t("eyebrow")} title={t("title")} body={t("body")} />
      <div className="-mt-8">
        <FaqSection />
      </div>
      <CtaBand />
    </>
  );
}
