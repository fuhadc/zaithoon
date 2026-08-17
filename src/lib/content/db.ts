import { unstable_cache } from "next/cache";
import { tryConnectDB } from "@/lib/db/mongoose";
import { Doctor } from "@/models/Doctor";
import { Service } from "@/models/Service";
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
import type {
  BeforeAfterItem,
  BlogPost,
  Doctor as DoctorType,
  FaqItem,
  GalleryItem as GalleryItemType,
  PageCopy,
  Service as ServiceType,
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

function fieldsToObject(
  fields:
    | Map<string, { en: string; ar: string }>
    | Record<string, { en: string; ar: string }>
    | undefined
): PageCopy {
  if (!fields) return {};
  if (fields instanceof Map) return Object.fromEntries(fields.entries());
  return { ...fields };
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
    const defaults = getDefaultPageCopy(page);
    const db = await tryConnectDB();
    if (!db) return defaults;
    const doc = await PageContent.findOne({ page }).lean();
    if (!doc) return defaults;
    const fromDb = fieldsToObject(doc.fields);
    return { ...defaults, ...fromDb };
  },
  ["page-copy"],
  { tags: ["page-content"], revalidate: 60 }
);

export const getMergedPageCopy = unstable_cache(
  async (): Promise<PageCopy> => {
    const defaults = getAllDefaultFields();
    const db = await tryConnectDB();
    if (!db) return defaults;
    const docs = await PageContent.find({ page: { $in: [...PAGE_KEYS] } }).lean();
    if (!docs.length) return defaults;
    const fromDb: PageCopy = {};
    for (const doc of docs) {
      Object.assign(fromDb, fieldsToObject(doc.fields));
    }
    return { ...defaults, ...fromDb };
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

export async function getDoctors(): Promise<DoctorType[]> {
  const db = await tryConnectDB();
  if (!db) return seedDoctors;
  const items = await Doctor.find({ isActive: true }).sort("-featured").lean();
  return items.length ? items.map((d) => mapDoctor(d as Record<string, unknown>)) : seedDoctors;
}

export async function getDoctorBySlug(slug: string) {
  const db = await tryConnectDB();
  if (!db) return seedDoctors.find((d) => d.slug === slug);
  const doc = await Doctor.findOne({ slug, isActive: true }).lean();
  return doc
    ? mapDoctor(doc as Record<string, unknown>)
    : seedDoctors.find((d) => d.slug === slug);
}

export async function getServices(): Promise<ServiceType[]> {
  const db = await tryConnectDB();
  if (!db) return seedServices;
  const items = await Service.find({ isActive: true }).sort("-featured").lean();
  return items.length ? items.map((s) => mapService(s as Record<string, unknown>)) : seedServices;
}

export async function getServiceBySlug(slug: string) {
  const db = await tryConnectDB();
  if (!db) return seedServices.find((s) => s.slug === slug);
  const doc = await Service.findOne({ slug, isActive: true }).lean();
  return doc
    ? mapService(doc as Record<string, unknown>)
    : seedServices.find((s) => s.slug === slug);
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

export async function getPostBySlug(slug: string) {
  const db = await tryConnectDB();
  if (!db) return seedPosts.find((p) => p.slug === slug);
  const doc = await Blog.findOne({ slug, status: "published" }).lean();
  return doc
    ? mapPost(doc as Record<string, unknown>)
    : seedPosts.find((p) => p.slug === slug);
}
