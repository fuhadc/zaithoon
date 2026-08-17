import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { LocationSection } from "@/components/sections/location";
import { getPageCopy, getSiteSettings } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = await getPageCopy("contact");
  return {
    title: pickLocale(copy, "contact.title", locale),
    description: pickLocale(copy, "contact.subtitle", locale),
  };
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
        title={pickLocale(copy, "contact.title", locale)}
        body={pickLocale(copy, "contact.subtitle", locale)}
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
                href={`https://wa.me/${settings.whatsapp}`}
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
          <ContactForm />
        </div>
      </section>
      <LocationSection />
    </>
  );
}
