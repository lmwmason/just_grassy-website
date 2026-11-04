import {
  coreProjects,
  teamProjects,
  ventures,
  writing,
} from "@/data/portfolio";
import type { Project } from "@/types/content";
export const researchProjects = coreProjects.filter((p) =>
  [
    "drone-ground-effect",
    "drone-crash-monte-carlo",
    "samara-autorotation",
    "imu-integration",
    "lipo-thermal-guard",
  ].includes(p.slug),
);
export const engineeringProjects = [
  ...coreProjects.filter((p) => !researchProjects.includes(p)),
  ...ventures,
  ...teamProjects,
];
export const writingProjects = writing;
export function projectPath(p: Project) {
  return `/${researchProjects.some((x) => x.slug === p.slug) ? "research" : writingProjects.some((x) => x.slug === p.slug) ? "writing" : "engineering"}/${p.slug}`;
}
export function displayTitle(p: Project) {
  return p.slug === "drone-ground-effect"
    ? "GES — Ground Effect Stabilizer"
    : p.slug === "drone-crash-monte-carlo"
      ? "DDF — Drone Drop Finder"
      : p.title;
}
export const statusLabel: Record<string, string> = {
  report: "Research report",
  research: "Research · preprint",
  "under-review": "Research project",
  "in-progress": "In progress",
  completed: "Completed",
  planning: "Concept / planning",
  "early-stage": "Early stage",
};
