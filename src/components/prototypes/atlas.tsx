"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
const entries = [
  {
    name: "GES",
    category: "RESEARCH",
    title: (
      <>
        A question
        <br />
        of <em>proximity.</em>
      </>
    ),
    summary:
      "Ground-effect estimation over irregular terrain. A study of the distance between predictive accuracy and useful control.",
    href: "/research/drone-ground-effect",
    image: "/research/ges-first-page.png",
    alt: "Original first manuscript page of the GES preprint by Muwon Lee.",
    caption: "GES PREPRINT / MANUSCRIPT PAGE 1",
    meta: "Independent research · Preprint",
  },
  {
    name: "Extreme Environment Drone Firmware",
    category: "ENGINEERING",
    title: (
      <>
        Reliability,
        <br />
        <em>from within.</em>
      </>
    ),
    summary:
      "STM32 drone firmware development for extreme-environment experiments, with embedded sensing and experiment integration.",
    href: "/engineering/extreme-environment-drone-firmware",
    image: null,
    alt: "",
    caption: "FUNCTIONAL ARCHITECTURE / CONCEPTUAL, NOT PCB DOCUMENTATION",
    meta: "Individual project · In progress",
  },
  {
    name: "The MCU book",
    category: "PUBLICATION",
    title: (
      <>
        Start with
        <br />
        <em>the registers.</em>
      </>
    ),
    summary:
      "A guide from memory maps and GPIO to clocks and interrupts. Written by 이무원 (Muwon Lee).",
    href: "/writing/register-level-mcu-development",
    image: "/mcu-register-book.jpg",
    alt: "Actual cover of 레지스터부터 시작하는 MCU 개발",
    caption: "ORIGINAL BOOK COVER / AVAILABLE ON BOOKK",
    meta: "Technical publishing · Book",
  },
  {
    name: "cbgpu",
    category: "PLATFORM",
    title: (
      <>
        Infrastructure.
        <br />
        <em>For everyone.</em>
      </>
    ),
    summary:
      "A team-built platform connecting GPU rental, server deployment, and the everyday workflows of school life.",
    href: "/engineering/cbgpu",
    image: "/logos/cbgpu.png",
    alt: "Original cbgpu project logo",
    caption: "ORIGINAL PROJECT IDENTITY / TEAM PLATFORM",
    meta: "Team project · Completed",
  },
];
export function AtlasStage() {
  const [selected, setSelected] = useState(0);
  const entry = entries[selected];
  return (
    <section className="a-exhibition" aria-label="Selected project atlas">
      <div className="a-rail">
        <span className="p-mono">SELECT AN INQUIRY</span>
        <div className="a-project-select">
          {entries.map((e, i) => (
            <button
              key={e.name}
              onClick={() => setSelected(i)}
              aria-pressed={selected === i}
              aria-controls="atlas-project"
            >
              <span className="p-mono">0{i + 1}</span>
              <span>{e.name}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <p>
          Research, systems,
          <br />
          and things worth sharing.
        </p>
        <Link href="#all-work">The complete index ↓</Link>
      </div>
      <div className="a-project" id="atlas-project" aria-live="polite">
        <div key={selected} className="a-project-content">
          <div className="a-project-heading">
            <span className="p-mono">
              0{selected + 1} / {entry.category}
            </span>
            <span className="p-mono">{entry.meta}</span>
          </div>
          <div className="a-project-title">
            <h1>{entry.title}</h1>
            <p>{entry.summary}</p>
          </div>
          <div className={`a-artifact a-artifact-${selected}`}>
            {entry.image ? (
              <a
                href={selected === 0 ? entry.image : entry.href}
                target={selected === 0 ? "_blank" : undefined}
                rel={selected === 0 ? "noopener noreferrer" : undefined}
              >
                <Image
                  src={entry.image}
                  alt={entry.alt}
                  width={1100}
                  height={750}
                  sizes="(max-width:700px) 90vw, 65vw"
                  priority={selected === 0}
                />
              </a>
            ) : (
              <div
                className="a-functional-diagram"
                aria-label="Conceptual functional flow from sensors through STM32 to output"
              >
                <span>Sense</span>
                <b aria-hidden="true">→</b>
                <strong>
                  STM32<small>Control core</small>
                </strong>
                <b aria-hidden="true">→</b>
                <span>Actuate</span>
              </div>
            )}
          </div>
          <div className="a-artifact-caption">
            <span className="p-mono">{entry.caption}</span>
            <Link href={entry.href}>Explore project ↗</Link>
          </div>
        </div>
        <div className="a-stage-bottom">
          <p className="p-mono">AN OPEN INDEX OF A CURIOUS PRACTICE.</p>
          <div>
            <button
              onClick={() => setSelected((selected + 3) % 4)}
              aria-label="Previous project"
            >
              ←
            </button>
            <span className="p-mono">0{selected + 1} / 04</span>
            <button
              onClick={() => setSelected((selected + 1) % 4)}
              aria-label="Next project"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
