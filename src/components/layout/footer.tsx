import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CLINIC, NAV_LINKS } from "@/constants/clinic";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-cream dark:bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="font-display text-2xl tracking-[0.2em] uppercase">
            Zaytoon
          </p>
          <p className="mt-4 max-w-sm text-muted leading-relaxed">
            {t("tagline")}
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="text-xs tracking-[0.25em] text-gold uppercase">
            {t("quickLinks")}
          </p>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-foreground/80 transition hover:text-gold"
                >
                  {nav(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="text-xs tracking-[0.25em] text-gold uppercase">
            {t("contact")}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li>
              <a href={`tel:${CLINIC.phone}`} className="hover:text-gold">
                {CLINIC.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CLINIC.email}`} className="hover:text-gold">
                {CLINIC.email}
              </a>
            </li>
            <li className="max-w-xs leading-relaxed">{CLINIC.address.en}</li>
          </ul>
          <div className="mt-6 flex gap-4 text-xs tracking-widest uppercase text-muted">
            <a
              href={CLINIC.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              Instagram
            </a>
            <a
              href={CLINIC.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70 px-6 py-6 text-center text-xs text-muted lg:px-8">
        © {year} {CLINIC.name}. {t("rights")}
      </div>
    </footer>
  );
}
