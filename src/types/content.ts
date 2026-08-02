import type { LucideIcon } from "lucide-react";

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "under-review"
  | "planning"
  | "early-stage"
  | "in-development"
  | "research"
  | "ongoing";

export interface ProjectLinks {
  github?: string;
  paper?: string;
  demo?: string;
  press?: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  /** Optional — omit rather than guess; card layout handles absence gracefully. */
  period?: string;
  role: string;
  tags: string[];
  status: ProjectStatus;
  /** Short clarifying context shown under the summary, e.g. reviewer outcome. */
  statusNote?: string;
  links?: ProjectLinks;
  /** Path under /public. Omit to fall back to the icon tile. */
  image?: string;
  icon: LucideIcon;
}

export interface TimelineEntry {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Optional press coverage / award link shown under the description. */
  link?: string;
}

export interface TechCategory {
  title: string;
  icon: LucideIcon;
  items: string[];
}
