import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getServiceBySlug } from "@/lib/content/db";
import { services, t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { CLINIC } from "@/constants/clinic";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: tl(service.name, locale),
    description: tl(service.shortDescription, locale),
    openGraph: {
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  const t = await getTranslations("services");
  const nav = await getTranslations("nav");

  const jsonLd = breadcrumbJsonLd([
    { name: "Home", url: `${CLINIC.url}/${locale}` },
    { name: nav("services"), url: `${CLINIC.url}/${locale}/services` },
    {
      name: tl(service.name, locale),
      url: `${CLINIC.url}/${locale}/services/${service.slug}`,
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={t("eyebrow")}
        title={tl(service.name, locale)}
        body={tl(service.shortDescription, locale)}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:col-span-7">
          <Image
            src={service.image}
            alt={tl(service.name, locale)}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
            preload
            fetchPriority="high"
          />
        </div>
        <div className="lg:col-span-5">
          <p className="text-muted leading-relaxed text-lg">
            {tl(service.description, locale)}
          </p>
          <p className="mt-8 text-sm text-gold">
            {t("duration")}: {service.duration}
          </p>
          <Button asChild variant="gold" size="lg" className="mt-10">
            <Link href="/book">{nav("book")}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
