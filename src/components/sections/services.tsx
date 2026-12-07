import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getMergedPageCopy, getServices } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const POPULAR_SLUGS = [
  "clear-aligners",
  "hollywood-smile",
  "porcelain-veneers",
  "teeth-whitening",
  "root-canal-treatment",
  "emergency-dental-care",
] as const;

export async function ServicesSection() {
  const locale = await getLocale();
  const isAr = locale === "ar";
  const [copy, services] = await Promise.all([
    getMergedPageCopy(),
    getServices(),
  ]);
  const featured = services.filter((s) => s.featured);
  const popular = POPULAR_SLUGS.map((slug) =>
    services.find((s) => s.slug === slug)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section className="bg-[#150e0c] py-24 text-[#faf8f5] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={pickLocale(copy, "services.eyebrow", locale)}
            title={pickLocale(copy, "services.title", locale)}
            body={pickLocale(copy, "services.body", locale)}
            light
          />
          <Button
            asChild
            variant="outline"
            className="w-fit border-[#faf8f5]/25 text-[#faf8f5] hover:border-[#faf8f5]/50 hover:bg-[#faf8f5]/5"
          >
            <Link href="/services">
              {pickLocale(copy, "services.viewAll", locale)}
            </Link>
          </Button>
        </div>

        <div className="mt-16 divide-y divide-[#faf8f5]/10 border-y border-[#faf8f5]/10">
          {featured.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid lg:grid-cols-12"
              >
                <div
                  className={`relative min-h-56 lg:col-span-5 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={tl(service.name, locale)}
                    fill
                    className="object-cover transition duration-500 group-hover:opacity-90"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <div
                  className={`flex flex-col justify-center px-0 py-10 sm:py-12 lg:col-span-7 lg:px-12 ${
                    index % 2 === 1 ? "lg:order-1 lg:px-0 lg:pe-12" : ""
                  }`}
                >
                  <p className="text-[11px] tracking-[0.18em] text-[#faf8f5]/40 uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-3xl sm:text-4xl">
                    {tl(service.name, locale)}
                  </h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-[#faf8f5]/60">
                    {tl(service.shortDescription, locale)}
                  </p>
                  <p className="mt-8 text-sm text-gold transition group-hover:text-gold-light">
                    {pickLocale(copy, "services.learnMore", locale)} →
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {popular.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="me-2 text-xs tracking-[0.18em] text-[#faf8f5]/50 uppercase">
              {isAr ? "علاجات شائعة" : "More treatments"}
            </span>
            {popular.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="rounded-full border border-[#faf8f5]/15 px-4 py-2 text-sm text-[#faf8f5]/85 transition hover:border-gold/60 hover:text-gold"
              >
                {tl(service.name, locale)}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
