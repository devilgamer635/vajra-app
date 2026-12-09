// ===== [SECTION: PWA / manifest] =====
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VAJRA — Engineering Entrance Prep",
    short_name: "VAJRA",
    description: "Forged under pressure. Cut to perfection. JEE, BITSAT & EAPCET preparation.",
    start_url: "/home",
    display: "standalone",
    background_color: "#050810",
    theme_color: "#050810",
    orientation: "portrait-primary",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
// ===== [END SECTION] =====