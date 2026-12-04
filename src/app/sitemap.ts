import { APP_URL } from "@/lib/app";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: APP_URL,
      changeFrequency: "daily",
      priority: 1
    }
  ];
}
