// ===== [SECTION: APP / manifest] =====
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VAJRA — Engineering Exam Preparation",
    short_name: "VAJRA",
    description:
      "Previous Year Questions and NTA-pattern mock tests for JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE.",
    start_url: "/home",
    display: "standalone",
    background_color: "#090D16",
    theme_color: "#090D16",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png",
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