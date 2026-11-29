import { unstable_cache } from "next/cache";
import { tryConnectDB } from "@/lib/db/mongoose";
import { Doctor } from "@/models/Doctor";
import { Service } from "@/models/Service";
import { Technology } from "@/models/Technology";
import { technologies as seedTechnologies } from "@/lib/content/technology";
import { Blog } from "@/models/Blog";
import { SiteSettings } from "@/models/SiteSettings";
import { PageContent, PAGE_KEYS, type PageKey } from "@/models/PageContent";
import { Faq } from "@/models/Faq";
import { Testimonial } from "@/models/Testimonial";
import { GalleryItem } from "@/models/GalleryItem";
import { BeforeAfter } from "@/models/BeforeAfter";
import { CLINIC } from "@/constants/clinic";
import {
  doctors as seedDoctors,
  services as seedServices,
  blogPosts as seedPosts,
  faqs as seedFaqs,
  testimonials as seedTestimonials,
  gallery as seedGallery,
  beforeAfter as seedBeforeAfter,
} from "@/lib/content";
import { getDefaultPageCopy, getAllDefaultFields } from "@/lib/content/page-defaults";
import { fieldsToObject, filledPagesFromDb } from "@/lib/content/page-schema";
import type {
  BeforeAfterItem,
  BlogPost,
  Doctor as DoctorType,
  FaqItem,
  GalleryItem as GalleryItemType,
  PageCopy,
  Service as ServiceType,
  Technology as TechnologyType,
  SiteSettingsData,
  Testimonial as TestimonialType,
} from "@/types";

function mapDoctor(doc: Record<string, unknown>): DoctorType {
  return {
    id: String(doc._id ?? doc.id),
    slug: String(doc.slug),
    name: doc.name as DoctorType["name"],
    title: doc.title as DoctorType["title"],
    specialty: doc.specialty as DoctorType["specialty"],
    bio: doc.bio as DoctorType["bio"],
    qualifications: (doc.qualifications as string[]) ?? [],
    experienceYears: Number(doc.experienceYears ?? 0),
    languages: (doc.languages as string[]) ?? [],
    image: String(doc.image),
    featured: Boolean(doc.featured),
  };
}

function hasText(v: unknown) {
  const o = v as { en?: string; ar?: string } | undefined;
  return Boolean(o && (o.en?.trim() || o.ar?.trim()));
}

function mapService(doc: Record<string, unknown>): ServiceType {
  return {
    id: String(doc._id ?? doc.id),
    slug: String(doc.slug),
    name: doc.name as ServiceType["name"],
    shortDescription: doc.shortDescription as ServiceType["shortDescription"],
    description: doc.description as ServiceType["description"],
    duration: String(doc.duration ?? ""),
    image: String(doc.image),
    featured: Boolean(doc.featured),
    category: doc.category as ServiceType["category"],
    summary: hasText(doc.summary) ? (doc.summary as ServiceType["summary"]) : undefined,
    facts: (doc.facts as ServiceType["facts"]) ?? [],
    sections: (doc.sections as ServiceType["sections"]) ?? [],
    faqs: (doc.faqs as ServiceType["faqs"]) ?? [],
  };
}

function mapPost(doc: Record<string, unknown>): BlogPost {
  const publishedAt = doc.publishedAt
    ? new Date(doc.publishedAt as string).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10);
  return {
    id: String(doc._id ?? doc.id),
    slug: String(doc.slug),
    title: doc.title as BlogPost["title"],
    excerpt: doc.excerpt as BlogPost["excerpt"],
    content: doc.content as BlogPost["content"],
    coverImage: String(doc.coverImage),
    author: String(doc.author),
    category: String(doc.category ?? "General"),
    tags: (doc.tags as string[]) ?? [],
    publishedAt,
    featured: Boolean(doc.featured),
  };
}

export function defaultSiteSettings(): SiteSettingsData {
  return {
    phone: CLINIC.phone,
    phoneDisplay: CLINIC.phoneDisplay,
    whatsapp: CLINIC.whatsapp,
    email: CLINIC.email,
    address: { ...CLINIC.address },
    city: { ...CLINIC.city },
    hours: { ...CLINIC.hours },
    mapEmbedUrl: CLINIC.mapEmbedUrl,
    social: { ...CLINIC.social },
    tagline: { ...CLINIC.tagline },
    stats: {
      patients: "12,000+",
      years: "18+",
      specialists: "8",
    },
  };
}

