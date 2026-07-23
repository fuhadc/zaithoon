import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { DoctorIntroSection } from "@/components/sections/doctor-intro";
import { TeamSection } from "@/components/sections/team";
import { ServicesSection } from "@/components/sections/services";
import { BeforeAfterSection } from "@/components/sections/before-after";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FaqSection } from "@/components/sections/faq";
import { LocationSection } from "@/components/sections/location";
import { CtaBand } from "@/components/sections/cta-band";
import { BlogTeaserSection } from "@/components/sections/blog-teaser";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <DoctorIntroSection />
      <TeamSection />
      <ServicesSection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <FaqSection limit={5} />
      <LocationSection />
      <BlogTeaserSection />
      <CtaBand />
    </>
  );
}
