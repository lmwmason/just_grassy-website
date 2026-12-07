import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { ProjectIndex } from "@/components/exhibition/project-index";
import { writingProjects } from "@/lib/projects";
export const metadata: Metadata = pageMetadata('Writing', 'Books, low-level development notes, and a student publishing community. Making the details easier to understand.', "/writing");
export default function Page() {
  return (
    <ProjectIndex
      category="WRITING"
      title="Knowledge, shared"
      description="Books, low-level development notes, and a student publishing community. Making the details easier to understand."
      projects={writingProjects.map(p => ({ ...p, icon: undefined })) as unknown as typeof writingProjects}
    />
  );
}
