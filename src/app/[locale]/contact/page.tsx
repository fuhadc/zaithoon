import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { LocationSection } from "@/components/sections/location";
import { CLINIC } from "@/constants/clinic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <>
      <PageHero title={t("title")} body={t("subtitle")} />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-5">
          <ul className="space-y-6 text-sm">
            <li>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                Phone
              </p>
              <a
                href={`tel:${CLINIC.phone}`}
                className="mt-2 block text-lg hover:text-gold"
              >
                {CLINIC.phoneDisplay}
              </a>
            </li>
            <li>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                Email
              </p>
              <a
                href={`mailto:${CLINIC.email}`}
                className="mt-2 block text-lg hover:text-gold"
              >
                {CLINIC.email}
              </a>
            </li>
            <li>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                WhatsApp
              </p>
              <a
                href={`https://wa.me/${CLINIC.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-lg hover:text-gold"
              >
                {CLINIC.phoneDisplay}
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
