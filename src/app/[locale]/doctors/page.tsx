import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDoctors, getPageCopy } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { doctorPath, realDoctors } from "@/lib/content/doctor-links";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "/doctors", seo: STATIC_SEO.doctors });
}

export default async function DoctorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const [copy, doctors] = await Promise.all([
    getPageCopy("doctors"),
    getDoctors(),
  ]);

  return (
    <>
      <PageHero
        eyebrow={pickLocale(copy, "doctors.eyebrow", locale)}
        title={locale === "ar" ? STATIC_SEO.doctors.h1.ar : STATIC_SEO.doctors.h1.en}
        body={`${locale === "ar" ? STATIC_SEO.doctors.intro.ar : STATIC_SEO.doctors.intro.en} ${pickLocale(copy, "doctors.body", locale)}`.trim()}
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {realDoctors(doctors).map((doctor) => (
            <Link
              key={doctor.id}
              href={doctorPath(doctor)}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem]">
                <Image
                  src={doctor.image}
                  alt={tl(doctor.name, locale)}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h2 className="mt-5 font-display text-2xl">
                {tl(doctor.name, locale)}
              </h2>
              <p className="mt-1 text-sm text-gold">
                {tl(doctor.specialty, locale)}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
