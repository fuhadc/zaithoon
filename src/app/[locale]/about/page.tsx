import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title: t("title"),
    description: t("body"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} body={t("body")} />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/clinic/interior-1.jpg"
            alt="Zaytoon clinic"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="font-display text-3xl leading-snug text-foreground sm:text-4xl">
            Architecture of calm. Protocols of excellence.
          </p>
          <p className="mt-6 text-muted leading-relaxed">
            Every detail of Zaytoon — from walnut accents and soft lighting to
            digital diagnostics — is designed to lower anxiety and elevate
            trust. We believe luxury in healthcare is not excess; it is
            attentiveness, clarity, and time.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            Our multidisciplinary team collaborates on every complex case so
            your treatment plan is coherent, personal, and quietly ambitious.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
