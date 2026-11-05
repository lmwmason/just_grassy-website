import Image from "next/image";
import Link from "next/link";
import {
  coreProjects,
  teamProjects,
  ventures,
  writing,
  techStack,
} from "@/data/portfolio";
import {
  researchProjects,
  displayTitle,
  projectPath,
  statusLabel,
} from "@/lib/projects";
import { ProjectDirectory, type DirectoryGroup } from "./project-directory";
import { PLink } from "./shared";
const resourceLabels: Record<string, string> = {
  github: "GitHub",
  paper: "Research",
  preprint: "Preprint",
  demo: "Demo",
  live: "Live project",
  book: "Book preview & purchase",
  press: "Project account",
};
export function PortfolioProjects() {
  const source = [
    {
      id: "research",
      title: "Research",
      description: "Flight dynamics, simulation, and passive descent.",
      projects: researchProjects,
    },
    {
      id: "embedded",
      title: "Embedded systems",
      description:
        "Flight electronics, firmware, power, and drone infrastructure.",
      projects: coreProjects.filter((p) => !researchProjects.includes(p)),
    },
    {
      id: "products",
      title: "Products & teams",
      description: "Independent products and shared engineering work.",
      projects: [...ventures, ...teamProjects],
    },
    {
      id: "writing",
      title: "Writing",
      description:
        "A published book, low-level development articles, and a student journal.",
      projects: writing,
    },
  ];
  const groups: DirectoryGroup[] = source.map((g) => ({
    ...g,
    projects: g.projects.map((p) => ({
      slug: p.slug,
      title: displayTitle(p),
      href: projectPath(p),
      summary: p.summary,
      role: p.role,
      status:
        p.slug === "borderless"
          ? "Hackathon prototype"
          : p.slug === "samara-autorotation"
            ? "Research project"
            : statusLabel[p.status] || p.status,
      tags: p.tags,
      resources: Object.entries(p.links || {}).map(([key, href]) => ({
        label: resourceLabels[key] || key,
        href: href!,
      })),
    })),
  }));
  return <ProjectDirectory groups={groups} />;
}
const verifiedToolLinks: Record<string, string> = {
  C: "/research/drone-crash-monte-carlo",
  STM32: "/engineering/delibot",
  Arduino: "/engineering/cutist",
  "Raspberry Pi": "/engineering/delibot",
  KiCad: "/engineering/custom-bec-pcb",
  JLCPCB: "/engineering/custom-bec-pcb",
};
const related: Record<string, { title: string; href: string }[]> = {
  Languages: [
    {
      title: "C99 embedded prediction library",
      href: "/research/drone-crash-monte-carlo",
    },
  ],
  Embedded: [
    { title: "Delibot — STM32 firmware", href: "/engineering/delibot" },
    { title: "Cutist — Arduino", href: "/engineering/cutist" },
  ],
  "Hardware Design": [
    {
      title: "Custom BEC — KiCad & JLCPCB",
      href: "/engineering/custom-bec-pcb",
    },
  ],
  "Flight & Autonomy": [
    {
      title: "GES — ground-effect research",
      href: "/research/drone-ground-effect",
    },
  ],
  "AI & Compute": [
    {
      title: "GES — learned estimation",
      href: "/research/drone-ground-effect",
    },
    { title: "cbgpu — shared compute", href: "/engineering/cbgpu" },
  ],
};
export function PortfolioToolbox() {
  return (
    <section id="toolbox" className="p-toolbox">
      <div className="p-toolbox-intro">
        <span className="p-mono">02 / TECHNICAL TOOLBOX</span>
        <h2>
          The tools
          <br />
          <em>behind the work.</em>
        </h2>
        <p>
          A working toolbox across firmware, electronics, flight, and software.
          Follow a linked tool to see the project behind it.
        </p>
        <PLink href="https://github.com/lmwmason">Explore my GitHub</PLink>
      </div>
      <div className="p-toolbox-list">
        {techStack.map((category, i) => (
          <section className="p-toolbox-category" key={category.title}>
            <div className="p-toolbox-category-title">
              <span className="p-mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{category.title}</h3>
            </div>
            <div>
              <ul aria-label={`${category.title} tools`}>
                {category.items.map((item) => {
                  const href = verifiedToolLinks[item.name];
                  return (
                    <li key={item.name}>
                      {href ? (
                        <Link
                          href={href}
                          aria-label={`${item.name} — related project`}
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <span>{item.name}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              {related[category.title] && (
                <div className="p-toolbox-evidence">
                  <span className="p-mono">RELATED WORK</span>
                  {related[category.title].map((r) => (
                    <Link key={r.href} href={r.href}>
                      {r.title} ↗
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
export function PortfolioIntroduction() {
  return (
    <section className="p-practice-intro" id="profile">
      <div className="p-practice-person">
        <Image
          src="/profile.jpg"
          alt="Muwon Lee, just_grassy"
          width={100}
          height={100}
          sizes="64px"
        />
        <div>
          <h2>
            Muwon Lee <span lang="ko">이무원</span>
          </h2>
          <p>Independent researcher & embedded systems engineer</p>
          <span>Chungbuk Science High School</span>
        </div>
      </div>
      <div className="p-practice-copy">
        <p>
          I work from circuit boards and register-level firmware to flight
          dynamics, robotics, and technical publishing.
        </p>
        <div>
          <PLink href="/about">About & background</PLink>
          <PLink href="https://github.com/lmwmason">GitHub</PLink>
          <PLink href="mailto:contact@just-grassy.com">Contact</PLink>
        </div>
      </div>
    </section>
  );
}
export function PortfolioShortcuts() {
  return (
    <nav className="p-portfolio-shortcuts" aria-label="Portfolio sections">
      <a href="#portfolio">
        Projects <span>Explore ↓</span>
      </a>
      <a href="#toolbox">
        Toolbox <span>↓</span>
      </a>
      <a href="#research-focus">
        GES research <span>↓</span>
      </a>
      <a href="#profile">
        About <span>↓</span>
      </a>
    </nav>
  );
}
