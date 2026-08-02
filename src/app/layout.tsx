import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://just-grassy.vercel.app";

const description =
  "Portfolio of just_grassy, a student at Chungbuk Science High School working on embedded systems and flight technology — including a drone crash-analysis paper under review at IEEE RA-L, flight controller research, and robotics built from the ground up.";

export const metadata: Metadata = {
  title: "just_grassy | Embedded Systems & Flight Tech",
  description,
  keywords: ["embedded systems", "flight controller", "drone", "autonomous robotics", "STM32", "IEEE RA-L", "Chungbuk Science High School", "just_grassy", "portfolio"],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "just_grassy | Embedded Systems & Flight Tech",
    description,
    url: siteUrl,
    siteName: "just_grassy",
    images: [{ url: "/image.png", width: 512, height: 512, alt: "just_grassy logo" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "just_grassy | Embedded Systems & Flight Tech",
    description,
    images: ["/image.png"],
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
    icon: "/image.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
