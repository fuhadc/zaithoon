import type { MetadataRoute } from "next";
import { CLINIC } from "@/constants/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: `${CLINIC.url}/sitemap.xml`,
  };
}
