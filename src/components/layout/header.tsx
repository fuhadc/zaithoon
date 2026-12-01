"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/providers/theme-provider";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_LINKS } from "@/constants/clinic";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";
import { routing, type Locale } from "@/i18n/routing";

/** Links shown in the floating bar on desktop. The mobile menu shows every link. */
const BAR_LINKS = [
  { href: "/services", key: "services" },
  { href: "/doctors", key: "doctors" },
  { href: "/blog", key: "journal" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { setTheme, resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  // true after hydration (theme is only known on the client)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the menu when the route changes (adjusting state during render, per React docs)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const otherLocale = (routing.locales.find((l) => l !== locale) ?? "en") as Locale;
  const isAr = locale === "ar";
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Floating bar: 24px from the top, max 1180px wide */}
      <header
        className={cn(
          "fixed start-1/2 top-3 z-50 flex w-[calc(100%-24px)] max-w-[1180px] -translate-x-1/2 items-center justify-between gap-2 rounded-2xl bg-white/90 py-2 ps-2.5 pe-2 text-[#2A2119] shadow-[0_16px_40px_rgba(42,33,25,0.1)] backdrop-blur-md rtl:translate-x-1/2 md:top-6 md:w-[calc(100%-48px)] md:gap-4 md:rounded-[20px] md:py-3.5 md:ps-[18px] md:pe-3.5 dark:bg-[#241c16]/90 dark:text-[#faf8f5] dark:shadow-[0_16px_40px_rgba(0,0,0,0.35)]",
          !isAr && "font-[family-name:var(--font-jakarta)]"
        )}
      >
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 md:gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="flex size-[38px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[#2A2119] md:size-[46px] md:rounded-xl dark:bg-[#150e0c]">
            <Logo variant="mark" tone="light" priority className="size-[30px] md:size-9" />
          </span>
          <span className="text-sm font-extrabold tracking-[0.12em] md:text-base md:tracking-[0.16em]">
            ZAYTOON
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-[15px] font-semibold md:flex lg:gap-10 lg:text-[17px]">
          {BAR_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "transition-colors hover:text-[#8A6A3A] dark:hover:text-[#d4bc94]",
                isActive(link.href) && "text-[#9A7840] dark:text-[#c4a574]"
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 md:gap-2">
          {mounted && (
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="hidden rounded-lg p-2.5 transition-colors hover:text-[#8A6A3A] md:inline-flex"
            >
              {resolvedTheme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          )}

          <Link
            href={pathname}
            locale={otherLocale}
            className="px-1.5 py-2.5 text-[13px] font-bold uppercase transition-colors hover:text-[#8A6A3A] md:p-3 md:text-sm"
          >
            {otherLocale}
          </Link>

          <Link
            href="/book"
            className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#2A2119] px-3.5 py-3 text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-[#3d2f24] md:gap-2.5 md:px-6 md:py-4 md:text-base dark:bg-[#c4a574] dark:text-[#150e0c] dark:hover:bg-[#d4bc94]"
          >
            {t("bookNow")}
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2.2} className="hidden md:block rtl:rotate-180" />
          </Link>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[10px] border border-[#E2D8C8] bg-white md:hidden dark:border-[#4a3c30] dark:bg-[#1a1410]"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
          </button>
        </div>
      </header>

      {/* Mobile menu (outside the header so position:fixed isn't trapped by its transform) */}
      {open && (
        <div
          id="mobile-menu"
          className={cn(
            "fixed inset-0 z-40 bg-[#F6F1E9] pt-24 md:hidden dark:bg-[#1a1410]",
            !isAr && "font-[family-name:var(--font-jakarta)]"
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <nav className="mx-auto flex h-full max-w-lg flex-col overflow-y-auto px-6 pb-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "border-b border-[#E2D8C8] py-4 text-2xl font-bold text-[#2A2119] transition dark:border-[#4a3c30] dark:text-[#faf8f5]",
                  isActive(link.href) && "text-[#9A7840] dark:text-[#c4a574]"
                )}
              >
                {link.key === "blog" ? t("journal") : t(link.key)}
              </Link>
            ))}
            <div className="mt-6 flex items-center justify-between">
              <Link
                href={pathname}
                locale={otherLocale}
                onClick={() => setOpen(false)}
                className="text-base font-semibold text-[#4A3F33] dark:text-[#d9cdbf]"
              >
                {otherLocale === "ar" ? "العربية" : "English"}
              </Link>
              {mounted && (
                <button
                  type="button"
                  aria-label="Toggle theme"
                  onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                  className="rounded-lg p-2 text-[#4A3F33] dark:text-[#d9cdbf]"
                >
                  {resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              )}
            </div>
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#2A2119] px-5 py-4 text-lg font-bold text-white dark:bg-[#c4a574] dark:text-[#150e0c]"
            >
              {t("book")}
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.2} className="rtl:rotate-180" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
