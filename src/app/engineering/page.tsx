import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { ProjectIndex } from "@/components/exhibition/project-index";
import { engineeringProjects } from "@/lib/projects";
export const metadata: Metadata = pageMetadata('Engineering', 'Embedded hardware, flight systems, collaborative platforms, and the decisions that connect them.', "/engineering");
export default function Page() {
  return (
    <ProjectIndex
      category="ENGINEERING"
      title="From principle to practice"
      description="Embedded hardware, flight systems, collaborative platforms, and the decisions that connect them."
      projects={engineeringProjects.map(p => ({ ...p, icon: undefined })) as unknown as typeof engineeringProjects}
    />
  );
}
