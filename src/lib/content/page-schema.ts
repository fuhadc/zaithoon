import type { PageKey } from "@/models/PageContent";
import { PAGE_CONTENT_DEFAULTS, type PageCopy } from "@/lib/content/page-defaults";

export type FieldType = "text" | "textarea";

export type PageFieldDef = {
  key: string;
  label: string;
  type: FieldType;
};

export type PageSectionDef = {
  id: string;
  label: string;
  page: PageKey;
  fields: PageFieldDef[];
};

export type PageEditorDef = {
  id: string;
  label: string;
  description: string;
  sections: PageSectionDef[];
};

function f(key: string, label: string, type: FieldType = "text"): PageFieldDef {
  return { key, label, type };
}

export const PAGE_EDITORS: PageEditorDef[] = [
  {
    id: "home",
    label: "Home",
    description: "Hero and every section that appears on the homepage.",
    sections: [
      {
        id: "hero",
        label: "Hero",
        page: "home",
        fields: [
          f("hero.eyebrow", "Eyebrow"),
          f("hero.headline", "Headline", "textarea"),
          f("hero.subhead", "Description", "textarea"),
          f("hero.book", "Book button"),
          f("hero.whatsapp", "WhatsApp button"),
          f("hero.call", "Call button"),
          f("hero.scroll", "Scroll label"),
        ],
      },
      {
        id: "about",
        label: "About section",
        page: "home",
        fields: [
          f("about.eyebrow", "Eyebrow"),
          f("about.title", "Title", "textarea"),
          f("about.body", "Description", "textarea"),
          f("about.cta", "CTA label"),
          f("about.statPatients", "Patients stat label"),
          f("about.statYears", "Years stat label"),
          f("about.statSpecialists", "Specialists stat label"),
        ],
      },
      {
        id: "doctors",
        label: "Doctor intro",
        page: "home",
        fields: [
          f("doctors.eyebrow", "Eyebrow"),
          f("doctors.title", "Title", "textarea"),
          f("doctors.body", "Description", "textarea"),
          f("doctors.viewAll", "View all label"),
          f("doctors.experience", "Experience label"),
          f("doctors.languages", "Languages label"),
        ],
      },
      {
        id: "team",
        label: "Team",
        page: "home",
        fields: [
          f("team.eyebrow", "Eyebrow"),
          f("team.title", "Title", "textarea"),
          f("team.body", "Description", "textarea"),
        ],
      },
      {
        id: "services",
        label: "Services section",
        page: "home",
        fields: [
          f("services.eyebrow", "Eyebrow"),
          f("services.title", "Title", "textarea"),
          f("services.body", "Description", "textarea"),
          f("services.viewAll", "View all label"),
          f("services.learnMore", "Learn more label"),
          f("services.duration", "Duration label"),
        ],
      },
      {
        id: "beforeAfter",
        label: "Before & after",
        page: "home",
        fields: [
          f("beforeAfter.eyebrow", "Eyebrow"),
          f("beforeAfter.title", "Title", "textarea"),
          f("beforeAfter.body", "Description", "textarea"),
          f("beforeAfter.before", "Before label"),
          f("beforeAfter.after", "After label"),
        ],
      },
      {
        id: "testimonials",
        label: "Testimonials",
        page: "home",
        fields: [
          f("testimonials.eyebrow", "Eyebrow"),
          f("testimonials.title", "Title", "textarea"),
          f("testimonials.body", "Description", "textarea"),
        ],
      },
      {
        id: "faq",
        label: "FAQ section",
        page: "home",
        fields: [
          f("faq.eyebrow", "Eyebrow"),
          f("faq.title", "Title", "textarea"),
          f("faq.body", "Description", "textarea"),
        ],
      },
      {
        id: "location",
        label: "Location",
        page: "home",
        fields: [
          f("location.eyebrow", "Eyebrow"),
          f("location.title", "Title", "textarea"),
          f("location.hours", "Hours label"),
          f("location.address", "Address label"),
          f("location.directions", "Directions label"),
        ],
      },
      {
        id: "blog",
        label: "Journal teaser",
        page: "home",
        fields: [
          f("blog.eyebrow", "Eyebrow"),
          f("blog.title", "Title", "textarea"),
          f("blog.body", "Description", "textarea"),
          f("blog.readMore", "Read more label"),
          f("blog.minRead", "Minute-read label"),
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    description: "About page hero and story copy.",
    sections: [
      {
        id: "about-hero",
        label: "Page hero",
        page: "about",
        fields: [
          f("eyebrow", "Eyebrow"),
          f("title", "Title", "textarea"),
          f("body", "Description", "textarea"),
          f("cta", "CTA label"),
        ],
      },
      {
        id: "about-story",
        label: "Story",
        page: "about",
        fields: [
          f("story.headline", "Story title", "textarea"),
          f("story.body1", "Story paragraph 1", "textarea"),
          f("story.body2", "Story paragraph 2", "textarea"),
        ],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    description: "Services listing page titles and labels.",
    sections: [
      {
        id: "services-page",
        label: "Page copy",
        page: "services",
        fields: [
          f("eyebrow", "Eyebrow"),
          f("title", "Title", "textarea"),
          f("body", "Description", "textarea"),
          f("viewAll", "View all label"),
          f("learnMore", "Learn more label"),
          f("duration", "Duration label"),
        ],
      },
    ],
  },
  {
    id: "doctors",
    label: "Doctors",
    description: "Doctors listing page titles and labels.",
    sections: [
      {
        id: "doctors-page",
        label: "Page copy",
        page: "doctors",
        fields: [
          f("eyebrow", "Eyebrow"),
          f("title", "Title", "textarea"),
          f("body", "Description", "textarea"),
          f("viewAll", "View all label"),
          f("experience", "Experience label"),
          f("languages", "Languages label"),
        ],
      },
    ],
  },
  {
    id: "gallery",
    label: "Gallery",
    description: "Gallery page title and description.",
    sections: [
      {
        id: "gallery-page",
        label: "Page copy",
        page: "gallery",
        fields: [
          f("eyebrow", "Eyebrow"),
          f("title", "Title", "textarea"),
          f("body", "Description", "textarea"),
        ],
      },
    ],
  },
  {
    id: "faq",
    label: "FAQ",
    description: "FAQ page title and description.",
    sections: [
      {
        id: "faq-page",
        label: "Page copy",
        page: "faq",
        fields: [
          f("eyebrow", "Eyebrow"),
          f("title", "Title", "textarea"),
          f("body", "Description", "textarea"),
        ],
      },
    ],
  },
  {
    id: "blog",
    label: "Journal",
    description: "Blog listing page titles and labels.",
    sections: [
      {
        id: "blog-page",
        label: "Page copy",
        page: "blog",
        fields: [
          f("eyebrow", "Eyebrow"),
          f("title", "Title", "textarea"),
          f("body", "Description", "textarea"),
          f("readMore", "Read more label"),
          f("minRead", "Minute-read label"),
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    description: "Contact page title, description, and form labels.",
    sections: [
      {
        id: "contact-page",
        label: "Page copy",
        page: "contact",
        fields: [
          f("title", "Title"),
          f("subtitle", "Description", "textarea"),
          f("name", "Name label"),
          f("email", "Email label"),
          f("message", "Message label"),
          f("submit", "Submit button"),
          f("success", "Success message", "textarea"),
        ],
      },
    ],
  },
  {
    id: "book",
    label: "Book",
    description: "Appointment page title, description, and form labels.",
    sections: [
      {
        id: "book-page",
        label: "Page copy",
        page: "book",
        fields: [
          f("title", "Title"),
          f("subtitle", "Description", "textarea"),
          f("name", "Name label"),
          f("email", "Email label"),
          f("phone", "Phone label"),
          f("doctor", "Doctor label"),
          f("service", "Service label"),
          f("date", "Date label"),
          f("time", "Time label"),
          f("notes", "Notes label"),
          f("submit", "Submit button"),
          f("success", "Success message", "textarea"),
          f("anyDoctor", "Any doctor option"),
          f("anyService", "Any service option"),
        ],
      },
    ],
  },
  {
    id: "cta",
    label: "CTA band",
    description: "Shared call-to-action used across pages.",
    sections: [
      {
        id: "cta-band",
        label: "Call to action",
        page: "cta",
        fields: [
          f("title", "Title", "textarea"),
          f("body", "Description", "textarea"),
          f("book", "Book button"),
          f("contact", "Contact button"),
        ],
      },
    ],
  },
  {
    id: "nav-footer",
    label: "Nav & footer",
    description: "Header navigation, footer copy, and shared labels.",
    sections: [
      {
        id: "nav",
        label: "Navigation",
        page: "footer",
        fields: [
          f("nav.home", "Home"),
          f("nav.about", "About"),
          f("nav.services", "Services"),
          f("nav.doctors", "Doctors"),
          f("nav.gallery", "Gallery"),
          f("nav.blog", "Journal"),
          f("nav.faq", "FAQ"),
          f("nav.contact", "Contact"),
          f("nav.book", "Book"),
        ],
      },
      {
        id: "footer",
        label: "Footer",
        page: "footer",
        fields: [
          f("tagline", "Tagline", "textarea"),
          f("quickLinks", "Quick links heading"),
          f("contact", "Contact heading"),
          f("follow", "Follow heading"),
          f("rights", "Rights line"),
        ],
      },
      {
        id: "common",
        label: "Shared",
        page: "footer",
        fields: [
          f("common.loading", "Loader label"),
          f("common.back", "Back label"),
          f("common.whatsappFloat", "WhatsApp float label"),
          f("common.notFoundTitle", "404 title"),
          f("common.notFoundBody", "404 description", "textarea"),
          f("common.notFoundCta", "404 button"),
        ],
      },
    ],
  },
  {
    id: "seo",
    label: "SEO",
    description: "Default site title and meta description.",
    sections: [
      {
        id: "meta",
        label: "Site metadata",
        page: "meta",
        fields: [
          f("title", "Site title"),
          f("description", "Site description", "textarea"),
        ],
      },
    ],
  },
];

export type LocalizedField = { en: string; ar: string };

export function defaultFieldsForEditor(
  editor: PageEditorDef
): Record<string, LocalizedField> {
  const fields: Record<string, LocalizedField> = {};
  for (const section of editor.sections) {
    const defaults = PAGE_CONTENT_DEFAULTS[section.page];
    for (const field of section.fields) {
      fields[field.key] = defaults[field.key] ?? { en: "", ar: "" };
    }
  }
  return fields;
}

export function groupFieldsByPage(
  editor: PageEditorDef,
  fields: Record<string, LocalizedField>
): Record<PageKey, Record<string, LocalizedField>> {
  const grouped = {} as Record<PageKey, Record<string, LocalizedField>>;
  for (const section of editor.sections) {
    const bucket = (grouped[section.page] ??= {});
    const defaults = PAGE_CONTENT_DEFAULTS[section.page];
    for (const field of section.fields) {
      bucket[field.key] =
        fields[field.key] ?? defaults[field.key] ?? { en: "", ar: "" };
    }
  }
  return grouped;
}

export function fieldsToObject(
  fields: Map<string, LocalizedField> | Record<string, LocalizedField> | undefined
): Record<string, LocalizedField> {
  if (!fields) return {};
  if (fields instanceof Map) return Object.fromEntries(fields.entries());
  return { ...fields };
}

export type { PageCopy };
