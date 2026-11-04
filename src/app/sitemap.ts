import type { MetadataRoute } from "next";
import {
  researchProjects,
  engineeringProjects,
  writingProjects,
  projectPath,
} from "@/lib/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/research",
    "/engineering",
    "/writing",
    "/about",
    "/myworks",
    ...[...researchProjects, ...engineeringProjects, ...writingProjects].map(
      projectPath,
    ),
  ].map((path) => ({
    url: `https://just-grassy.vercel.app${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
