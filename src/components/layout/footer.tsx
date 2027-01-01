import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { NAV_LINKS } from "@/constants/clinic";
import { getPageCopy, getSiteSettings } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { LazyMapEmbed } from "@/components/layout/lazy-map";
import { Logo } from "@/components/layout/logo";

export async function Footer() {
  const locale = await getLocale();
  const nav = await getTranslations("nav");
  const [copy, settings] = await Promise.all([
    getPageCopy("footer"),
    getSiteSettings(),
  ]);
  const year = new Date().getFullYear();
  const address = locale === "ar" ? settings.address.ar : settings.address.en;

  return (
    <footer className="border-t border-border bg-cream dark:bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <Logo tone="dark" variant="full" className="h-14 sm:h-16 dark:hidden" />
          <Logo tone="light" variant="full" className="hidden h-14 sm:h-16 dark:block" />
          <p className="mt-5 max-w-sm text-muted leading-relaxed">
            {pickLocale(copy, "footer.tagline", locale)}
          </p>
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-5 bg-gold" aria-hidden />
            <p className="text-[11px] tracking-[0.18em] text-muted uppercase">
              {pickLocale(copy, "footer.quickLinks", locale)}
            </p>
          </div>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-foreground/80 transition hover:text-foreground"
                >
                  {nav(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-5 bg-gold" aria-hidden />
            <p className="text-[11px] tracking-[0.18em] text-muted uppercase">
              {pickLocale(copy, "footer.contact", locale)}
            </p>
          </div>
          <ul className="space-y-3 text-sm text-foreground/80">
            <li>
              <a href={`tel:${settings.phone}`} className="hover:text-foreground">
                {settings.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="hover:text-foreground">
                {settings.email}
              </a>
            </li>
            <li className="max-w-xs leading-relaxed">{address}</li>
          </ul>
          <div className="mt-5 max-w-sm overflow-hidden rounded-xl border border-border">
            <LazyMapEmbed mapEmbedUrl={settings.mapEmbedUrl} className="h-44" />
          </div>
          <div className="mt-6 flex gap-5 text-[11px] tracking-[0.14em] uppercase text-muted">
            <a
              href={settings.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              Instagram
            </a>
            <a
              href={settings.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70 px-6 py-6 text-center text-xs text-muted lg:px-8">
        © {year} Zaytoon Dental Clinic And Orthodontic Center.{" "}
        {pickLocale(copy, "footer.rights", locale)}
      </div>
    </footer>
  );
}
