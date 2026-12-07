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

const headingFields = (ns: string): PageFieldDef[] => [
  f(`${ns}.eyebrow`, "Small heading"),
  f(`${ns}.title`, "Title", "textarea"),
  f(`${ns}.body`, "Description", "textarea"),
];

export const PAGE_EDITORS: PageEditorDef[] = [
  {
    id: "home",
    label: "Home",
    description: "The top of the homepage and the sections unique to it.",
    sections: [
      {
        id: "hero",
        label: "Top banner",
        page: "home",
        fields: [
          f("hero.eyebrow", "Small heading"),
          f("hero.headline", "Title", "textarea"),
          f("hero.subhead", "Description", "textarea"),
          f("hero.book", "Book button"),
          f("hero.whatsapp", "WhatsApp button"),
          f("hero.call", "Call button"),
          f("hero.scroll", "Scroll label"),
        ],
      },
      {
        id: "home-clinic",
        label: "The Clinic",
        page: "about",
        fields: [
          ...headingFields("about"),
          f("about.cta", "Button"),
          f("about.statPatients", "Stat 1 label"),
          f("about.statYears", "Stat 2 label"),
          f("about.statSpecialists", "Stat 3 label"),
        ],
      },
      {
        id: "team",
        label: "Team",
        page: "home",
        fields: headingFields("team"),
      },
      {
        id: "beforeAfter",
        label: "Before & after",
        page: "home",
        fields: [
          ...headingFields("beforeAfter"),
          f("beforeAfter.before", "Before"),
          f("beforeAfter.after", "After"),
        ],
      },
      {
        id: "testimonials",
        label: "Reviews",
        page: "home",
        fields: headingFields("testimonials"),
      },
      {
        id: "location",
        label: "Location",
        page: "home",
        fields: [
          f("location.eyebrow", "Small heading"),
          f("location.title", "Title", "textarea"),
          f("location.address", "Address"),
          f("location.hours", "Hours"),
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    description: "About page heading and story.",
    sections: [
      {
        id: "about-hero",
        label: "Page heading",
        page: "about",
        fields: [
          ...headingFields("about"),
          f("about.cta", "Button"),
        ],
      },
      {
        id: "about-story",
        label: "Story",
        page: "about",
        fields: [
          f("about.storyTitle", "Title", "textarea"),
          f("about.storyBody1", "Paragraph 1", "textarea"),
          f("about.storyBody2", "Paragraph 2", "textarea"),
        ],
      },
      {
        id: "about-stats",
        label: "Stats",
        page: "about",
        fields: [
          f("about.statPatients", "Stat 1 label"),
          f("about.statYears", "Stat 2 label"),
          f("about.statSpecialists", "Stat 3 label"),
        ],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    description: "Services page heading.",
    sections: [
      {
        id: "services-page",
        label: "Page heading",
        page: "services",
        fields: [
          ...headingFields("services"),
          f("services.learnMore", "Learn more"),
          f("services.viewAll", "All services"),
        ],
      },
    ],
  },
  {
    id: "technology",
    label: "Technology",
    description: "Technology page heading.",
    sections: [
      {
        id: "technology-page",
        label: "Page heading",
        page: "technology",
        fields: [
          ...headingFields("technology"),
          f("technology.learnMore", "Learn more"),
        ],
      },
    ],
  },
  {
    id: "doctors",
    label: "Doctors",
    description: "Doctors page heading.",
    sections: [
      {
        id: "doctors-page",
        label: "Page heading",
        page: "doctors",
        fields: [
          ...headingFields("doctors"),
          f("doctors.viewAll", "Meet the team"),
          f("doctors.experience", "Years experience"),
          f("doctors.languages", "Languages"),
        ],
      },
    ],
  },
  {
    id: "gallery",
    label: "Gallery",
    description: "Gallery page heading.",
    sections: [
      {
        id: "gallery-page",
        label: "Page heading",
        page: "gallery",
        fields: headingFields("gallery"),
      },
    ],
  },
  {
    id: "blog",
    label: "Journal",
    description: "Journal page heading.",
    sections: [
      {
        id: "blog-page",
        label: "Page heading",
        page: "blog",
        fields: [
          ...headingFields("blog"),
          f("blog.readMore", "Read"),
          f("blog.minRead", "Min read"),
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    description: "Contact page heading and form.",
    sections: [
      {
        id: "contact-page",
        label: "Page heading",
        page: "contact",
        fields: [
          f("contact.title", "Title"),
          f("contact.subtitle", "Description", "textarea"),
        ],
      },
      {
        id: "contact-form",
        label: "Form",
        page: "contact",
        fields: [
          f("contact.name", "Name"),
          f("contact.email", "Email"),
          f("contact.message", "Message"),
          f("contact.submit", "Button"),
          f("contact.success", "Success message", "textarea"),
        ],
      },
    ],
  },
  {
    id: "book",
    label: "Book",
    description: "Booking page heading and form.",
    sections: [
      {
        id: "book-page",
        label: "Page heading",
        page: "book",
        fields: [
          f("book.title", "Title"),
          f("book.subtitle", "Description", "textarea"),
        ],
      },
      {
        id: "book-form",
        label: "Form",
        page: "book",
        fields: [
          f("book.name", "Name"),
          f("book.email", "Email"),
          f("book.phone", "Phone"),
          f("book.doctor", "Doctor"),
          f("book.service", "Treatment"),
          f("book.date", "Date"),
          f("book.time", "Time"),
          f("book.notes", "Notes"),
          f("book.submit", "Button"),
          f("book.success", "Success message", "textarea"),
        ],
      },
    ],
  },
  {
    id: "cta",
    label: "CTA band",
    description: "The banner at the bottom of most pages.",
    sections: [
      {
        id: "cta-band",
        label: "Banner",
        page: "cta",
        fields: [
          f("cta.title", "Title", "textarea"),
          f("cta.body", "Description", "textarea"),
          f("cta.book", "Book button"),
          f("cta.contact", "Contact button"),
        ],
      },
    ],
  },
  {
    id: "nav-footer",
    label: "Nav & footer",
    description: "Header menu and footer text.",
    sections: [
      {
        id: "nav",
        label: "Menu",
        page: "footer",
        fields: [
          f("nav.home", "Home"),
          f("nav.about", "About"),
          f("nav.services", "Services"),
          f("nav.technology", "Technology"),
          f("nav.doctors", "Doctors"),
          f("nav.gallery", "Gallery"),
          f("nav.blog", "Journal"),
          f("nav.contact", "Contact"),
          f("nav.book", "Book"),
        ],
      },
      {
        id: "footer",
        label: "Footer",
        page: "footer",
        fields: [
          f("footer.tagline", "Tagline", "textarea"),
          f("footer.quickLinks", "Links title"),
          f("footer.contact", "Contact title"),
          f("footer.rights", "Copyright"),
          f("footer.follow", "Follow"),
        ],
      },
    ],
  },
  {
    id: "seo",
    label: "SEO",
    description: "The title and description search engines see.",
    sections: [
      {
        id: "meta",
        label: "Search listing",
        page: "meta",
        fields: [
          f("meta.title", "Title"),
          f("meta.description", "Description", "textarea"),
        ],
      },
    ],
  },
];

export type LocalizedField = { en: string; ar: string };

const KEY_ALIASES: Record<string, string[]> = {
  "about.storyTitle": ["story.headline", "storyTitle"],
  "about.storyBody1": ["story.body1", "storyBody1"],
  "about.storyBody2": ["story.body2", "storyBody2"],
  "hero.headline": ["headline"],
  "hero.subhead": ["subhead", "description"],
  "contact.subtitle": ["subtitle", "description"],
  "book.subtitle": ["subtitle", "description"],
};

function hasText(value: LocalizedField | undefined) {
  return Boolean(value && (value.en?.trim() || value.ar?.trim()));
}

export function readStoredField(
  stored: Record<string, LocalizedField>,
  key: string
): LocalizedField | undefined {
  if (hasText(stored[key])) return stored[key];
  for (const alias of KEY_ALIASES[key] ?? []) {
    if (hasText(stored[alias])) return stored[alias];
  }
  if (key.includes(".")) {
    const short = key.slice(key.indexOf(".") + 1);
    if (hasText(stored[short])) return stored[short];
  }
  return undefined;
}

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

export function mergeEditorFields(
  editor: PageEditorDef,
  stored: Record<string, Record<string, LocalizedField>>
): Record<string, LocalizedField> {
  const merged = defaultFieldsForEditor(editor);
  for (const section of editor.sections) {
    const pageFields = fieldsToObject(stored[section.page] ?? {});
    for (const field of section.fields) {
      const fromDb = readStoredField(pageFields, field.key);
      if (hasText(fromDb)) merged[field.key] = fromDb!;
    }
  }
  return merged;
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

function isLocalized(value: unknown): value is LocalizedField {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.en === "string" && typeof record.ar === "string";
}

export function fieldsToObject(
  fields: unknown
): Record<string, LocalizedField> {
  const out: Record<string, LocalizedField> = {};

  function walk(value: unknown, prefix = "") {
    if (!value) return;
    if (value instanceof Map) {
      for (const [key, nested] of value.entries()) {
        walk(nested, prefix ? `${prefix}.${String(key)}` : String(key));
      }
      return;
    }
    if (typeof value !== "object") return;
    if (isLocalized(value) && prefix) {
      out[prefix] = { en: value.en, ar: value.ar };
      return;
    }
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      if (key === "_id" || key === "__v") continue;
      walk(nested, prefix ? `${prefix}.${key}` : key);
    }
  }

  walk(fields);
  return out;
}

export function nestLocalizedFields(
  flat: Record<string, LocalizedField>
): Record<string, unknown> {
  const tree: Record<string, unknown> = {};
  for (const [path, value] of Object.entries(flat)) {
    const parts = path.split(".");
    let cursor = tree;
    for (let i = 0; i < parts.length - 1; i += 1) {
      const part = parts[i];
      const next = cursor[part];
      if (!next || typeof next !== "object" || isLocalized(next)) {
        cursor[part] = {};
      }
      cursor = cursor[part] as Record<string, unknown>;
    }
    cursor[parts[parts.length - 1]] = {
      en: value.en ?? "",
      ar: value.ar ?? "",
    };
  }
  return tree;
}

export function filledPagesFromDb(
  dbPages: Record<string, Record<string, LocalizedField>>
): Record<string, Record<string, LocalizedField>> {
  const pages: Record<string, Record<string, LocalizedField>> = {};
  for (const [page, defaults] of Object.entries(PAGE_CONTENT_DEFAULTS)) {
    const stored = fieldsToObject(dbPages[page] ?? {});
    const merged: Record<string, LocalizedField> = {};
    for (const key of Object.keys(defaults)) {
      merged[key] = readStoredField(stored, key) ?? defaults[key];
    }
    pages[page] = merged;
  }
  return pages;
}

export type { PageCopy };
