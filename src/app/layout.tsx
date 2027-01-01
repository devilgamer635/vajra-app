/* eslint-disable @next/next/no-page-custom-font */
// ===== [SECTION: APP / root_layout] =====
import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { PwaRegistrar } from "../components/layout/PwaRegistrar";
import { ThemeProvider } from "../components/layout/ThemeProvider";

export const metadata: Metadata = {
  title: "VAJRA",
  description:
    "Engineering entrance exam preparation platform for JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE.",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "VAJRA" },
};

export const viewport: Viewport = {
  themeColor: "#070b14",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeInit = `(function(){try{var m=localStorage.getItem("virtus_theme_mode")||"dark";var d=m==="dark"||(m==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Sora:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-dvh font-sans antialiased vajra-facet-bg selection:bg-cyan-400/30 selection:text-white">
        <ThemeProvider>
          <PwaRegistrar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}