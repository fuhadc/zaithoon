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

  return (
    <>
      <HeroSection
        whatsapp={settings.whatsapp}
        copy={{
          eyebrow: pickLocale(copy, "hero.eyebrow", locale),
          headline: pickLocale(copy, "hero.headline", locale),
          subhead: pickLocale(copy, "hero.subhead", locale),
          book: pickLocale(copy, "hero.book", locale),
          whatsapp: pickLocale(copy, "hero.whatsapp", locale),
          scroll: pickLocale(copy, "hero.scroll", locale),
        }}
      />
      <AboutSection
        copy={{
          eyebrow: pickLocale(copy, "about.eyebrow", locale),
          title: pickLocale(copy, "about.title", locale),
          body: pickLocale(copy, "about.body", locale),
          cta: pickLocale(copy, "about.cta", locale),
          imageAlt: locale === "ar" ? "داخل العيادة" : "Clinic interior",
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
        limit={5}
        items={faqs}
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
