import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow, ArrowLink } from "@/components/exhibition/shared";
import {
  certificates,
  middleSchoolTimeline,
  techStack,
} from "@/data/portfolio";
import { ExpandFigure } from "@/components/exhibition/reading-tools";
export const metadata: Metadata = {
  title: "About",
  description:
    "Muwon Lee, just_grassy: independent research, embedded systems, flight dynamics, and technical publishing.",
  alternates: { canonical: "/about" },
};
export default function About() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muwon Lee",
    alternateName: "just_grassy",
    url: "https://just-grassy.vercel.app/about",
    sameAs: [
      "https://github.com/lmwmason",
      "https://orcid.org/0009-0007-9707-6384",
      "https://scholar.google.com/citations?user=kRgGfhIAAAAJ&hl=ko",
      "https://www.linkedin.com/in/lee-muwon/",
      "https://velog.io/@lmwmason/",
    ],
    knowsAbout: ["Embedded systems", "Flight dynamics", "Technical writing"],
  };
  return (
    <main id="main" className="wrap about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(json).replace(/</g, "\u003c"),
        }}
      />
      <div className="page-intro">
        <Eyebrow>ABOUT / MUWON LEE</Eyebrow>
        <h1>
          Muwon Lee.
          <br />
          On the bench. In flight<span className="accent">.</span>
        </h1>
      </div>
      <div className="about-main">
        <div className="personal-photo-pair">
          <Image src="/identity/field-portrait.jpg" alt="Muwon Lee outdoors with an FPV radio and goggles" width={2080} height={2080} sizes="(max-width: 760px) 90vw, 550px" priority />
          <Image className="personal-headshot" src="/identity/portrait.jpg" alt="Muwon Lee, formal portrait" width={140} height={140} sizes="140px" />
        </div>
        <div>
          <h2>
            Between the physical
            <br />
            and the programmable.
          </h2>
          <p>
            I’m Muwon Lee (이무원), an independent researcher and engineer at
            Chungbuk Science High School.
          </p>
          <p className="profile-current-roles">
            Currently a <strong>NANDA SHAPERS Ambassador</strong> and a <strong>Seeed Techsmith</strong>.
          </p>
          <p>
            I design and build embedded systems for flight and robotics, moving
            from circuit boards and register-level firmware to flight dynamics
            and simulation. GES is my primary research focus: understanding
            ground effect over irregular terrain and the limits of learned
            compensation.
          </p>
          <p>
            Writing is part of that process. I authored{" "}
            <span lang="ko">레지스터부터 시작하는 MCU 개발</span>, write about
            STM32 low-level drivers, and built IESBJ, a publishing platform for
            embedded-systems research.
          </p>
          <div className="link-row">
            <ArrowLink href="https://github.com/lmwmason">GitHub</ArrowLink>
            <ArrowLink href="https://scholar.google.com/citations?user=kRgGfhIAAAAJ&hl=ko">
              Google Scholar
            </ArrowLink>
            <ArrowLink href="https://orcid.org/0009-0007-9707-6384">
              ORCID
            </ArrowLink>
          </div>
        </div>
      </div>
      <section className="about-section">
        <Eyebrow>WORKING KNOWLEDGE</Eyebrow>
        <h2>Tools follow the problem.</h2>
        <div className="tool-list">
          {techStack.map((t) => (
            <div key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.items.map((x) => x.name).join(" / ")}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="about-section">
        <Eyebrow>EARLY EXPLORATIONS</Eyebrow>
        <h2>Where the questions began.</h2>
        {middleSchoolTimeline.map((t) => (
          <div className="journey-row" key={t.title}>
            <h3>{t.title}</h3>
            <p>{t.description}</p>
            {t.link && <ArrowLink href={t.link}>Public account</ArrowLink>}
          </div>
        ))}
      </section>
      <section className="about-section">
        <Eyebrow>CONTINUED LEARNING</Eyebrow>
        <h2>A record of showing up.</h2>
        <div className="certificate-list">
          {certificates.map((c) => (
            <div key={c.slug}>
              <div>
                <h3>{c.title}</h3>
                <p>
                  {c.issuer} · {c.date}
                </p>
              </div>
              {c.image && (
                <ExpandFigure label={`${c.title} · ${c.issuer}`}>
                  <Image
                    src={c.image}
                    alt={`${c.title} certificate`}
                    width={220}
                    height={170}
                    sizes="220px"
                  />
                </ExpandFigure>
              )}
            </div>
          ))}
        </div>
      </section>
      <div className="about-links">
        <ArrowLink href="https://www.linkedin.com/in/lee-muwon/">
          LinkedIn
        </ArrowLink>
        <ArrowLink href="https://velog.io/@lmwmason/">Velog</ArrowLink>
        <ArrowLink href="https://www.youtube.com/@GrassFPV-drone">
          YouTube
        </ArrowLink>
        <Link href="mailto:lmw.hpc@gmail.com" className="text-link">
          lmw.hpc@gmail.com ↗
        </Link>
      </div>
    </main>
  );
}
