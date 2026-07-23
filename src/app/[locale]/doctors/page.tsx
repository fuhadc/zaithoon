import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDoctors } from "@/lib/content/db";
import { t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "doctors" });
  return { title: t("title"), description: t("body") };
}

export default async function DoctorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const t = await getTranslations("doctors");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} body={t("body")} />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {(await getDoctors()).map((doctor) => (
            <Link
              key={doctor.id}
              href={`/doctors/${doctor.slug}`}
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
