import { CLINIC } from "@/constants/clinic";
import type { SiteSettingsData } from "@/types";

export function localBusinessJsonLd(settings?: SiteSettingsData) {
  const s = settings;
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC.name,
    url: CLINIC.url,
    telephone: s?.phone ?? CLINIC.phone,
    email: s?.email ?? CLINIC.email,
    image: `${CLINIC.url}/images/hero/hero-main.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
      streetAddress: s?.address.en ?? CLINIC.address.en,
    },
    openingHours: ["Mo-Th 09:00-21:00", "Sa 09:00-21:00", "Fr 14:00-21:00"],
    priceRange: "$$$",
    sameAs: [
      s?.social.instagram ?? CLINIC.social.instagram,
      s?.social.facebook ?? CLINIC.social.facebook,
      s?.social.youtube ?? CLINIC.social.youtube,
    ],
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
