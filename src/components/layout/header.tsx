"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/providers/theme-provider";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_LINKS } from "@/constants/clinic";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";
import { routing, type Locale } from "@/i18n/routing";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { setTheme, resolvedTheme } = useTheme();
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

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const otherLocale = (routing.locales.find((l) => l !== locale) ??
    "en") as Locale;
  const solid = scrolled || open;
  const isDark = mounted && resolvedTheme === "dark";
  // Light wordmark on dark hero / dark theme; dark wordmark on light bar
  const logoTone = !solid || isDark ? "light" : "dark";

  const navInk = solid
    ? "text-[#3d2b1f] hover:text-[#150e0c] dark:text-[#e8dfd3] dark:hover:text-[#faf8f5]"
    : "text-[#faf8f5]/90 hover:text-[#faf8f5]";
  const navInkActive = solid
    ? "text-[#150e0c] dark:text-[#faf8f5]"
    : "text-[#faf8f5]";
  const iconInk = solid
    ? "text-[#150e0c] dark:text-[#faf8f5]"
    : "text-[#faf8f5]";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[padding,background-color,border-color] duration-300",
          solid
            ? "border-b border-[#d4c8ba] bg-[#faf8f5] py-3 dark:border-[#6e5846] dark:bg-[#1a1410]"
            : "border-b border-transparent bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link
            href="/"
            className="relative z-10 transition opacity-95 hover:opacity-100"
            onClick={() => setOpen(false)}
          >
            <Logo tone={logoTone} variant="lockup" priority />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[13px] font-medium transition-colors",
                  pathname === link.href ? navInkActive : navInk
                )}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href={pathname}
              locale={otherLocale}
              className={cn(
                "hidden px-2.5 py-2 text-[11px] tracking-[0.14em] uppercase transition sm:inline-flex",
                navInk
              )}
            >
              {otherLocale}
            </Link>

            {mounted && (
              <button
                type="button"
                aria-label="Toggle theme"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                className={cn("rounded-lg p-2 transition", iconInk)}
              >
                {resolvedTheme === "dark" ? (
                  <Sun size={17} />
                ) : (
                  <Moon size={17} />
                )}
              </button>
            )}

            <Button
              asChild
              variant={solid ? "default" : "gold"}
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Link href="/book">{t("book")}</Link>
            </Button>

            <button
              type="button"
              className={cn("rounded-lg p-2 lg:hidden", iconInk)}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Outside header: backdrop-filter/transform on header would trap position:fixed */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-[#faf8f5] pt-[4.25rem] dark:bg-[#1a1410] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mx-auto flex h-full max-w-lg flex-col gap-1 overflow-y-auto px-6 pb-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-[#d4c8ba]/70 py-4 font-display text-2xl text-[#150e0c] transition dark:border-[#6e5846] dark:text-[#faf8f5]",
                  pathname === link.href && "text-[#c4a574] dark:text-[#c4a574]"
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <Link
              href={pathname}
              locale={otherLocale}
              onClick={() => setOpen(false)}
              className="mt-4 text-sm tracking-[0.14em] uppercase text-[#5c5048] dark:text-[#d2c4b4]"
            >
              {otherLocale === "ar" ? "العربية" : "English"}
            </Link>
            <Button asChild variant="gold" className="mt-6 w-full">
              <Link href="/book" onClick={() => setOpen(false)}>
                {t("book")}
              </Link>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
