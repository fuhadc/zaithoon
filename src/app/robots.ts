import type { MetadataRoute } from "next";
import { CLINIC } from "@/constants/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${CLINIC.url}/sitemap.xml`,
  };
}
