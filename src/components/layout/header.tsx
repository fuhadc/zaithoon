"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Link, usePathname } from "@/i18n/navigation";
import { CLINIC, NAV_LINKS } from "@/constants/clinic";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { routing, type Locale } from "@/i18n/routing";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const otherLocale = (routing.locales.find((l) => l !== locale) ??
    "en") as Locale;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "glass py-3 shadow-sm" : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group relative z-10">
          <span className="font-display text-lg tracking-[0.2em] text-foreground uppercase transition group-hover:text-gold sm:text-xl">
            {CLINIC.shortName.split(" ")[0]}
          </span>
          <span className="mt-0.5 block text-[10px] tracking-[0.35em] text-muted uppercase">
            Dental
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm tracking-wide text-muted transition hover:text-foreground",
                pathname === link.href && "text-foreground"
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={pathname}
            locale={otherLocale}
            className="hidden rounded-full px-3 py-2 text-xs tracking-widest uppercase text-muted transition hover:text-foreground sm:inline-flex"
          >
            {otherLocale}
          </Link>

          {mounted && (
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full p-2 text-muted transition hover:text-foreground"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
            <Link href="/book">{t("book")}</Link>
          </Button>

          <button
            type="button"
            className="rounded-full p-2 text-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/50 px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-foreground"
              >
                {t(link.key)}
              </Link>
            ))}
            <Link
              href={pathname}
              locale={otherLocale}
              onClick={() => setOpen(false)}
              className="text-sm tracking-widest uppercase text-muted"
            >
              {otherLocale === "ar" ? "العربية" : "English"}
            </Link>
            <Button asChild variant="gold" className="mt-2 w-full">
              <Link href="/book" onClick={() => setOpen(false)}>
                {t("book")}
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
