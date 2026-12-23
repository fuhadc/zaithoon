import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";
import { ContactForm } from "@/components/forms/contact-form";
import { LocationSection } from "@/components/sections/location";
import { CLINIC } from "@/constants/clinic";
import { getPageCopy, getSiteSettings } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "/contact", seo: STATIC_SEO.contact });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [copy, settings] = await Promise.all([
    getPageCopy("contact"),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        title={locale === "ar" ? STATIC_SEO.contact.h1.ar : STATIC_SEO.contact.h1.en}
        body={`${locale === "ar" ? STATIC_SEO.contact.intro.ar : STATIC_SEO.contact.intro.en} ${pickLocale(copy, "contact.subtitle", locale)}`.trim()}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-5">
          <ul className="space-y-6 text-sm">
            <li>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                Phone
              </p>
              <a
                href={`tel:${settings.phone}`}
                className="mt-2 block text-lg hover:text-gold"
              >
                {settings.phoneDisplay}
              </a>
            </li>
            <li>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                Email
              </p>
              <a
                href={`mailto:${settings.email}`}
                className="mt-2 block text-lg hover:text-gold"
              >
                {settings.email}
              </a>
            </li>
            <li>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                WhatsApp
              </p>
              <a
                href={`https://wa.me/${(settings.whatsapp || CLINIC.whatsapp).replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-lg hover:text-gold"
              >
                {settings.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <ContactForm whatsapp={settings.whatsapp} />
        </div>
      </section>
      <LocationSection />
    </>
  );
}
