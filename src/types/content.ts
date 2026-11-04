import type { LucideIcon } from "lucide-react";
import type { ComponentType } from "react";

/** Any icon component (lucide-react or react-icons) rendered as className-only. */
export type IconComponent = ComponentType<{ className?: string }>;

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "under-review"
  | "planning"
  | "early-stage"
  | "in-development"
  | "report"
  | "research"
  | "ongoing";

export interface ProjectLinks {
  github?: string;
  paper?: string;
  preprint?: string;
  demo?: string;
  live?: string;
  book?: string;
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
  /** Path under /public. Omit to fall back to the icon tile. Full-bleed photo — use `logo` instead for a brand mark. */
  image?: string;
  /** Portrait book cover, displayed without cropping. */
  bookCover?: string;
  /** Path under /public. A square brand logo, rendered contained (not cropped) on a neutral panel. Takes priority over `image`. */
  logo?: string;
  /** Set true for dark-colored logos on a transparent background, so they stay visible in dark mode. */
  logoInvertDark?: boolean;
  icon: LucideIcon;
}

export interface TimelineEntry {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Optional press coverage / award link shown under the description. */
  link?: string;
  /** Optional slug of a related project card, linked as "See where this led". */
  relatedSlug?: string;
  relatedLabel?: string;
}

export interface TechItem {
  name: string;
  icon: IconComponent;
}

export interface TechCategory {
  title: string;
  icon: LucideIcon;
  items: TechItem[];
}

export interface Certificate {
  slug: string;
  title: string;
  issuer: string;
  /** Optional — only set when actually known. */
  date?: string;
  /** Path under /public. Omit to fall back to an icon tile. */
  image?: string;
  url?: string;
}
