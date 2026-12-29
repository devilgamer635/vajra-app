// ===== [SECTION: APP / manifest] =====
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/home",
    name: "VIRTUS ? JEE & Engineering PYQ Platform",
    short_name: "VIRTUS",
    description:
      "Previous Year Questions, NTA-pattern CBT mocks, and analytics for JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE.",
    start_url: "/home",
    scope: "/",
    display: "standalone",
    background_color: "#070C18",
    theme_color: "#070C18",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
// ===== [END SECTION] =====

