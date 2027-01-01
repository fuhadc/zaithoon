import { CLINIC } from "@/constants/clinic";
import type { SiteSettingsData } from "@/types";

/**
 * Sitewide Dentist schema. Keep these details identical to the Google Business Profile.
 * Coordinates are taken from the clinic's Google Maps embed.
 */
export function localBusinessJsonLd(settings?: SiteSettingsData) {
  const s = settings;
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${CLINIC.url}/#dentist`,
    name: CLINIC.name,
    url: CLINIC.url,
    logo: `${CLINIC.url}${CLINIC.brand.logoFull}`,
    image: `${CLINIC.url}/images/hero/hero-main.jpg`,
    telephone: s?.phone || CLINIC.phone,
    email: s?.email || CLINIC.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al Amerat - Al Ghubra Road",
      addressLocality: "Al Amerat",
      addressRegion: "Muscat",
      postalCode: "119",
      addressCountry: "OM",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.5105284,
      longitude: 58.4876339,
    },
    hasMap: CLINIC.mapDirectionsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "13:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "16:30",
        closes: "21:00",
      },
    ],
    sameAs: [
      s?.social.instagram || CLINIC.social.instagram,
      s?.social.facebook || CLINIC.social.facebook,
      CLINIC.mapDirectionsUrl,
    ].filter(Boolean),
  };
}

export function faqJsonLd(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
