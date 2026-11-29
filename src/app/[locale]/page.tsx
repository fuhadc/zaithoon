import dynamic from "next/dynamic";
import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { DoctorIntroSection } from "@/components/sections/doctor-intro";
import { TeamSection } from "@/components/sections/team";
import { ServicesSection } from "@/components/sections/services";
import {
  getBeforeAfter,
  getFaqs,
  getMergedPageCopy,
  getSiteSettings,
  getTestimonials,
} from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";
import { faqJsonLd } from "@/lib/seo/json-ld";
import { t as tl } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "", seo: STATIC_SEO.home });
}

const BeforeAfterSection = dynamic(() =>
  import("@/components/sections/before-after").then((m) => m.BeforeAfterSection)
);
const TestimonialsSection = dynamic(() =>
  import("@/components/sections/testimonials").then((m) => m.TestimonialsSection)
);
const FaqSection = dynamic(() =>
  import("@/components/sections/faq").then((m) => m.FaqSection)
);
const LocationSection = dynamic(() =>
  import("@/components/sections/location").then((m) => m.LocationSection)
);
const BlogTeaserSection = dynamic(() =>
  import("@/components/sections/blog-teaser").then((m) => m.BlogTeaserSection)
);
const CtaBand = dynamic(() =>
  import("@/components/sections/cta-band").then((m) => m.CtaBand)
);

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [copy, settings, faqs, testimonials, beforeAfter] = await Promise.all([
    getMergedPageCopy(),
    getSiteSettings(),
    getFaqs(),
    getTestimonials(),
    getBeforeAfter(),
  ]);

  const homeFaqs = faqs.slice(0, 5);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqJsonLd(
              homeFaqs.map((f) => ({
                question: tl(f.question, locale),
                answer: tl(f.answer, locale),
              }))
            )
          ),
        }}
      />
      <HeroSection
        whatsapp={settings.whatsapp}
        copy={{
          eyebrow: pickLocale(copy, "hero.eyebrow", locale),
          headline: locale === "ar" ? STATIC_SEO.home.h1.ar : STATIC_SEO.home.h1.en,
          subhead: `${locale === "ar" ? STATIC_SEO.home.intro.ar : STATIC_SEO.home.intro.en} ${pickLocale(copy, "hero.subhead", locale)}`.trim(),
          book: pickLocale(copy, "hero.book", locale),
          whatsapp: pickLocale(copy, "hero.whatsapp", locale),
          scroll: pickLocale(copy, "hero.scroll", locale),
          imageAlt:
            locale === "ar"
              ? "مكتب الاستقبال في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط"
              : "Reception desk at Zaytoon Dental & Orthodontic Center in Al Amerat, Muscat",
        }}
      />
      <AboutSection
        copy={{
          eyebrow: pickLocale(copy, "about.eyebrow", locale),
          title: pickLocale(copy, "about.title", locale),
          body: pickLocale(copy, "about.body", locale),
          cta: pickLocale(copy, "about.cta", locale),
          imageAlt:
            locale === "ar"
              ? "داخل مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط"
              : "Inside Zaytoon Dental & Orthodontic Center in Al Amerat, Muscat",
        }}
        stats={[
          {
            value: settings.stats.patients,
            label: pickLocale(copy, "about.statPatients", locale),
          },
          {
            value: settings.stats.years,
            label: pickLocale(copy, "about.statYears", locale),
          },
          {
            value: settings.stats.specialists,
            label: pickLocale(copy, "about.statSpecialists", locale),
          },
        ]}
      />
      <DoctorIntroSection />
      <TeamSection />
      <ServicesSection />
      <BeforeAfterSection
        items={beforeAfter}
        copy={{
          eyebrow: pickLocale(copy, "beforeAfter.eyebrow", locale),
          title: pickLocale(copy, "beforeAfter.title", locale),
          body: pickLocale(copy, "beforeAfter.body", locale),
          before: pickLocale(copy, "beforeAfter.before", locale),
          after: pickLocale(copy, "beforeAfter.after", locale),
        }}
      />
      <TestimonialsSection
        items={testimonials}
        copy={{
          eyebrow: pickLocale(copy, "testimonials.eyebrow", locale),
          title: pickLocale(copy, "testimonials.title", locale),
          body: pickLocale(copy, "testimonials.body", locale),
        }}
      />
      <FaqSection
        items={homeFaqs}
        copy={{
          eyebrow: pickLocale(copy, "faq.eyebrow", locale),
          title: pickLocale(copy, "faq.title", locale),
          body: pickLocale(copy, "faq.body", locale),
        }}
      />
      <LocationSection />
      <BlogTeaserSection />
      <CtaBand />
    </>
  );
}
