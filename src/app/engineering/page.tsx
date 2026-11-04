import type { Metadata } from "next";
import { ProjectIndex } from "@/components/exhibition/project-index";
import { engineeringProjects } from "@/lib/projects";
export const metadata: Metadata = {
  title: "Engineering",
  description:
    "Embedded hardware, flight systems, collaborative platforms, and the decisions that connect them.",
  alternates: { canonical: "/engineering" },
};
export default function Page() {
  return (
    <ProjectIndex
      category="ENGINEERING"
      title="From principle to practice"
      description="Embedded hardware, flight systems, collaborative platforms, and the decisions that connect them."
      projects={engineeringProjects}
    />
  );
}
