import { CLINIC } from "@/constants/clinic";
import { blogPosts, doctors, services } from "@/lib/content";
import { technologies } from "@/lib/content/technology";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CLINIC.url;
  const locales = ["en", "ar"] as const;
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

  return locales.flatMap((locale) => {
    const staticEntries = staticPaths.map((path) => ({
      url: `${base}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    }));

    const serviceEntries = services.map((s) => ({
      url: `${base}/${locale}/services/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

    const technologyEntries = technologies.map((t) => ({
      url: `${base}/${locale}/technology/${t.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

    const doctorEntries = doctors.map((d) => ({
      url: `${base}/${locale}/doctors/${encodeURIComponent(d.slug)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

    const blogEntries = blogPosts.map((p) => ({
      url: `${base}/${locale}/blog/${p.slug}`,
      lastModified: new Date(p.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    return [...staticEntries, ...serviceEntries, ...technologyEntries, ...doctorEntries, ...blogEntries];
  });
}
