import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { engineeringProjects, displayTitle } from "@/lib/projects";
import { CaseStudy } from "@/components/exhibition/case-study";
export const dynamicParams = false;
export function generateStaticParams() {
  return engineeringProjects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = engineeringProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: displayTitle(p),
    description: p.summary,
    alternates: { canonical: `/engineering/${slug}` },
    openGraph: {
      title: displayTitle(p),
      description: p.summary,
      url: `/engineering/${slug}`,
    },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = engineeringProjects.find((p) => p.slug === slug);
  if (!project) notFound();
  return <CaseStudy project={project} category="engineering" />;
}
