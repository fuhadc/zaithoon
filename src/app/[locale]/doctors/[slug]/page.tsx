import type { Metadata } from "next";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDoctorBySlug, getDoctors } from "@/lib/content/db";
import { t as tl } from "@/lib/content";
import { buildMetadata, cleanSlug } from "@/lib/seo/metadata";
import { DOCTOR_SEO, SERVICE_SEO, type PageSeo } from "@/lib/seo/pages";
import {
  DOCTOR_TREATMENTS,
  TEMPLATE_DOCTOR_SLUGS,
  doctorSlug,
  isTemplateDoctor,
} from "@/lib/content/doctor-links";
import type { Doctor } from "@/types";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";

// Doctor profiles come from the database, so they render on demand.
export function generateStaticParams() {
  return [];
}

/** Finds a real doctor by clean slug, accepting old messy slugs like "Dr.Nishad%20Methar". */
async function findDoctor(rawSlug: string): Promise<Doctor | null> {
  const clean = cleanSlug(rawSlug);
  const all = await getDoctors();
  const doctor =
    all.find((d) => doctorSlug(d) === clean) ?? (await getDoctorBySlug(rawSlug));
  if (!doctor || isTemplateDoctor(doctor)) return null;
  return doctor;
}

function doctorSeo(doctor: Doctor): PageSeo {
  const known = DOCTOR_SEO[doctorSlug(doctor)];
  if (known) return known;
  const en = `${doctor.name.en}, ${doctor.title.en}`;
  const ar = `${doctor.name.ar || doctor.name.en}، ${doctor.title.ar || doctor.title.en}`;
  return {
    title: {
      en: `${en} in Al Amerat, Muscat | Zaytoon Dental`,
      ar: `${ar} في العامرات، مسقط | مركز زيتون لطب الأسنان والتقويم`,
    },
    description: {
      en: `${en} at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat. Book a visit online or call +968 9280 0161.`,
      ar: `${ar} في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط. احجز زيارتك أو اتصل على ‎+968 9280 0161‎.`,
    },
    h1: { en: `${en} in Al Amerat, Muscat`, ar: `${ar} في العامرات، مسقط` },
    intro: {
      en: `${en} at Zaytoon Dental Clinic And Orthodontic Center in Al Amerat, Muscat.`,
      ar: `${ar} في مركز زيتون لطب الأسنان والتقويم في العامرات، مسقط.`,
    },
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const doctor = await findDoctor(slug);
  if (!doctor) return {};
  return buildMetadata({
    locale,
    path: `/doctors/${doctorSlug(doctor)}`,
    seo: doctorSeo(doctor),
    image: doctor.image,
  });
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const doctor = await findDoctor(slug);
  if (!doctor) {
    // Old template doctors were removed: send their URLs to the team page.
    if (TEMPLATE_DOCTOR_SLUGS.includes(cleanSlug(slug))) permanentRedirect(`/${locale}/doctors`);
    notFound();
  }
  // Old messy URLs (e.g. /doctors/Dr.Nishad%20Methar) move permanently to the clean slug.
  const clean = doctorSlug(doctor);
  if (slug !== clean) permanentRedirect(`/${locale}/doctors/${clean}`);

  const t = await getTranslations("doctors");
  const nav = await getTranslations("nav");
  const seo = doctorSeo(doctor);
  const isAr = locale === "ar";
  const treatments = (DOCTOR_TREATMENTS[clean] ?? []).filter((s) => SERVICE_SEO[s]?.name);
  const qualifications = doctor.qualifications.length
    ? doctor.qualifications
    : tl(doctor.title, locale)
        .split("|")
        .map((part) => part.trim())
        .filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={tl(doctor.title, locale)}
        title={isAr ? seo.h1.ar : seo.h1.en}
        body={[isAr ? seo.intro.ar : seo.intro.en, tl(doctor.specialty, locale)].filter(Boolean).join(" ")}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] lg:col-span-5">
          <Image
            src={doctor.image}
            alt={tl(doctor.name, locale)}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
            preload
            fetchPriority="high"
          />
        </div>
        <div className="lg:col-span-7">
          <h2 className="text-xs tracking-[0.25em] text-gold uppercase">
            {isAr ? `عن ${tl(doctor.name, locale)}` : `About ${tl(doctor.name, locale)}`}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            {tl(doctor.bio, locale)}
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                {t("experience")}
              </p>
              <p className="mt-2 font-display text-3xl">
                {doctor.experienceYears}+
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                {t("languages")}
              </p>
              <p className="mt-2">{doctor.languages.join(" · ")}</p>
            </div>
          </div>
          {qualifications.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xs tracking-[0.25em] text-gold uppercase">
                {t("qualifications")}
              </h2>
              <ul className="mt-3 space-y-2 text-muted">
                {qualifications.map((q) => (
                  <li key={q}>· {q}</li>
                ))}
              </ul>
            </div>
          )}
          {treatments.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xs tracking-[0.25em] text-gold uppercase">
                {t("treatments")}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {treatments.map((s) => (
                  <li key={s}>
                    <Link
                      href={`/services/${s}`}
                      className="inline-block rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-gold hover:text-gold"
                    >
                      {isAr ? SERVICE_SEO[s].name!.ar : SERVICE_SEO[s].name!.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Button asChild variant="gold" size="lg" className="mt-10">
            <Link href="/book">{nav("book")}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