export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettingsData> => {
    const fallback = defaultSiteSettings();
    const db = await tryConnectDB();
    if (!db) return fallback;
    const doc = await SiteSettings.findOne({ key: "default" }).lean();
    if (!doc) return fallback;
    return {
      phone: doc.phone || fallback.phone,
      phoneDisplay: doc.phoneDisplay || fallback.phoneDisplay,
      whatsapp: doc.whatsapp || fallback.whatsapp,
      email: doc.email || fallback.email,
      address: doc.address ?? fallback.address,
      city: doc.city ?? fallback.city,
      hours: doc.hours ?? fallback.hours,
      mapEmbedUrl: doc.mapEmbedUrl || fallback.mapEmbedUrl,
      social: {
        instagram: doc.social?.instagram || fallback.social.instagram,
        facebook: doc.social?.facebook || fallback.social.facebook,
        youtube: doc.social?.youtube || fallback.social.youtube,
      },
      tagline: doc.tagline ?? fallback.tagline,
      stats: {
        patients: doc.stats?.patients || fallback.stats.patients,
        years: doc.stats?.years || fallback.stats.years,
        specialists: doc.stats?.specialists || fallback.stats.specialists,
      },
    };
  },
  ["site-settings"],
  { tags: ["site-settings"], revalidate: 60 }
);

export const getPageCopy = unstable_cache(
  async (page: PageKey): Promise<PageCopy> => {
    const db = await tryConnectDB();
    if (!db) return getDefaultPageCopy(page);
    const doc = await PageContent.findOne({ page }).lean();
    const filled = filledPagesFromDb({
      [page]: fieldsToObject(doc?.fields),
    });
    return filled[page] ?? getDefaultPageCopy(page);
  },
  ["page-copy"],
  { tags: ["page-content"], revalidate: 60 }
);

export const getMergedPageCopy = unstable_cache(
  async (): Promise<PageCopy> => {
    const raw: Record<string, PageCopy> = {};
    const db = await tryConnectDB();
    if (db) {
      const docs = await PageContent.find({ page: { $in: [...PAGE_KEYS] } }).lean();
      for (const doc of docs) {
        raw[String(doc.page)] = fieldsToObject(doc.fields);
      }
    }
    const filled = filledPagesFromDb(raw);
    return Object.assign({}, getAllDefaultFields(), ...Object.values(filled));
  },
  ["merged-page-copy"],
  { tags: ["page-content"], revalidate: 60 }
);

export async function getFaqs(): Promise<FaqItem[]> {
  const db = await tryConnectDB();
  if (!db) return seedFaqs;
  const items = await Faq.find({ isActive: true }).sort("order").lean();
  if (!items.length) return seedFaqs;
  return items.map((doc) => ({
    id: String(doc._id),
    question: doc.question,
    answer: doc.answer,
    category: doc.category,
    order: doc.order,
  }));
}

export async function getTestimonials(): Promise<TestimonialType[]> {
  const db = await tryConnectDB();
  if (!db) return seedTestimonials;
  const items = await Testimonial.find({ isActive: true }).sort("order").lean();
  if (!items.length) return seedTestimonials;
  return items.map((doc) => ({
    id: String(doc._id),
    name: doc.name,
    role: doc.role,
    quote: doc.quote,
    rating: doc.rating,
    image: doc.image,
    featured: doc.featured,
    order: doc.order,
  }));
}

export async function getGallery(): Promise<GalleryItemType[]> {
  const db = await tryConnectDB();
  if (!db) return seedGallery;
  const items = await GalleryItem.find({ isActive: true }).sort("order").lean();
  if (!items.length) return seedGallery;
  return items.map((doc) => ({
    id: String(doc._id),
    src: doc.src,
    alt: doc.alt,
    category: doc.category,
    order: doc.order,
  }));
}

