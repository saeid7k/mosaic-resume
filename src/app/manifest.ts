import type { MetadataRoute } from "next";
import CONFIGS from "@/constants/configs";
import BIO from "@/constants/bio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BIO.fullname} | ${BIO.title}`,
    short_name: BIO.fullname,
    description: CONFIGS.app.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "en",
    icons: [
      {
        src: "/avatar-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/avatar-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
