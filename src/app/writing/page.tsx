import type { Metadata } from "next";
import { ProjectIndex } from "@/components/exhibition/project-index";
import { writingProjects } from "@/lib/projects";
export const metadata: Metadata = {
  title: "Writing",
  description:
    "Books, low-level development notes, and a student publishing community. Making the details easier to understand.",
  alternates: { canonical: "/writing" },
};
export default function Page() {
  return (
    <ProjectIndex
      category="WRITING"
      title="Knowledge, shared"
      description="Books, low-level development notes, and a student publishing community. Making the details easier to understand."
      projects={writingProjects}
    />
  );
}
