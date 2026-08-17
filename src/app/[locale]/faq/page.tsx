import type { Metadata } from "next";
import { getLocale, setRequestLocale } from "next-intl/server";
import { t as tl } from "@/lib/content";
import { getFaqs, getPageCopy } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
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
  const copy = await getPageCopy("faq");
  return {
    title: pickLocale(copy, "faq.title", locale),
    description: pickLocale(copy, "faq.body", locale),
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const [copy, faqs] = await Promise.all([getPageCopy("faq"), getFaqs()]);

  const jsonLd = faqJsonLd(
    faqs.map((f) => ({
      question: tl(f.question, locale),
      answer: tl(f.answer, locale),
    }))
  );

  const sectionCopy = {
    eyebrow: pickLocale(copy, "faq.eyebrow", locale),
    title: pickLocale(copy, "faq.title", locale),
    body: pickLocale(copy, "faq.body", locale),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={sectionCopy.eyebrow}
        title={sectionCopy.title}
        body={sectionCopy.body}
      />
      <div className="-mt-8">
        <FaqSection items={faqs} copy={sectionCopy} />
      </div>
      <CtaBand />
    </>
  );
}
