import type { LocalizedString, PageCopy } from "@/types";
import type { PageKey } from "@/models/PageContent";
import en from "../../../messages/en.json";
import ar from "../../../messages/ar.json";

export type { PageCopy };

function pair(
  enVal: string | undefined,
  arVal: string | undefined
): LocalizedString {
  return { en: enVal ?? "", ar: arVal ?? "" };
}

function lookup(tree: Record<string, unknown>, path: string): string {
  const value = path.split(".").reduce<unknown>((acc, part) => {
    if (!acc || typeof acc !== "object") return "";
    return (acc as Record<string, unknown>)[part];
  }, tree);
  return typeof value === "string" ? value : "";
}

function ns(namespace: string, keys: string[]): PageCopy {
  const fields: PageCopy = {};
  for (const key of keys) {
    const path = `${namespace}.${key}`;
    fields[path] = pair(
      lookup(en as Record<string, unknown>, path),
      lookup(ar as Record<string, unknown>, path)
    );
  }
  return fields;
}

const storyDefaults: PageCopy = {
  "about.storyTitle": pair(
    lookup(en as Record<string, unknown>, "about.storyTitle") ||
      "Architecture of calm. Protocols of excellence.",
    lookup(ar as Record<string, unknown>, "about.storyTitle") ||
      "هندسة الهدوء. بروتوكولات التميز."
  ),
  "about.storyBody1": pair(
    lookup(en as Record<string, unknown>, "about.storyBody1") ||
      "Every detail of Zaytoon — from walnut accents and soft lighting to digital diagnostics — is designed to lower anxiety and elevate trust. We believe luxury in healthcare is not excess; it is attentiveness, clarity, and time.",
    lookup(ar as Record<string, unknown>, "about.storyBody1") ||
      "كل تفصيل في زيتون — من لمسات الجوز والإضاءة الناعمة إلى التشخيص الرقمي — صُمم لتخفيف القلق ورفع الثقة. نؤمن أن الفخامة في الرعاية الصحية ليست إسرافاً؛ بل انتباه ووضوح ووقت."
  ),
  "about.storyBody2": pair(
    lookup(en as Record<string, unknown>, "about.storyBody2") ||
      "Our multidisciplinary team collaborates on every complex case so your treatment plan is coherent, personal, and quietly ambitious.",
    lookup(ar as Record<string, unknown>, "about.storyBody2") ||
      "يتعاون فريقنا متعدد التخصصات في كل حالة معقدة لتكون خطتك العلاجية متماسكة وشخصية وطموحة بهدوء."
  ),
};

const galleryDefaults: PageCopy = {
  "gallery.eyebrow": pair(
    lookup(en as Record<string, unknown>, "gallery.eyebrow") || "Gallery",
    lookup(ar as Record<string, unknown>, "gallery.eyebrow") || "المعرض"
  ),
  "gallery.title": pair(
    lookup(en as Record<string, unknown>, "gallery.title") || "Inside the clinic",
    lookup(ar as Record<string, unknown>, "gallery.title") || "داخل العيادة"
  ),
  "gallery.body": pair(
    lookup(en as Record<string, unknown>, "gallery.body") ||
      "Spaces, technology, and moments from Zaytoon.",
    lookup(ar as Record<string, unknown>, "gallery.body") ||
      "مساحات وتقنيات ولحظات من زيتون."
  ),
};

export const PAGE_CONTENT_DEFAULTS: Record<PageKey, PageCopy> = {
  home: {
    ...ns("hero", ["eyebrow", "headline", "subhead", "book", "whatsapp", "call", "scroll"]),
    ...ns("team", ["eyebrow", "title", "body"]),
    ...ns("beforeAfter", ["eyebrow", "title", "body", "before", "after"]),
    ...ns("testimonials", ["eyebrow", "title", "body"]),
    ...ns("location", ["eyebrow", "title", "hours", "address", "directions"]),
  },
  about: {
    ...ns("about", [
      "eyebrow",
      "title",
      "body",
      "cta",
      "statPatients",
      "statYears",
      "statSpecialists",
    ]),
    ...storyDefaults,
  },
  services: ns("services", [
    "eyebrow",
    "title",
    "body",
    "viewAll",
    "learnMore",
    "duration",
  ]),
  technology: ns("technology", ["eyebrow", "title", "body", "learnMore"]),
  doctors: ns("doctors", [
    "eyebrow",
    "title",
    "body",
    "viewAll",
    "experience",
    "languages",
  ]),
  gallery: galleryDefaults,
  faq: ns("faq", ["eyebrow", "title", "body"]),
  blog: ns("blog", ["eyebrow", "title", "body", "readMore", "minRead"]),
  contact: ns("contact", [
    "title",
    "subtitle",
    "name",
    "email",
    "message",
    "submit",
    "success",
  ]),
  book: ns("book", [
    "title",
    "subtitle",
    "name",
    "email",
    "phone",
    "doctor",
    "service",
    "date",
    "time",
    "notes",
    "submit",
    "success",
    "anyDoctor",
    "anyService",
  ]),
  footer: {
    ...ns("footer", ["tagline", "rights", "quickLinks", "contact", "follow"]),
    ...ns("nav", [
      "home",
      "about",
      "services",
      "technology",
      "doctors",
      "gallery",
      "blog",
      "faq",
      "contact",
      "book",
    ]),
    ...ns("common", [
      "loading",
      "back",
      "whatsappFloat",
      "notFoundTitle",
      "notFoundBody",
      "notFoundCta",
    ]),
  },
  cta: ns("cta", ["title", "body", "book", "contact"]),
  meta: ns("meta", ["title", "description"]),
};

export function getDefaultPageCopy(page: PageKey): PageCopy {
  return { ...PAGE_CONTENT_DEFAULTS[page] };
}

export function getAllDefaultFields(): PageCopy {
  const fields: PageCopy = {};
  for (const pageFields of Object.values(PAGE_CONTENT_DEFAULTS)) {
    Object.assign(fields, pageFields);
  }
  return fields;
}

export function pickLocale(
  copy: PageCopy,
  key: string,
  locale: string,
  fallback = ""
): string {
  let value: LocalizedString | undefined = copy[key];
  if (!value && key.includes(".")) {
    value = copy[key.slice(key.indexOf(".") + 1)];
  }
  if (!value && !key.includes(".")) {
    value = Object.entries(copy).find(([storedKey]) =>
      storedKey.endsWith(`.${key}`)
    )?.[1];
  }
  if (!value) return fallback;
  const text = locale === "ar" ? value.ar : value.en;
  return text || fallback;
}
