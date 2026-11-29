import type { Metadata } from "next";
import { CLINIC } from "@/constants/clinic";
import type { PageSeo } from "./pages";

type Locale = "en" | "ar" | string;

export const OG_LOCALE = { en: "en_OM", ar: "ar_OM" } as const;

function pick(v: { en: string; ar: string }, locale: Locale) {
  return locale === "ar" ? v.ar : v.en;
}

/**
 * Builds a page's metadata from its hand-written SEO copy:
 * absolute title, own meta description (also used for Open Graph and Twitter),
 * self-referencing canonical and hreflang alternates (en, ar, x-default to /en).
 *
 * `path` is the locale-free path, e.g. "" for home or "/services/orthodontics".
 */
export function buildMetadata({
  locale,
  path,
  seo,
  image,
}: {
  locale: Locale;
  path: string;
  seo: PageSeo;
  image?: string;
}): Metadata {
  const title = pick(seo.title, locale);
  const description = pick(seo.description, locale);
  const isAr = locale === "ar";
  const url = `/${isAr ? "ar" : "en"}${path}`;
  const images = [image ?? "/images/hero/hero-main.jpg"];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `/en${path}`,
        ar: `/ar${path}`,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: CLINIC.name,
      locale: isAr ? OG_LOCALE.ar : OG_LOCALE.en,
      alternateLocale: isAr ? OG_LOCALE.en : OG_LOCALE.ar,
      url,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

/** Turns a doctor name or messy slug into a clean URL slug ("Dr.Nishad Methar" -> "dr-nishad-methar"). */
export function cleanSlug(input: string): string {
  let s = input;
  try {
    s = decodeURIComponent(input);
  } catch {}
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
