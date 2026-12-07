"use client";
import Image from "next/image";
import { useTranslation } from "@/components/language";
import Link from "next/link";
import katex from "katex";
import "katex/dist/katex.min.css";
import {
  gesSections,
  otherResearchSections,
  engineeringNotes,
  type Section,
} from "@/content/case-studies";
import { displayTitle, statusLabel } from "@/lib/projects";
import type { Project } from "@/types/content";
import { Eyebrow, ArrowLink } from "./shared";
import {
  ReadingProgress,
  ExpandFigure,
  SectionToc,
} from "./reading-tools";

import { GesPaperFigure, GesResults } from "./ges-paper";
import { person, siteUrl, serializeJsonLd } from "@/lib/site";
import { DdfReportFigure, DdfResults } from "./ddf-report";
import { hasResearchDocument, ResearchDocument, ResearchEvidence, ResearchSourceLinks, ResearchCode } from "./research-evidence";
function anchor(title: string) {
  return title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
}
export function CaseStudy({
  project: p,
  category,
}: {
  project: Project;
  category: string;
}) {
  const t = useTranslation();
  const ges = p.slug === "drone-ground-effect";
  const ddf = p.slug === "drone-crash-monte-carlo";
  const note = engineeringNotes[p.slug];
  const book = !!p.bookCover;
  let sections: Section[] = ges
    ? gesSections
    : otherResearchSections[p.slug]
      ? otherResearchSections[p.slug]
      : note
        ? [
            {
              title: "Project introduction",
              body: [
                p.summary,
                t(p.role) + ". " + t(statusLabel[p.status] || p.status) + ".",
              ],
            },
            { title: "Problem", body: [note.problem] },
            { title: "Requirements", body: [note.requirements] },
            { title: "Architecture", body: [note.architecture] },
            { title: "Hardware / software stack", body: [p.tags.map(t).join(" · ")] },
            { title: "Implementation", body: [note.implementation] },
            { title: "Technical challenges", body: [note.challenge] },
            { title: "Testing", body: [note.testing] },
            { title: "Results", body: [note.result] },
            { title: "Lessons learned", body: [note.lesson] },
          ]
        : book
          ? [
              {
                title: "Overview",
                body: [
                  p.summary,
                  "Written by 이무원 (Muwon Lee). The actual published cover is shown above.",
                ],
              },
              {
                title: "From registers to peripherals",
                body: [
                  "The book introduces the hardware beneath MCU abstractions: memory maps, GPIO, clock configuration, and interrupts.",
                  "It is for readers who want to understand the relationship between firmware operations and the peripheral registers that make them possible.",
                ],
              },
              {
                title: "Book preview and availability",
                body: [
                  "The BOOKK listing provides the publisher’s preview and purchase information. Follow the original listing for current edition details, availability, and pricing. ",
                ],
              },
            ]
          : [
              { title: "Overview", body: [p.summary] },
              {
                title: "Scope and contribution",
                body: [
                  p.role,
                  p.slug === "borderless"
                    ? "A working team prototype created under hackathon time constraints. This is an additional product experiment, outside the main flight and embedded-systems research focus."
                    : p.statusNote ||
                      "The project description and status follow the existing public portfolio.",
                ],
              },
              {
                title: "Technical focus",
                body: [
                  p.tags.map(t).join(" · "),
                  p.slug === "borderless"
                    ? "The public post describes AI-assisted regulatory research, a Decision Twin for comparing expansion scenarios, and Korean–English collaboration with experts."
                    : "The public record establishes these areas of work. Detailed implementation artifacts are linked where available.",
                ],
              },
              {
                title: "Evidence and limitations",
                body: [
                  p.slug === "borderless"
                    ? "The author describes a prototype with room for improvement. No production deployment, adoption metrics, or validated legal outcomes are claimed."
                    : p.status === "planning" || p.status === "early-stage"
                      ? "This project is a concept or early-stage effort. It is not presented as a finished or validated system."
                      : "Additional measurements and test results are not included in the public project summary.",
                ],
              },
              {
                title: "Resources",
                body: [
                  p.links
                    ? "Explore the original resources below for the publicly shared implementation, demonstration, publication, or project account."
                    : "Source files and additional project artifacts have not been linked publicly. Contact me for an appropriate project overview.",
                ],
              },
            ];
  const resources = Object.entries({
    ...p.links,
    ...(ddf ? {
      originalReport: "https://iesbj.vercel.app/papers/cmpvf9zjc000004jzv6x5qcgm",
      preprintPdf: "https://engrxiv.org/preprint/download/8747/14179",
      manuscript: "https://iavzrkczhiorayhvrizv.supabase.co/storage/v1/object/public/papers/cmpvf9zjc000004jzv6x5qcgm_en_1780331281176.pdf",
      koreanReport: "https://iavzrkczhiorayhvrizv.supabase.co/storage/v1/object/public/papers/cmpvf9zjc000004jzv6x5qcgm_ko_1780331281176.pdf",
    } : {}),
    ...(ges ? {
      github: "https://github.com/lmwmason/GES",
      manuscript: "https://assets-eu.researchsquare.com/files/rs-10822671/v1_covered_68dece77-cf81-4406-a139-9f3f59bafbbe.pdf",
    } : {}),
  });
  const equation = katex.renderToString(
    String.raw`u_{\mathrm{ff}} \propto \frac{1}{\sqrt{\hat{f}_{\mathrm{GE}}}}`,
    { throwOnError: false, displayMode: true },
  );
  return (
    <main id="main" className="case-page">
      {ddf && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        "@context": "https://schema.org",
        "@type": "ScholarlyArticle",
        "@id": "https://doi.org/10.31224/8747",
        headline: p.title,
        author: person,
        datePublished: "2026-11-08",
        creativeWorkStatus: "Preprint",
        url: "https://engrxiv.org/preprint/view/8747",
        sameAs: "https://doi.org/10.31224/8747",
        mainEntityOfPage: `${siteUrl}/research/drone-crash-monte-carlo`,
        license: "https://creativecommons.org/licenses/by/4.0/",
        identifier: { "@type": "PropertyValue", propertyID: "DOI", value: "10.31224/8747" },
      }) }} />}
      <ReadingProgress />
      <div className="wrap">
        <Link href="/myworks" className="back-link mono">
          {t("← ALL WORK")}
        </Link>
        <header className={`case-header ${ges || ddf || hasResearchDocument(p.slug) ? "case-header-paper" : ""}`}>
          <div className="case-heading-copy">
          <Eyebrow>
            {p.status === "report" ? t("RESEARCH / REPORT") : ges || ddf ? t("RESEARCH / PREPRINT") : `${t(category.toUpperCase())} / ${t(statusLabel[p.status] || p.status)}`}
          </Eyebrow>
          <h1 lang={book ? "ko" : undefined}>{ges ? "GES — Ground Effect Stabilizer" : t(displayTitle(p))}</h1>
          <p>{t(p.summary)}</p>
          <div className="case-meta">
            <span>{t(p.role)}</span>
            {ddf && <span>{t("EngrXiv · 8 November 2026 · DOI 10.31224/8747")}</span>}
            <span>{p.tags.map(t).join(" / ")}</span>
          </div>
          </div>
          {ges && <div className="case-paper-preview"><GesPaperFigure name="first-page" /></div>}
          {ddf && <div className="case-paper-preview"><DdfReportFigure page="first" /></div>}
          {hasResearchDocument(p.slug) && <div className="case-paper-preview"><ResearchDocument slug={p.slug} first /></div>}
        </header>
        {ges ? (
          <div className="ges-opening">
            <div><span className="eyebrow">{t("THE RESEARCH QUESTION")}</span><h2>{t("Accurate predictions.")}<br /><span>{t("Better control?")}</span></h2></div>
            <p>{t("Learned models predict ground effect well offline. The closed-loop experiments tell a more demanding story: accuracy alone does not improve the controller.")}</p>
          </div>
        ) : p.slug === "extreme-environment-drone-firmware" ? (
          <ExpandFigure label="극한상황 대응 펌웨어를 탑재한 드론의 실험 장면 · 저자 제공 사진">
            <Image
              src="/projects/extreme-fc-flight.jpg"
              alt="Drone experiment with the Extreme Environment Drone Firmware extreme-condition firmware installed. Author-provided photograph."
              width={582}
              height={492}
              priority
            />
          </ExpandFigure>
        ) : ddf ? null : p.slug === "cbgpu" ? (
          <ExpandFigure label="cbgpu school-life platform, actual service screenshot">
            <Image src="/projects/cbgpu-home.png" alt="cbgpu school-life service showing self-study applications, timetable, meals, wake-up music, shared resources, contests, study matching and voting" width={1920} height={963} sizes="(max-width:760px) 90vw, 1000px" priority />
          </ExpandFigure>
        ) : p.slug === "cansat" ? (
          <ExpandFigure label="CanSat PCB and firmware">
            <Image
              src="/projects/cansat-parent-pcb.png"
              alt="Original 3D render of the CanSat parent through-hole PCB, from the author's project repository."
              width={1600}
              height={1200}
            />
          </ExpandFigure>
        ) : p.bookCover ? (
          <ExpandFigure label="BOOKK purchase page for 레지스터부터 시작하는 MCU 개발">
            <Image
              src="/projects/mcu-book-purchase.png"
              alt="BOOKK purchase page for 레지스터부터 시작하는 MCU 개발 by 이무원, showing the actual book cover and publication information"
              width={1920}
              height={968}
              sizes="(max-width:760px) 90vw, 1300px"
              priority
            />
          </ExpandFigure>
        ) : null}
        <div className="case-layout">
          <aside className="case-toc">
            <span className="mono">{t("ON THIS PAGE")}</span>
            <SectionToc
              sections={sections.map((s) => ({
                id: anchor(s.title),
                title: t(s.title),
              }))}
            />
          </aside>
          <article className="case-body">
            {sections.map((s, i) => (
              <section key={s.title} id={anchor(s.title)}>
                <span className="mono section-number">
                  {String(i + 1).padStart(2, "0")} /
                </span>
                <h2>{t(s.title)}</h2>
                {s.body.map((b, j) => (
                  <p key={j}>{t(b)}</p>
                ))}
                {ges && s.title === "System architecture" && (
                  <>
                    <GesPaperFigure name="architecture" />
                    <div
                      className="equation"
                      dangerouslySetInnerHTML={{ __html: equation }}
                    />
                  </>
                )}
                {ges && s.title === "Results" && <GesResults />}
                {ddf && s.title === "Results" && <DdfResults />}
                {hasResearchDocument(p.slug) && s.title === "Results" && <ResearchEvidence slug={p.slug} />}
                {s.title === "System architecture" && <ResearchCode slug={p.slug} />}
                {ges && s.title === "Problem definition" && (
                  <div className="ges-pilot-photos"><GesPaperFigure name="pilot-camera" /><GesPaperFigure name="pilot-lighting" /></div>
                )}
                {ges && s.title === "Methodology" && <GesPaperFigure name="offline-models" />}
                {book && s.title === "From registers to peripherals" && (
                  <div className="topic-list">
                    {["Memory maps", "GPIO", "Clocks", "Interrupts"].map(
                      (topic, i) => (
                        <span key={topic}>
                          <span className="mono">0{i + 1}</span>
                          {t(topic)}
                        </span>
                      ),
                    )}
                  </div>
                )}

              </section>
            ))}
            <section id="project-resources">
              <h2>{t(ges ? "Original publications" : "Project resources")}</h2>
              <div className="resource-links">
                {resources.length === 0 && (
                  <ArrowLink href="mailto:contact@just-grassy.com">
                    {t("Ask about this project")}
                  </ArrowLink>
                )}
                {resources.map(([name, url]) => (
                  <ArrowLink key={name} href={url!}>
                    {t((
                      {
                        github: "GitHub source",
                        manuscript: ddf ? "Read the report (PDF)" : "Read the illustrated manuscript (PDF)",
                        koreanReport: "Read the original Korean report (PDF)",
                        paper: ges
                          ? "Read the preprint"
                          : ddf ? "Preprint DOI: 10.31224/8747" : "Read original research",
                        preprint: ddf ? "Read the EngrXiv preprint" : "Research Square",
                        preprintPdf: "Download the EngrXiv preprint (PDF)",
                        originalReport: "Original DDF report on IESBJ",
                        demo: "Project demo",
                        live: "Live project",
                        book: "Preview & purchase on BOOKK",
                        press:
                          p.slug === "borderless"
                            ? "Author’s LinkedIn project account"
                            : "Public project account",
                      } as Record<string, string>
                    )[name] || name)}
                  </ArrowLink>
                ))}
              </div>
              <ResearchSourceLinks slug={p.slug} />
              <p className="source-note">
                {t(ges
                  ? "Source: Muwon Lee, GES, Research Square v1 · DOI 10.21203/rs.3.rs-10822671/v1 · CC BY 4.0. Figures reproduced from the original manuscript."
                  : ddf ? "Muwon Lee, EngrXiv preprint v1, posted 8 November 2026 · DOI 10.31224/8747 · CC BY 4.0. The numerical tables shown here are transcribed from the original IESBJ report; implementation details are checked against the public DDF repository. Simulation results are distinct from physical validation." : hasResearchDocument(p.slug) ? "Content checked against the original report and linked implementation where available. Reported simulation or dataset results are distinct from physical validation." : t("Content follows the existing portfolio") +
                    (p.slug === "borderless"
                      ? t(" and the author’s linked public project post")
                      : "") +
                    (resources.length
                      ? t(". Explore the original resources for further details.")
                      : t(". Additional technical material has not been linked publicly; get in touch to discuss the project.")))}
              </p>
            </section>
          </article>
        </div>
        <div className="case-end">
          <span className="mono">{t("KEEP EXPLORING")}</span>
          <ArrowLink href={`/${category}`}>{t("Back to")} {category}</ArrowLink>
        </div>
      </div>
    </main>
  );
}
