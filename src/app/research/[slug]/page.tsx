import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { notFound } from "next/navigation";
import { researchProjects, displayTitle } from "@/lib/projects";
import { CaseStudy } from "@/components/exhibition/case-study";
export const dynamicParams = false;
export function generateStaticParams() {
  return researchProjects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = researchProjects.find((x) => x.slug === slug);
  if (!p) return {};
  const metadata = pageMetadata(displayTitle(p), p.summary, `/research/${slug}`);
  if (slug === "drone-crash-monte-carlo") {
    metadata.other = {
      citation_title: p.title,
      citation_author: "Muwon Lee",
      citation_author_institution: "Chungbuk Science High School",
      citation_publication_date: "2026/11/08",
      citation_doi: "10.31224/8747",
      citation_pdf_url: "https://engrxiv.org/preprint/download/8747/14179",
    };
  }
  return metadata;
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = researchProjects.find((p) => p.slug === slug);
  if (!project) notFound();
  return <CaseStudy project={{ ...project, icon: undefined } as unknown as typeof project} category="research" />;
}
