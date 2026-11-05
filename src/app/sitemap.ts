import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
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
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
