"use client";
import Image from "next/image";
import { useTranslation } from "@/components/language";
import { projects as projectArtifacts } from "@/components/reference/config";
import Link from "next/link";
import type { Project } from "@/types/content";
import { displayTitle, projectPath, statusLabel } from "@/lib/projects";
import { Eyebrow } from "./shared";
export function ProjectIndex({
  category,
  title,
  description,
  projects,
}: {
  category: string;
  title: string;
  description: string;
  projects: Project[];
}) {
  const t = useTranslation();
  return (
    <main id="main" className="wrap index-page">
      <div className="page-intro">
        <Eyebrow>{t(category)} / {t("THE INDEX")}</Eyebrow>
        <h1>
          {t(title)}
          <span className="accent">.</span>
        </h1>
        <p>{t(description)}</p>
      </div>
      <div className="archive-list">
        {projects.map((p, i) => (
          <Link className="archive-row" href={projectPath(p)} key={p.slug}>
            <span className="mono archive-number">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="archive-content">
              <span className="mono">
                {t(p.role)} · {t(statusLabel[p.status] || p.status)}
              </span>
              <h2 lang={p.bookCover ? "ko" : undefined}>{t(displayTitle(p))}</h2>
              <p>{t(p.summary)}</p>
              <span className="mono archive-tags">{p.tags.map(t).join(" / ")}</span>
            </div>
            <div className="archive-side">
              {projectArtifacts.some(a => a.id === p.slug) && (
                <Image
                  src={projectArtifacts.find(a => a.id === p.slug)!.image}
                  alt={`${displayTitle(p)} — project image`}
                  width={260}
                  height={200}
                  className={p.bookCover ? "archive-book" : ""}
                />
              )}
              <span aria-hidden="true">↗</span>
            </div>
          </Link>
        ))}
      </div>
      <p className="archive-note mono">
        {t("PROJECT NOTES / SCOPE, CONTRIBUTION & ORIGINAL RESOURCES.")}
      </p>
    </main>
  );
}
