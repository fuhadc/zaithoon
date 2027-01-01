import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { getDoctors, getServiceBySlug } from "@/lib/content/db";
import { buildMetadata } from "@/lib/seo/metadata";
import { SERVICE_SEO, type PageSeo } from "@/lib/seo/pages";
import { doctorSlug, realDoctors, treatingDoctorSlug } from "@/lib/content/doctor-links";
import { DentistCard } from "@/components/content/dentist-card";
import type { Service } from "@/types";
import { services, t as tl } from "@/lib/content";
import { withLongForm } from "@/lib/content/services";
import { LongFormDetail } from "@/components/content/long-form-detail";
import { CLINIC } from "@/constants/clinic";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/** Hand-written SEO copy, or a safe fallback for a service added later in the admin. */
function serviceSeo(service: Service): PageSeo {
  const known = SERVICE_SEO[service.slug];
  if (known) return known;
  const en = service.name.en;
  const ar = service.name.ar || en;
  return {
    title: {
      en: `Best ${en} in Al Amerat, Muscat | Zaytoon Dental`,
      ar: `أفضل ${ar} في العامرات، مسقط | مركز زيتون لطب الأسنان والتقويم`,
    },
    description: {
      en: `${en} at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat. Book a consultation online or call +968 9280 0161.`,
      ar: `${ar} في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط. احجز استشارتك أو اتصل على ‎+968 9280 0161‎.`,
    },
    h1: { en: `${en} in Al Amerat, Muscat`, ar: `${ar} في العامرات، مسقط` },
    intro: {
      en: `We offer ${en.toLowerCase()} at our clinic in Al Amerat, Muscat.`,
      ar: `نقدم ${ar} في عيادتنا في العامرات، مسقط.`,
    },
    name: { en, ar },
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = await getServiceBySlug(slug);
  if (!found) return {};
  const service = withLongForm(found);
  return buildMetadata({
    locale,
    path: `/services/${service.slug}`,
    seo: serviceSeo(service),
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const found = await getServiceBySlug(slug);
  if (!found) notFound();
  const service = withLongForm(found);
  const t = await getTranslations("services");
  const nav = await getTranslations("nav");
  const name = tl(service.name, locale);
  const seo = serviceSeo(service);
  const isAr = locale === "ar";
  const doctorKey = treatingDoctorSlug(service.slug);
  const dentist = doctorKey
    ? realDoctors(await getDoctors()).find((d) => doctorSlug(d) === doctorKey)
    : undefined;
  const dt = await getTranslations("doctors");

  return (
    <LongFormDetail
      item={service}
      locale={locale}
      heading={isAr ? seo.h1.ar : seo.h1.en}
      intro={isAr ? seo.intro.ar : seo.intro.en}
      dentist={
        dentist ? (
          <DentistCard
            doctor={dentist}
            locale={locale}
            labels={{ yourDentist: dt("yourDentist"), viewProfile: dt("viewProfile") }}
          />
        ) : undefined
      }
      labels={{
        eyebrow: t("eyebrow"),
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
        { name: nav("services"), url: `${CLINIC.url}/${locale}/services` },
        { name, url: `${CLINIC.url}/${locale}/services/${service.slug}` },
      ]}
      extraFacts={service.duration ? [{ label: t("duration"), value: service.duration }] : []}
    />
  );
}
