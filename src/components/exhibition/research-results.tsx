"use client";
import { useState } from "react";
export function ResearchResults() {
  const [view, setView] = useState<"offline" | "closed">("offline");
  return (
    <div className="research-results">
      <div className="results-heading">
        <span className="mono">EVALUATION / READ THE DISTINCTION</span>
        <div
          className="view-switch"
          role="group"
          aria-label="Research evaluation"
        >
          <button
            aria-pressed={view === "offline"}
            onClick={() => setView("offline")}
          >
            Offline prediction
          </button>
          <button
            aria-pressed={view === "closed"}
            onClick={() => setView("closed")}
          >
            Closed-loop control
          </button>
        </div>
      </div>
      <div aria-live="polite">
        {view === "offline" ? (
          <>
            <div className="result-pair">
              <div>
                <span className="mono">BEST LEARNED MODEL</span>
                <strong>
                  0.998<span>R²</span>
                </strong>
                <div className="result-bar">
                  <span style={{ width: "99.8%" }} />
                </div>
              </div>
              <div>
                <span className="mono">ANALYTICAL BASELINE</span>
                <strong>
                  0.851<span>R²</span>
                </strong>
                <div className="result-bar analytical">
                  <span style={{ width: "85.1%" }} />
                </div>
              </div>
            </div>
            <p>
              Approximate offline R² on 30 held-out terrain seeds, with
              seed-wise train / validation / test separation. Higher indicates
              better predictive fit.
            </p>
          </>
        ) : (
          <div className="closed-result">
            <span className="mono">THE MORE IMPORTANT FINDING</span>
            <h3>
              A better prediction is not
              <br />
              automatically a better controller.
            </h3>
            <p>
              Across 30 unseen terrain seeds, the deployed hybrid MLP remained
              modestly worse than the pure analytical baseline in closed-loop
              evaluation. Even an oracle given the true ground-effect factor did
              not improve on the analytical baseline.
            </p>
            <p className="muted">
              Offline R² and closed-loop tracking error describe different
              evaluations. They must be interpreted separately.
            </p>
          </div>
        )}
      </div>
      <a className="source-link mono" href="https://doi.org/10.31224/8263">
        SOURCE: GES PREPRINT · DOI 10.31224/8263 ↗
      </a>
    </div>
  );
}
