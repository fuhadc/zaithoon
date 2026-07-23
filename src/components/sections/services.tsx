import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getServices } from "@/lib/content/db";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export async function ServicesSection() {
  const locale = await getLocale();
  const t = await getTranslations("services");
  const services = await getServices();
  const featured = services.filter((s) => s.featured);

  return (
    <section className="bg-chocolate py-24 text-warm-white lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            body={t("body")}
            light
          />
          <Button asChild variant="outline" className="border-warm-white/25 text-warm-white hover:border-gold hover:text-gold w-fit">
            <Link href="/services">{t("viewAll")}</Link>
          </Button>
        </div>

        <div className="mt-16 space-y-8">
          {featured.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.08}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid overflow-hidden rounded-[2rem] border border-warm-white/10 bg-warm-white/5 transition hover:border-gold/40 lg:grid-cols-12"
              >
                <div
                  className={`relative min-h-64 lg:col-span-5 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={tl(service.name, locale)}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <div
                  className={`flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="text-xs tracking-[0.3em] text-gold uppercase">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 font-display text-3xl sm:text-4xl">
                    {tl(service.name, locale)}
                  </h3>
                  <p className="mt-4 max-w-xl text-warm-white/65 leading-relaxed">
                    {tl(service.shortDescription, locale)}
                  </p>
                  <p className="mt-8 text-sm text-gold">
                    {t("learnMore")} →
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
