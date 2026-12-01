import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, setRequestLocale } from "next-intl/server";
import { t as tl } from "@/lib/content";
import { getGallery, getPageCopy } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "/gallery", seo: STATIC_SEO.gallery });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const [copy, gallery] = await Promise.all([
    getPageCopy("gallery"),
    getGallery(),
  ]);

  return (
    <>
      <PageHero
        eyebrow={pickLocale(copy, "gallery.eyebrow", locale)}
        title={locale === "ar" ? STATIC_SEO.gallery.h1.ar : STATIC_SEO.gallery.h1.en}
        body={`${locale === "ar" ? STATIC_SEO.gallery.intro.ar : STATIC_SEO.gallery.intro.en} ${pickLocale(copy, "gallery.body", locale)}`.trim()}
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="mb-5 break-inside-avoid overflow-hidden rounded-[1.5rem]"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={item.src}
                  alt={tl(item.alt, locale)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
