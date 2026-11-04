import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono, Geist } from "next/font/google";
import "./globals.css";
import "@/components/reference/inner-pages.css";
import { Navigation } from "@/components/exhibition/navigation";
import { Footer } from "@/components/exhibition/shared";
import { RouteScroll } from "@/components/exhibition/route-scroll";
import { Analytics } from "@vercel/analytics/react";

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

const siteUrl = "https://just-grassy.vercel.app";

const description =
  "Portfolio of just_grassy, a student at Chungbuk Science High School researching ground-effect stabilization, drone crash impact analysis, embedded flight systems, and robotics.";

export const metadata: Metadata = {
  title: {
    default: "just_grassy — Research & Engineering",
    template: "%s · just_grassy",
  },
  description,
  keywords: [
    "ground effect stabilizer",
    "GES",
    "drone crash impact analysis",
    "embedded systems",
    "flight controller",
    "autonomous robotics",
    "STM32",
    "Chungbuk Science High School",
    "just_grassy",
    "portfolio",
  ],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "just_grassy | Embedded Systems & Flight Tech",
    description,
    url: siteUrl,
    siteName: "just_grassy",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "just_grassy — Built to understand. Engineered to work.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "just_grassy | Embedded Systems & Flight Tech",
    description,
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
    <html lang="en">
      <body
        className={`${inter.variable} ${space.variable} ${mono.variable} ${geist.variable}`}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <RouteScroll />
        <Navigation />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
