import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { gallery, t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return {
    title: t("gallery"),
    description: "A visual tour of Zaytoon Dental & Orthodontic Center.",
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const t = await getTranslations("nav");

  return (
    <>
      <PageHero
        eyebrow={t("gallery")}
        title={locale === "ar" ? "مساحات هادئة. لحظات مشرقة." : "Quiet spaces. Bright moments."}
        body={
          locale === "ar"
            ? "لمحة عن أجواء العيادة وابتسامات مرضانا وتقنيتنا."
            : "A glimpse into our clinic atmosphere, patient smiles, and technology."
        }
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
