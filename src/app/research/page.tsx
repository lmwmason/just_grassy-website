import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { ProjectIndex } from "@/components/exhibition/project-index";
import { researchProjects } from "@/lib/projects";
export const metadata: Metadata = pageMetadata('Research', 'Flight dynamics, terrain interaction, and passive descent. Independent work grounded in models, simulation, and careful interpretation.', "/research");
export default function Page() {
  return (
    <ProjectIndex
      category="RESEARCH"
      title="Questions worth pursuing"
      description="Flight dynamics, terrain interaction, and passive descent. Independent work grounded in models, simulation, and careful interpretation."
      projects={researchProjects.map(p => ({ ...p, icon: undefined })) as unknown as typeof researchProjects}
    />
  );
}
