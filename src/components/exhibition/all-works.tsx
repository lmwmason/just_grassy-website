"use client";
import Link from "next/link";
import { projects } from "@/components/reference/config";
import { ProjectArtifact } from "@/components/reference/home";
import { LanguageToggle, useTranslation, useLanguage } from "@/components/language";

export default function AllWorks() {
  const t = useTranslation();
  const { language } = useLanguage();
  return (
    <main id="main" className="reference-portfolio">
      <div className="myworks-page">
        <header className="myworks-header">
          <div className="myworks-language"><LanguageToggle /></div>
          <Link href="/" className="back-button">
            {t("← Back to Home")}
          </Link>
          <h1>
            {language === "de" ? "Alle" : "All"} <span>{language === "de" ? "Projekte" : "Works"}</span>
          </h1>
          <p>{language === "de" ? `${projects.length} Projekte, Forschungsarbeiten und Publikationen` : `${projects.length} projects, research, and publications`}</p>
        </header>
        <div className="myworks-grid">
          {projects.map((project, i) => (
            <Link href={project.link} key={project.id} className="myworks-card">
              <div className="myworks-card-number">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="myworks-card-image">
                <ProjectArtifact project={project} />
              </div>
              <div className="myworks-card-info">
                <h2>{t(project.title)}</h2>
                <p className="myworks-card-category">{t(project.category)}</p>
                <p className="myworks-card-description">
                  {t(project.description)}
                </p>
                <p className="myworks-card-tech">{project.technologies}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
