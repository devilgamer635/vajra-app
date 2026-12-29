// ===== [SECTION: APP / manifest] =====
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/home",
    name: "VIRTUS \u2014 JEE & Engineering PYQ Platform",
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
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
// ===== [END SECTION] =====