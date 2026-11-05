import Link from "next/link";
import Image from "next/image";
import { allProjects } from "@/data/portfolio";
import { displayTitle, projectPath } from "@/lib/projects";
export const directions = [
  {
    key: "field-form",
    letter: "A",
    name: "Field & Form",
    description:
      "A Three.js terrain exhibition with hands-on camera controls, the full project archive, and a toolbox tied to the work.",
  },
  {
    key: "working-matter",
    letter: "B",
    name: "Working Matter",
    description:
      "A bold editorial portfolio. Full project coverage, a practical toolbox, and expressive typography.",
  },
  {
    key: "research-atlas",
    letter: "C",
    name: "Research Atlas",
    description:
      "A focused browsing experience. Select a project, inspect its artifact, and follow the question.",
  },
];
export function PrototypeBar({ active }: { active: string }) {
  return (
    <div className="p-reviewbar">
      <Link href="/preview">DESIGN STUDIES</Link>
      <nav aria-label="Compare prototypes">
        {directions.map((d) => (
          <Link
            href={`/preview/${d.key}`}
            key={d.key}
            aria-current={active === d.key ? "page" : undefined}
          >
            {d.letter}
            <span> / {d.name}</span>
          </Link>
        ))}
      </nav>
      <Link href="/" className="p-original">
        Current site ↗
      </Link>
    </div>
  );
}
export function PLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link className={`p-link ${className}`} href={href}>
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function PaperPreview() {
  return (
    <figure className="p-paper-preview">
      <a
        href="https://www.researchsquare.com/article/rs-10822671/v1"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Read the GES preprint on Research Square"
      >
        <Image
          src="/research/ges-first-page.png"
          alt="First manuscript page of GES: Ground Effect Stabilizer by Muwon Lee, showing the original title, author, and abstract."
          width={1061}
          height={1500}
          sizes="(max-width: 700px) 85vw, 440px"
        />
      </a>
      <figcaption>
        <span>GES · MANUSCRIPT PAGE 1 · PREPRINT</span>
        <a
          href="/research/ges-first-page.png"
          target="_blank"
          rel="noopener noreferrer"
        >
          Enlarge ↗
        </a>
      </figcaption>
    </figure>
  );
}
export function FullIndex({ variant = "" }: { variant?: string }) {
  return (
    <section className={`p-full-index ${variant}`} id="all-work">
      <details>
        <summary>
          <span>
            The complete index <sup>{allProjects.length}</sup>
          </span>
          <span className="p-index-toggle" aria-hidden="true">
            ＋
          </span>
        </summary>
        <div>
          {allProjects.map((p, i) => (
            <Link key={p.slug} href={projectPath(p)}>
              <span className="p-mono">{String(i + 1).padStart(2, "0")}</span>
              <span>{displayTitle(p)}</span>
              <small>{p.role}</small>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </details>
    </section>
  );
}
export function PFooter({
  className = "",
  practical = false,
}: {
  className?: string;
  practical?: boolean;
}) {
  return (
    <footer className={`p-footer ${className}`} id="contact">
      <div className="p-footer-pre">
        <span className="p-mono">NEXT QUESTION</span>
        <p>
          Research collaboration, engineering,
          <br />
          or a good conversation.
        </p>
      </div>
      <a className="p-footer-title" href="mailto:contact@just-grassy.com">
        {practical ? (
          "contact@just-grassy.com"
        ) : (
          <>
            Let’s make
            <br />
            <em>something matter.</em>
          </>
        )}
        <span aria-hidden="true">↗</span>
      </a>
      <div className="p-footer-bottom">
        <span>just_grassy / Muwon Lee</span>
        <div>
          <a href="https://github.com/lmwmason">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/lee-muwon/">LinkedIn ↗</a>
          <a href="https://velog.io/@lmwmason/">Velog ↗</a>
          <a href="mailto:contact@just-grassy.com">Email ↗</a>
        </div>
        <span className="p-mono">INDEPENDENT RESEARCH & ENGINEERING</span>
      </div>
    </footer>
  );
}
