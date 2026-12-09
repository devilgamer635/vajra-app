// ===== [SECTION: APP / root_layout] =====
import type { Metadata, Viewport } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { PwaRegistrar } from "../components/layout/PwaRegistrar";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VAJRA — Forged Under Pressure. Cut to Perfection.",
  description:
    "Premium JEE Main, JEE Advanced, BITSAT, TG EAPCET, MHT CET & VITEEE preparation platform.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "VAJRA",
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
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased vajra-facet-bg selection:bg-vajra-cyan/30 selection:text-white">
        <PwaRegistrar />
        {children}
      </body>
    </html>
  );
}