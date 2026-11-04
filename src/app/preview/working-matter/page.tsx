import Image from "next/image";
import Link from "next/link";
import {
  PrototypeBar,
  PLink,
  PFooter,
  PaperPreview,
} from "@/components/prototypes/shared";
import { PMenu } from "@/components/prototypes/interactions";
import {
  PortfolioProjects,
  PortfolioToolbox,
  PortfolioIntroduction,
  PortfolioShortcuts,
} from "@/components/prototypes/portfolio-evidence";
export const metadata = {
  title: "B — Working Matter",
  alternates: { canonical: "/preview/working-matter" },
};
export default function WorkingMatter() {
  return (
    <main id="main" className="p-page p-matter">
      <PrototypeBar active="working-matter" />
      <header className="m-nav">
        <Link href="/preview/working-matter" className="p-logo">
          j_g.
        </Link>
        <p>
          MUWON LEE
          <br />
          RESEARCHER / ENGINEER / AUTHOR
        </p>
        <div>
          <a href="#portfolio">Projects ↓</a>
          <a href="#toolbox">Toolbox ↓</a>
          <PMenu inPage />
        </div>
      </header>
      <section className="m-hero">
        <div className="m-hero-title">
          <span className="m-asterisk" aria-hidden="true">
            *
          </span>
          <h1>
            NOTHING
            <br />
            <span>WORKS</span>
            <br />
            BY CHANCE<span className="m-period">.</span>
          </h1>
        </div>
        <div className="m-hero-foot">
          <span className="p-mono">JUST_GRASSY / INDEPENDENT PRACTICE</span>
          <p>
            Embedded systems engineer & independent researcher.
            <br />
            Circuit boards, STM32 firmware, flight dynamics,
            <br />
            and the writing that makes them understandable.
          </p>
          <a
            href="#portfolio"
            className="m-arrow"
            aria-label="Explore selected work"
          >
            ↘
          </a>
        </div>
        <div className="m-identity">C. C++. PYTHON. STM32. KICAD.</div>
      </section>
      <PortfolioShortcuts />
      <PortfolioIntroduction />
      <PortfolioProjects />
      <PortfolioToolbox />
      <section className="m-ges" id="research-focus">
        <div className="m-margin-note">
          <span className="p-mono">03 / THE MAIN QUESTION</span>
          <p>
            GROUND EFFECT
            <br />
            STABILIZATION
          </p>
          <span className="p-mono">
            INDEPENDENT RESEARCH
            <br />
            PREPRINT
          </span>
        </div>
        <div className="m-research-spread">
          <h2>
            THE GROUND
            <br />
            <em>CHANGES</em>
            <br />
            EVERYTHING.
          </h2>
          <div className="m-research-deck">
            <p>
              When flight gets close to uneven terrain, the physics changes. GES
              investigates what onboard observations can tell a controller—and
              what they cannot.
            </p>
            <PLink href="/research/drone-ground-effect">
              Read the research
            </PLink>
          </div>
          <PaperPreview />
          <div className="m-research-conclusion">
            <span>THE FINDING</span>
            <p>
              Prediction accuracy
              <br />≠ control performance.
            </p>
            <small>
              The learned models improved offline fit. The deployed hybrid MLP
              remained modestly worse than the analytical baseline in
              closed-loop evaluation.
            </small>
          </div>
        </div>
      </section>
      <section className="m-book">
        <div className="m-book-title">
          <span className="p-mono">04 / THE PRINTED WORD</span>
          <h2>
            START
            <br />
            AT THE
            <br />
            <em>REGISTER.</em>
          </h2>
          <p lang="ko">레지스터부터 시작하는 MCU 개발</p>
          <PLink href="/writing/register-level-mcu-development">
            Inside the book
          </PLink>
        </div>
        <figure>
          <Image
            src="/mcu-register-book.jpg"
            alt="Actual MCU development book cover"
            width={583}
            height={827}
            sizes="(max-width:700px) 65vw, 340px"
          />
          <figcaption>
            이무원 / MUWON LEE
            <br />
            REGISTER-LEVEL MCU DEVELOPMENT
          </figcaption>
        </figure>
      </section>
      <section className="m-about">
        <span className="p-mono">05 / THE AUTHOR</span>
        <h2>
          More questions.
          <br />
          <em>Fewer assumptions.</em>
        </h2>
        <p>
          I’m Muwon Lee. I work between embedded systems, flight dynamics,
          robotics, and technical publishing. Independent research is how I ask.
          Engineering is how I find out.
        </p>
        <PLink href="/about">The person behind the practice</PLink>
      </section>

      <PFooter />
    </main>
  );
}
