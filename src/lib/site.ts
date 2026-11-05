import type { Metadata } from "next";

export const siteUrl = "https://just-grassy.vercel.app";
export const siteTitle = "Muwon Lee | just_grassy";
export const siteDescription = "Muwon Lee (just_grassy), independent researcher and embedded systems engineer. Explore ground-effect research, drone firmware, robotics, and register-level MCU development.";
export const person = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Muwon Lee",
  alternateName: ["이무원", "just_grassy", "lmwmason"],
  url: `${siteUrl}/about`,
  image: `${siteUrl}/identity/portrait.jpg`,
  description: "Independent researcher and embedded systems engineer working on flight dynamics, drone firmware, and technical publishing.",
  sameAs: [
    "https://github.com/lmwmason",
    "https://www.linkedin.com/in/lee-muwon/",
    "https://orcid.org/0009-0007-9707-6384",
    "https://scholar.google.com/citations?user=kRgGfhIAAAAJ&hl=ko",
    "https://velog.io/@lmwmason/",
    "https://www.youtube.com/@GrassFPV-drone",
  ],
  knowsAbout: ["Embedded systems", "Flight dynamics", "Drone firmware", "Technical writing"],
};
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = `${title} | Muwon Lee`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: "just_grassy",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Muwon Lee — Research & Engineering" }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: ["/opengraph-image"] },
  };
}
