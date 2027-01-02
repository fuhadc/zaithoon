import type { Metadata, Viewport } from "next";
import { Syne, Manrope, Noto_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/providers/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { LuxuryLoader } from "@/components/motion/luxury-loader";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { Clarity } from "@/components/analytics-clarity";
import { CLINIC } from "@/constants/clinic";
import { getPageCopy, getSiteSettings } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { localBusinessJsonLd } from "@/lib/seo/json-ld";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1410" },
  ],
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = await getPageCopy("meta");
  const title = pickLocale(copy, "meta.title", locale);
  const description = pickLocale(copy, "meta.description", locale);

  return {
    metadataBase: new URL(CLINIC.url),
    title: {
      default: title,
      template: `%s · ${CLINIC.shortName}`,
    },
    description,
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_OM" : "en_OM",
      alternateLocale: locale === "ar" ? "en_OM" : "ar_OM",
      siteName: CLINIC.name,
      title,
      description,
      images: [{ url: "/images/hero/hero-main.jpg", width: 1920, height: 1080 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero/hero-main.jpg"],
    },
    robots: { index: true, follow: true },
    manifest: "/manifest.json",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const [messages, settings] = await Promise.all([
    getMessages(),
    getSiteSettings(),
  ]);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const isAr = locale === "ar";

  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${manrope.variable} ${jakarta.variable} ${notoArabic.variable} h-full${isAr ? " font-ar" : ""}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd(settings)),
          }}
        />
      </head>
      <body
        className="min-h-full bg-background font-sans text-foreground antialiased"
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <LuxuryLoader />
            <CustomCursor />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppFloat whatsapp={settings.whatsapp} />
          </ThemeProvider>
        </NextIntlClientProvider>
        <Clarity />
      </body>
    </html>
  );
}