export async function getBeforeAfter(): Promise<BeforeAfterItem[]> {
  const db = await tryConnectDB();
  if (!db) return seedBeforeAfter;
  const items = await BeforeAfter.find({ isActive: true }).sort("order").lean();
  if (!items.length) return seedBeforeAfter;
  return items.map((doc) => ({
    id: String(doc._id),
    title: doc.title,
    before: doc.before,
    after: doc.after,
    treatment: doc.treatment,
    order: doc.order,
  }));
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getDoctors(): Promise<DoctorType[]> {
  const db = await tryConnectDB();
  if (!db) return seedDoctors;
  const items = await Doctor.find({ isActive: true }).sort("-featured").lean();
  return items.length ? items.map((d) => mapDoctor(d as Record<string, unknown>)) : seedDoctors;
}

export async function getDoctorBySlug(rawSlug: string) {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {}

  const candidates = Array.from(
    new Set([rawSlug, decoded, rawSlug.toLowerCase(), decoded.toLowerCase()])
  );

  const db = await tryConnectDB();
  if (!db) {
    return (
      seedDoctors.find(
        (d) =>
          candidates.includes(d.slug) ||
          candidates.includes(d.slug.toLowerCase()) ||
          slugify(d.slug) === slugify(rawSlug) ||
          slugify(d.slug) === slugify(decoded)
      ) ?? null
    );
  }

  // 1. Direct match on candidates
  let doc = await Doctor.findOne({
    slug: { $in: candidates },
    isActive: true,
  }).lean();
  if (doc) return mapDoctor(doc as Record<string, unknown>);

  // 2. Case-insensitive exact regex match on decoded & raw
  const escapedDecoded = decoded.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  doc = await Doctor.findOne({
    slug: { $regex: new RegExp(`^${escapedDecoded}$`, "i") },
    isActive: true,
  }).lean();
  if (doc) return mapDoctor(doc as Record<string, unknown>);

  // 3. Fallback: match any active doctor by normalized slug or English/Arabic name
  const allDocs = await Doctor.find({ isActive: true }).lean();
  const matched = allDocs.find((d) => {
    const s = String(d.slug || "");
    const nameEn = String((d.name as { en?: string })?.en || "");
    const nameAr = String((d.name as { ar?: string })?.ar || "");
    return (
      slugify(s) === slugify(rawSlug) ||
      slugify(s) === slugify(decoded) ||
      slugify(nameEn) === slugify(rawSlug) ||
      slugify(nameEn) === slugify(decoded) ||
      s.toLowerCase() === decoded.toLowerCase() ||
      nameEn.toLowerCase() === decoded.toLowerCase() ||
      nameAr === decoded
    );
  });
  if (matched) return mapDoctor(matched as Record<string, unknown>);

  // 4. Fallback to seed doctors
  return (
    seedDoctors.find(
      (d) =>
        candidates.includes(d.slug) ||
        candidates.includes(d.slug.toLowerCase()) ||
        slugify(d.slug) === slugify(rawSlug) ||
        slugify(d.slug) === slugify(decoded)
    ) ?? null
  );
}

export async function getServices(): Promise<ServiceType[]> {
  const db = await tryConnectDB();
  if (!db) return seedServices;
  const items = await Service.find({ isActive: true }).sort("-featured").lean();
  return items.length ? items.map((s) => mapService(s as Record<string, unknown>)) : seedServices;
}

export async function getServiceBySlug(rawSlug: string) {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {}
  const candidates = Array.from(
    new Set([rawSlug, decoded, rawSlug.toLowerCase(), decoded.toLowerCase()])
  );
  const seed = seedServices.find(
    (s) =>
      candidates.includes(s.slug) ||
      candidates.includes(s.slug.toLowerCase()) ||
      slugify(s.slug) === slugify(rawSlug) ||
      slugify(s.slug) === slugify(decoded)
  );
  const db = await tryConnectDB();
  if (!db) return seed;
  let doc = await Service.findOne({
    slug: { $in: candidates },
    isActive: true,
  }).lean();
  if (!doc) {
    const escapedDecoded = decoded.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    doc = await Service.findOne({
      slug: { $regex: new RegExp(`^${escapedDecoded}$`, "i") },
      isActive: true,
    }).lean();
  }
  if (!doc) return seed;
  const mapped = mapService(doc as Record<string, unknown>);
  // Until long-form content is entered in the admin, fall back to the built-in copy.
  if (seed && !mapped.sections?.length) {
    return {
      ...mapped,
      summary: mapped.summary ?? seed.summary,
      facts: mapped.facts?.length ? mapped.facts : seed.facts,
      sections: seed.sections,
      faqs: mapped.faqs?.length ? mapped.faqs : seed.faqs,
    };
  }
  return mapped;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const db = await tryConnectDB();
  if (!db) return seedPosts;
  const items = await Blog.find({ status: "published" })
    .sort("-publishedAt")
    .lean();
  return items.length
    ? items.map((p) => mapPost(p as Record<string, unknown>))
    : seedPosts;
}

export async function getPostBySlug(rawSlug: string) {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {}
  const candidates = Array.from(
    new Set([rawSlug, decoded, rawSlug.toLowerCase(), decoded.toLowerCase()])
  );
  const seed = seedPosts.find(
    (p) =>
      candidates.includes(p.slug) ||
      candidates.includes(p.slug.toLowerCase()) ||
      slugify(p.slug) === slugify(rawSlug) ||
      slugify(p.slug) === slugify(decoded)
  );
  const db = await tryConnectDB();
  if (!db) return seed;
  let doc = await Blog.findOne({
    slug: { $in: candidates },
    status: "published",
  }).lean();
  if (!doc) {
    const escapedDecoded = decoded.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    doc = await Blog.findOne({
      slug: { $regex: new RegExp(`^${escapedDecoded}$`, "i") },
      status: "published",
    }).lean();
  }
  return doc
    ? mapPost(doc as Record<string, unknown>)
    : seed;
}

function mapTechnology(doc: Record<string, unknown>): TechnologyType {
  return {
    id: String(doc._id ?? doc.id),
    slug: String(doc.slug),
    name: doc.name as TechnologyType["name"],
    shortDescription: doc.shortDescription as TechnologyType["shortDescription"],
    description: doc.description as TechnologyType["description"],
    image: String(doc.image),
    featured: Boolean(doc.featured),
    order: Number(doc.order ?? 0),
    summary: hasText(doc.summary) ? (doc.summary as TechnologyType["summary"]) : undefined,
    facts: (doc.facts as TechnologyType["facts"]) ?? [],
    sections: (doc.sections as TechnologyType["sections"]) ?? [],
    faqs: (doc.faqs as TechnologyType["faqs"]) ?? [],
  };
}

export async function getTechnologies(): Promise<TechnologyType[]> {
  const db = await tryConnectDB();
  if (!db) return seedTechnologies;
  const items = await Technology.find({ isActive: true }).sort("order").lean();
  return items.length
    ? items.map((t) => mapTechnology(t as Record<string, unknown>))
    : seedTechnologies;
}

export async function getTechnologyBySlug(rawSlug: string) {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {}
  const candidates = Array.from(
    new Set([rawSlug, decoded, rawSlug.toLowerCase(), decoded.toLowerCase()])
  );
  const seed = seedTechnologies.find(
    (t) =>
      candidates.includes(t.slug) ||
      candidates.includes(t.slug.toLowerCase()) ||
      slugify(t.slug) === slugify(rawSlug) ||
      slugify(t.slug) === slugify(decoded)
  );
  const db = await tryConnectDB();
  if (!db) return seed;
  let doc = await Technology.findOne({
    slug: { $in: candidates },
    isActive: true,
  }).lean();
  if (!doc) {
    const escapedDecoded = decoded.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    doc = await Technology.findOne({
      slug: { $regex: new RegExp(`^${escapedDecoded}$`, "i") },
      isActive: true,
    }).lean();
  }
  if (!doc) return seed;
  const mapped = mapTechnology(doc as Record<string, unknown>);
  if (seed && !mapped.sections?.length) {
    return {
      ...mapped,
      summary: mapped.summary ?? seed.summary,
      facts: mapped.facts?.length ? mapped.facts : seed.facts,
      sections: seed.sections,
      faqs: mapped.faqs?.length ? mapped.faqs : seed.faqs,
    };
  }
  return mapped;
}
