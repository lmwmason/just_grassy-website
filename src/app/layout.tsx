import type { Metadata } from "next";
import { siteUrl, siteTitle, siteDescription } from "@/lib/site";
import { Inter, Space_Grotesk, IBM_Plex_Mono, Geist } from "next/font/google";
import "./globals.css";
import "@/components/reference/inner-pages.css";
import { Navigation } from "@/components/exhibition/navigation";
import { Footer } from "@/components/exhibition/shared";
import { RouteScroll } from "@/components/exhibition/route-scroll";
import { Analytics } from "@vercel/analytics/react";
import { LanguageProvider } from "@/components/language";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | Muwon Lee",
  },
  description: siteDescription,
  keywords: [
    "Muwon Lee",
    "이무원",
    "lmwmason",
    "ground effect stabilizer",
    "GES",
    "drone crash impact analysis",
    "embedded systems",
    "drone firmware",
    "autonomous robotics",
    "STM32",
    "Chungbuk Science High School",
    "just_grassy",
    "portfolio",
  ],
  authors: [{ name: "Muwon Lee", url: `${siteUrl}/about` }],
  creator: "Muwon Lee",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "just_grassy",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Muwon Lee — Research & Engineering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    google: "xAyYkYGezYlzmSkzhCwwrTl-nCGv6ewScASAFt9AnQc",
  },
  icons: {
    icon: "/identity/github-profile.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${inter.variable} ${space.variable} ${mono.variable} ${geist.variable}`}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <LanguageProvider><RouteScroll />
        <Navigation />
        {children}
        <Footer />
        <Analytics /></LanguageProvider>
      </body>
    </html>
  );
}
