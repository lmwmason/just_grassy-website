import Image from "next/image";
import { BookOpen, ExternalLink, Github, FileText, Newspaper } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { StatusBadge } from "@/components/status-badge";
import { springSoft } from "@/lib/motion-presets";
import { findProjectByTag } from "@/data/portfolio";
import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  const hasLinks =
    project.links?.github || project.links?.paper || project.links?.preprint || project.links?.demo || project.links?.live || project.links?.book || project.links?.press;

  return (
    <MotionDiv
      id={project.slug}
      whileHover={{ y: -6 }}
      transition={springSoft}
      className="group scroll-mt-28 flex flex-col h-full rounded-2xl border border-border bg-card overflow-hidden shadow-elevate transition-shadow duration-300 hover:shadow-elevate-hover"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-primary/5 border-b border-border shrink-0">
        {project.bookCover ? (
          <div className="absolute inset-0 p-4">
            <div className="relative w-full h-full">
              <Image
                src={project.bookCover}
                alt={`${project.title} — book cover`}
                fill
                sizes="(min-width: 640px) 240px, 200px"
                className="object-contain"
              />
            </div>
          </div>
        ) : project.logo ? (
          <div className="absolute inset-0 p-8 sm:p-10">
            <div className="relative w-full h-full">
              <Image
                src={project.logo}
                alt={`${project.title} logo`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`object-contain ${project.logoInvertDark ? "dark:invert" : ""}`}
              />
            </div>
          </div>
        ) : project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-primary/40" strokeWidth={1.5} />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <StatusBadge status={project.status} />
        </div>
      </div>

      <div className="flex flex-col flex-1 gap-3 p-5 sm:p-6">
        <h3 className="text-base sm:text-lg font-black leading-snug tracking-tight group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-foreground-muted leading-relaxed">{project.summary}</p>

        {project.statusNote && (
          <p className="text-xs text-foreground-muted/80 italic leading-relaxed">{project.statusNote}</p>
        )}

        <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
          {project.tags.map((tag) => {
            const related = findProjectByTag(tag, project.slug);
            const className =
              "px-2.5 py-1 rounded-full bg-primary/5 text-primary/80 text-[10px] font-bold uppercase tracking-wide";
            return related ? (
              <a
                key={tag}
                href={`#${related.slug}`}
                title={`Related: ${related.title}`}
                className={`${className} hover:bg-primary/15 hover:text-primary transition-colors`}
              >
                {tag}
              </a>
            ) : (
              <span key={tag} className={className}>
                {tag}
              </span>
            );
          })}
        </div>

        <div className="pt-4 mt-1 border-t border-border text-xs text-foreground-muted font-medium">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span>{project.role}</span>
            {project.period && <span className="text-foreground-muted/70">{project.period}</span>}
          </div>
          {hasLinks && (
            <div className="flex flex-wrap gap-2 mt-4">
              {project.links?.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 text-primary font-bold hover:bg-primary/15 transition-colors">
                  <Github className="w-4 h-4" /> GitHub ↗
                </a>
              )}
              {project.links?.paper && (
                <a href={project.links.paper} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 text-primary font-bold hover:bg-primary/15 transition-colors">
                  <FileText className="w-4 h-4" /> {project.slug === "drone-ground-effect" ? "engrXiv" : "Read Paper"} ↗
                </a>
              )}
              {project.links?.preprint && (
                <a href={project.links.preprint} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 text-primary font-bold hover:bg-primary/15 transition-colors">
                  <FileText className="w-4 h-4" /> Research Square ↗
                </a>
              )}
              {project.links?.book && (
                <a href={project.links.book} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 text-primary font-bold hover:bg-primary/15 transition-colors">
                  <BookOpen className="w-4 h-4" /> View on BOOKK ↗
                </a>
              )}
              {project.links?.live && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 text-primary font-bold hover:bg-primary/15 transition-colors">
                  <ExternalLink className="w-4 h-4" /> View Live ↗
                </a>
              )}
              {project.links?.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 text-primary font-bold hover:bg-primary/15 transition-colors">
                  <ExternalLink className="w-4 h-4" /> View Demo ↗
                </a>
              )}
              {project.links?.press && (
                <a href={project.links.press} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 text-primary font-bold hover:bg-primary/15 transition-colors">
                  <Newspaper className="w-4 h-4" /> Press ↗
                </a>
              )}
            </div>
          )}
          {project.slug === "buildit" && (
            <a
              href="https://peerpush.com/p/buildit"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block max-w-full opacity-90 transition-opacity hover:opacity-100"
            >
              <img
                src="https://peerpush.com/p/buildit/badge.png"
                alt="BuildIt on PeerPush"
                width={230}
                className="h-auto max-w-full"
              />
            </a>
          )}
        </div>
      </div>
    </MotionDiv>
  );
}
