import Image from "next/image";
import Link from "next/link";
import {
  PrototypeBar,
  PLink,
  PFooter,
  PaperPreview,
} from "@/components/prototypes/shared";
import { PMenu } from "@/components/prototypes/interactions";
import TerrainExhibit from "@/components/prototypes/terrain-exhibit";
import {
  PortfolioProjects,
  PortfolioToolbox,
  PortfolioIntroduction,
  PortfolioShortcuts,
} from "@/components/prototypes/portfolio-evidence";
export const metadata = {
  title: "A — Field & Form",
  alternates: { canonical: "/preview/field-form" },
};
export default function FieldForm() {
  return (
    <main id="main" className="p-page p-field">
      <PrototypeBar active="field-form" />
      <header className="p-nav">
        <Link href="/preview/field-form" className="p-logo">
          just_grassy<span lang="ko">이무원</span>
        </Link>
        <span className="p-nav-descriptor">
          INDEPENDENT RESEARCH
          <br />& ENGINEERING
        </span>
        <div>
          <a href="#portfolio">Projects</a>
          <a href="#toolbox">Toolbox</a>
          <PMenu inPage />
        </div>
      </header>
      <section className="f-scroll-hero">
        <div className="f-person-line">
          <span>Independent researcher & embedded systems engineer</span>
          <span>just_grassy / 이무원</span>
        </div>
        <h1>
          <span>Muwon</span> <span>Lee.</span>
        </h1>
        <div className="f-person-deck">
          <p>
            I write firmware, design electronics, and study how multirotors
            behave near the ground.
          </p>
          <a href="#portfolio">Explore projects ↓</a>
          <a href="#toolbox">C / C++ / Python / STM32 / KiCad ↘</a>
        </div>
        <TerrainExhibit />
      </section>
      <section className="f-paper-feature" id="research-focus">
        <div className="f-paper-copy">
          <span className="p-mono">RESEARCH / GES / PREPRINT</span>
          <h2>
            Ground effect
            <br />
            over irregular
            <br />
            terrain.
          </h2>
          <p>
            Estimating ground effect from onboard observations, then testing
            what that estimate changes in closed-loop control.
          </p>
          <p className="f-paper-finding">
            The learned models improved offline prediction. The hybrid MLP
            remained modestly worse than the analytical controller in
            closed-loop evaluation.
          </p>
          <div>
            <PLink href="/research/drone-ground-effect">Research notes</PLink>
            <PLink href="https://www.researchsquare.com/article/rs-10822671/v1">
              Read the paper
            </PLink>
          </div>
        </div>
        <PaperPreview />
      </section>
      <PortfolioShortcuts />
      <PortfolioIntroduction />
      <PortfolioProjects />
      <PortfolioToolbox />
      <section className="f-book">
        <div className="f-book-object">
          <Image
            src="/mcu-register-book.jpg"
            alt="Published cover of 레지스터부터 시작하는 MCU 개발 by 이무원"
            width={583}
            height={827}
            sizes="(max-width:700px) 60vw, 300px"
          />
        </div>
        <div>
          <span className="p-mono">PUBLICATION / BOOKK</span>
          <h2>
            Register-level
            <br />
            MCU development.
          </h2>
          <h3 lang="ko">레지스터부터 시작하는 MCU 개발</h3>
          <p>
            Memory maps. GPIO. Clocks. Interrupts.
            <br />A book on what lies beneath the abstraction.
          </p>
          <PLink href="/writing/register-level-mcu-development">
            Open the book
          </PLink>
          <PLink href="https://bookk.co.kr/bookStore/6ae49f317492140f131e6cbd">
            Preview & purchase
          </PLink>
        </div>
      </section>

      <PFooter practical />
    </main>
  );
}
