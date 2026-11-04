"use client";
import Link from "next/link";
import { useState } from "react";
export type DirectoryProject = {
  slug: string;
  title: string;
  href: string;
  summary: string;
  role: string;
  status: string;
  tags: string[];
  resources: { label: string; href: string }[];
};
export type DirectoryGroup = {
  id: string;
  title: string;
  description: string;
  projects: DirectoryProject[];
};
export function ProjectDirectory({ groups }: { groups: DirectoryGroup[] }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const total = groups.reduce((n, g) => n + g.projects.length, 0);
  const search = query.trim().toLowerCase();
  const visible = groups
    .filter((g) => category === "all" || category === g.id)
    .map((g) => ({
      ...g,
      projects: g.projects.filter(
        (p) =>
          !search ||
          [p.title, p.summary, p.role, ...p.tags]
            .join(" ")
            .toLowerCase()
            .includes(search),
      ),
    }))
    .filter((g) => g.projects.length);
  const count = visible.reduce((n, g) => n + g.projects.length, 0);
  function reset() {
    setCategory("all");
    setQuery("");
  }
  return (
    <section id="portfolio" className="p-portfolio">
      <div className="p-portfolio-heading">
        <span className="p-mono">01 / PROJECTS & CONTRIBUTIONS</span>
        <h2>
          Projects,
          <br />
          <em>in context.</em>
        </h2>
        <p>
          Research, hardware, software, and publishing—with the role, stack, and
          status for each project.
        </p>
      </div>
      <div className="p-directory-controls">
        <div
          className="p-directory-filters"
          role="group"
          aria-label="Filter projects by area"
        >
          <button
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
          >
            All work <span>{total}</span>
          </button>
          {groups.map((g) => (
            <button
              key={g.id}
              aria-pressed={category === g.id}
              onClick={() => setCategory(g.id)}
            >
              {g.title}
              <span>{g.projects.length}</span>
            </button>
          ))}
        </div>
        <label className="p-directory-search">
          <span className="p-mono">FIND A PROJECT OR TECHNOLOGY</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try STM32, GES, robotics…"
          />
        </label>
      </div>
      <div className="p-directory-count">
        <p aria-live="polite">
          {count} of {total} projects
        </p>
        {(category !== "all" || query) && (
          <button onClick={reset}>Reset filters ×</button>
        )}
      </div>
      <div className="p-directory-results">
        {visible.map((g) => (
          <section className="p-directory-group" key={g.id}>
            <header>
              <h3>{g.title}</h3>
              <p>{g.description}</p>
            </header>
            <div>
              {g.projects.map((p, i) => (
                <article
                  key={p.slug}
                  id={`work-${p.slug}`}
                  className={`p-directory-project ${p.slug === "drone-ground-effect" ? "p-featured-record" : ""}`}
                >
                  <span className="p-mono p-record-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="p-record-main">
                    {p.slug === "drone-ground-effect" && (
                      <span className="p-mono p-record-featured">
                        FEATURED RESEARCH
                      </span>
                    )}
                    <h4
                      lang={
                        p.slug === "register-level-mcu-development"
                          ? "ko"
                          : undefined
                      }
                    >
                      <Link href={p.href}>
                        {p.title}
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </h4>
                    <p>{p.summary}</p>
                    <p className="p-record-tags">{p.tags.join(" / ")}</p>
                    <div className="p-record-resources">
                      {p.resources.map((r) => (
                        <a key={r.href} href={r.href}>
                          {r.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                  <dl className="p-record-scope">
                    <div>
                      <dt>ROLE / SCOPE</dt>
                      <dd>{p.role}</dd>
                    </div>
                    <div>
                      <dt>STATUS</dt>
                      <dd>{p.status}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      {!count && (
        <div className="p-directory-empty">
          <h3>No matching projects.</h3>
          <p>Try a technology such as STM32, or return to all work.</p>
          <button onClick={reset}>Show all {total} projects ↗</button>
        </div>
      )}
    </section>
  );
}
