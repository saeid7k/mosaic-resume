import { APP_URL } from "@/lib/app";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/exclude-me",
        "/api/"
      ]
    },
    sitemap: `${APP_URL}/sitemap.xml`,
  };
}
