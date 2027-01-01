import { CLINIC } from "@/constants/clinic";
import {
  getDoctors,
  getPublishedPosts,
  getServices,
  getTechnologies,
} from "@/lib/content/db";
import { doctorSlug, realDoctors } from "@/lib/content/doctor-links";
import type { MetadataRoute } from "next";

// Rebuilt hourly so services, doctors and posts added in the admin are listed.
export const revalidate = 3600;

const LOCALES = ["en", "ar"] as const;

function entries(
  path: string,
  opts: { priority: number; changeFrequency: "weekly" | "monthly"; lastModified?: Date }
): MetadataRoute.Sitemap {
  const base = CLINIC.url;
  return LOCALES.map((locale) => ({
    url: `${base}/${locale}${path}`,
    // Only set when we know the real date. Stamping "now" on every page makes Google ignore it.
    lastModified: opts.lastModified,
    changeFrequency: opts.changeFrequency,
    priority: opts.priority,
    alternates: {
      languages: {
        en: `${base}/en${path}`,
        ar: `${base}/ar${path}`,
        "x-default": `${base}/en${path}`,
      },
    },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, technologies, doctors, posts] = await Promise.all([
    getServices(),
    getTechnologies(),
    getDoctors(),
    getPublishedPosts(),
  ]);

  const staticPaths = [
    "",
    "/about",
    "/services",
    "/technology",
    "/doctors",
    "/gallery",
    "/blog",
    "/contact",
    "/book",
  ];

  return [
    ...staticPaths.flatMap((p) =>
      entries(p, { priority: p === "" ? 1 : 0.7, changeFrequency: "weekly" })
    ),
    ...services.flatMap((s) =>
      entries(`/services/${s.slug}`, { priority: 0.8, changeFrequency: "monthly" })
    ),
    ...technologies.flatMap((t) =>
      entries(`/technology/${t.slug}`, { priority: 0.7, changeFrequency: "monthly" })
    ),
    // Real doctors only, on clean slugs such as /en/doctors/dr-nishad-methar.
    ...realDoctors(doctors).flatMap((d) =>
      entries(`/doctors/${doctorSlug(d)}`, { priority: 0.8, changeFrequency: "monthly" })
    ),
    ...posts.flatMap((p) => {
      const date = new Date(p.publishedAt);
      return entries(`/blog/${p.slug}`, {
        priority: 0.6,
        changeFrequency: "monthly",
        lastModified: Number.isNaN(date.getTime()) ? undefined : date,
      });
    }),
  ];
}
