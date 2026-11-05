import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { projects } from "@/components/reference/config";
import { ProjectArtifact } from "@/components/reference/home";
import "@/components/reference/myworks-original.css";

export const metadata = pageMetadata("All Works", "Projects, research, and technical publications by Muwon Lee (just_grassy).", "/myworks");

export default function AllWorks() {
  return (
    <main id="main" className="reference-portfolio">
      <div className="myworks-page">
        <header className="myworks-header">
          <Link href="/" className="back-button">
            ← Back to Home
          </Link>
          <h1>
            All <span>Works</span>
          </h1>
          <p>{projects.length} projects, research, and publications</p>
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
                <h2>{project.title}</h2>
                <p className="myworks-card-category">{project.category}</p>
                <p className="myworks-card-description">
                  {project.description}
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
