import { getLocale } from "next-intl/server";
import { getMergedPageCopy, getSiteSettings } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { SectionHeader } from "@/components/layout/section-header";
import { LazyMapEmbed } from "@/components/layout/lazy-map";
import { Reveal } from "@/components/motion/reveal";

export async function LocationSection() {
  const locale = await getLocale();
  const [copy, settings] = await Promise.all([
    getMergedPageCopy(),
    getSiteSettings(),
  ]);
  const isAr = locale === "ar";

  return (
    <section className="content-visibility-auto bg-cream py-24 dark:bg-card lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-4">
          <SectionHeader
            eyebrow={pickLocale(copy, "location.eyebrow", locale)}
            title={pickLocale(copy, "location.title", locale)}
          />
          <div className="mt-10 space-y-6 text-sm">
            <div>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                {pickLocale(copy, "location.address", locale)}
              </p>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-foreground">
                {isAr ? settings.address.ar : settings.address.en}
              </p>
              <p className="mt-1 text-muted">
                {isAr ? settings.city.ar : settings.city.en}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                {pickLocale(copy, "location.hours", locale)}
              </p>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-foreground">
                {isAr ? settings.hours.ar : settings.hours.en}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`tel:${settings.phone}`}
                className="inline-block text-foreground transition hover:text-gold"
              >
                {settings.phoneDisplay}
              </a>
              <span className="text-muted/60">·</span>
              <a
                href="https://maps.app.goo.gl/bDH8mo55CoaTQuoe8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-gold transition hover:underline"
              >
                <span>{isAr ? "الاتجاهات على الخريطة" : "Get Directions"}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={0.1}>
          <div className="overflow-hidden rounded-[2rem] border border-border bg-background">
            <LazyMapEmbed mapEmbedUrl={settings.mapEmbedUrl} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
