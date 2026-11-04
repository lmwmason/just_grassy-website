import Link from "next/link";
import { directions } from "@/components/prototypes/shared";
export default function Previews() {
  return (
    <main id="main" className="p-hub">
      <header>
        <Link href="/">just_grassy.</Link>
        <span className="p-mono">LOCAL DESIGN STUDIES / NOVEMBER 2026</span>
      </header>
      <p className="p-mono">THREE DIRECTIONS. ONE PRACTICE.</p>
      <h1>
        A different way
        <br />
        to see <em>the work.</em>
      </h1>
      <p className="p-hub-intro">
        Three working homepage studies for an independent researcher and
        engineer. Explore the composition, scroll, and interactions. The current
        homepage remains in place.
      </p>
      <div className="p-directions">
        {directions.map((d) => (
          <Link
            href={`/preview/${d.key}`}
            className={`p-direction p-direction-${d.letter.toLowerCase()}`}
            key={d.key}
          >
            <span className="p-mono">DIRECTION {d.letter}</span>
            <div aria-hidden="true">
              {d.letter === "A" ? (
                <>
                  <em>Field</em>
                  <span>& Form.</span>
                </>
              ) : d.letter === "B" ? (
                <>
                  WORKING
                  <br />
                  MATTER<span>↗</span>
                </>
              ) : (
                <>
                  <span className="p-mini-atlas">01 — 04</span>Research
                  <br />
                  <em>Atlas</em>
                </>
              )}
            </div>
            <h2>
              {d.name} <span>↗</span>
            </h2>
            <p>{d.description}</p>
          </Link>
        ))}
      </div>
      <footer>
        <Link href="/">View current homepage ↗</Link>
        <span>All previews link to the verified project archive.</span>
      </footer>
    </main>
  );
}
