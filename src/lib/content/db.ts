import { tryConnectDB } from "@/lib/db/mongoose";
import { Doctor } from "@/models/Doctor";
import { Service } from "@/models/Service";
import { Blog } from "@/models/Blog";
import {
  doctors as seedDoctors,
  services as seedServices,
  blogPosts as seedPosts,
} from "@/lib/content";
import type { BlogPost, Doctor as DoctorType, Service as ServiceType } from "@/types";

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
