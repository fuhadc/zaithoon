import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDoctorBySlug } from "@/lib/content/db";
import { doctors, t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const doctor = await getDoctorBySlug(slug);
  if (!doctor) return {};
  return {
    title: tl(doctor.name, locale),
    description: tl(doctor.bio, locale),
    openGraph: { images: [doctor.image] },
  };
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const doctor = await getDoctorBySlug(slug);
  if (!doctor) notFound();
  const t = await getTranslations("doctors");
  const nav = await getTranslations("nav");

  return (
    <>
      <PageHero
        eyebrow={tl(doctor.title, locale)}
        title={tl(doctor.name, locale)}
        body={tl(doctor.specialty, locale)}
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
          <p className="text-lg leading-relaxed text-muted">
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
          <div className="mt-10">
            <p className="text-xs tracking-[0.25em] text-gold uppercase">
              Qualifications
            </p>
            <ul className="mt-3 space-y-2 text-muted">
              {doctor.qualifications.map((q) => (
                <li key={q}>· {q}</li>
              ))}
            </ul>
          </div>
          <Button asChild variant="gold" size="lg" className="mt-10">
            <Link href="/book">{nav("book")}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
