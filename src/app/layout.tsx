// ===== [SECTION: APP / root_layout] =====
import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { PwaRegistrar } from "../components/layout/PwaRegistrar";




export const metadata: Metadata = {
  title: "VIRTUS",
  description:
    "Engineering entrance exam preparation platform for JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "VIRTUS",
  },
};

export const viewport: Viewport = {
  themeColor: "#050810",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark bg-[#070b16]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Sora:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-dvh bg-[#070b16] font-sans antialiased VIRTUS-facet-bg selection:bg-VIRTUS-cyan/30 selection:text-white">
        <PwaRegistrar />
        {children}
      </body>
    </html>
  );
}

