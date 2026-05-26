import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Zen_Kaku_Gothic_New,
  Noto_Serif_JP,
  IBM_Plex_Mono,
} from "next/font/google";
import { BRAND } from "@/lib/constants";
import { GrainOverlay } from "@/components/shared/GrainOverlay";
import { LenisProvider } from "@/components/shared/LenisProvider";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { SkipToContent } from "@/components/shared/SkipToContent";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  display: "swap",
  variable: "--font-cormorant",
  preload: true,
});

const zenKaku = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
  variable: "--font-zen-kaku",
  preload: true,
});

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-noto-serif-jp",
  preload: false,
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
  preload: false,
});

export const metadata: Metadata = {
  title: `${BRAND.name} ${BRAND.nameJp} — ${BRAND.tagline}`,
  description:
    `${BRAND.name} — 諏訪の山あいで、職人が一つずつ仕立てる日本の腕時計。静かな時間を、手首に残すために。`,
  openGraph: {
    title: `${BRAND.name} ${BRAND.nameJp}`,
    description: BRAND.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${cormorant.variable} ${zenKaku.variable} ${notoSerifJp.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-jp bg-kinari text-ai antialiased">
        <SkipToContent />
        <GrainOverlay />
        <LenisProvider>
          <Navbar />
          {children}
          <Footer />
        </LenisProvider>
        <Toaster />
      </body>
    </html>
  );
}
