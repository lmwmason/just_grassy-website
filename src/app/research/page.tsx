import type { Metadata } from "next";
import { ProjectIndex } from "@/components/exhibition/project-index";
import { researchProjects } from "@/lib/projects";
export const metadata: Metadata = {
  title: "Research",
  description:
    "Flight dynamics, terrain interaction, and passive descent. Independent work grounded in models, simulation, and careful interpretation.",
  alternates: { canonical: "/research" },
};
export default function Page() {
  return (
    <ProjectIndex
      category="RESEARCH"
      title="Questions worth pursuing"
      description="Flight dynamics, terrain interaction, and passive descent. Independent work grounded in models, simulation, and careful interpretation."
      projects={researchProjects}
    />
  );
}
