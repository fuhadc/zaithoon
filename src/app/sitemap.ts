import { CLINIC } from "@/constants/clinic";
import { blogPosts, doctors, services } from "@/lib/content";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CLINIC.url;
  const locales = ["en", "ar"] as const;
  const staticPaths = [
    "",
    "/about",
    "/services",
    "/doctors",
    "/gallery",
    "/blog",
    "/faq",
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

    const doctorEntries = doctors.map((d) => ({
      url: `${base}/${locale}/doctors/${d.slug}`,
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

    return [...staticEntries, ...serviceEntries, ...doctorEntries, ...blogEntries];
  });
}
