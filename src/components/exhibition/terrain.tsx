"use client";
import { useEffect, useRef, useState } from "react";
export function heightAt(x: number, z: number) {
  return (
    0.42 * Math.sin(x * 0.64 + z * 0.32) +
    0.23 * Math.cos(z * 0.83 - x * 0.2) +
    0.95 * Math.exp(-((x - 1.5) ** 2 + (z + 0.7) ** 2) / 7) -
    0.35 * Math.exp(-((x + 2) ** 2 + (z - 2) ** 2) / 3)
  );
}
export function TerrainDrawing() {
  const lines = [];
  for (let z = -12; z <= 12; z++) {
    let points = "";
    for (let x = -28; x <= 28; x++) {
      const xx = x * 0.21,
        zz = z * 0.39,
        h = heightAt(xx, zz);
      points += `${(440 + xx * 52 + zz * 24).toFixed(2)},${(285 + zz * 21 - xx * 8 - h * 66).toFixed(2)} `;
    }
    lines.push(
      <polyline
        key={z}
        points={points}
        fill="none"
        stroke={z % 4 === 0 ? "#a0aa8b" : "#60695d"}
        strokeWidth={z % 4 === 0 ? 1 : 0.6}
      />,
    );
  }
  return (
    <svg
      className="terrain-fallback"
      viewBox="0 0 880 600"
      role="img"
      aria-label="Conceptual wireframe of irregular terrain beneath a rotor; not experimental data"
    >
      <g>{lines}</g>
      <g stroke="#c2f078" fill="none">
        <ellipse cx="462" cy="163" rx="74" ry="23" />
        <ellipse cx="462" cy="163" rx="4" ry="3" />
        <path d="M388 163h148M462 140v46M462 186v104" strokeDasharray="3 6" />
        <path d="m457 284 5 7 5-7" />
      </g>
      <text x="478" y="233" fill="#c2f078" fontSize="11" fontFamily="monospace">
        h / AGL
      </text>
    </svg>
  );
}
export function Terrain({ compact = false }: { compact?: boolean }) {
  const mount = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<"terrain" | "clearance">("terrain");
  useEffect(() => {
    const el = mount.current;
    if (
      !el ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      matchMedia("(max-width: 700px)").matches
    )
      return;
    let cleanup = () => {};
    let disposed = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          import("./terrain-scene")
            .then(({ createTerrain }) => {
              if (!disposed) cleanup = createTerrain(el, () => setReady(true));
            })
            .catch(() => setReady(false));
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(el);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup();
    };
  }, []);
  return (
    <figure
      className={`terrain-exhibit ${compact ? "compact" : ""} ${ready ? "is-ready" : ""} ${mode === "clearance" ? "clearance-mode" : ""}`}
    >
      <div className="exhibit-top mono">
        <span>FIELD STUDY — 001</span>
        <span>IRREGULAR TERRAIN</span>
      </div>
      <div className="terrain-canvas" ref={mount} aria-hidden="true" />
      <TerrainDrawing />
      <div className="terrain-note mono">
        <span className="signal-line" />
        ONBOARD OBSERVATION
        <br />
        <span className="muted">
          {mode === "terrain"
            ? "SURFACE / RELATIVE HEIGHT"
            : "CLEARANCE / ABOVE GROUND LEVEL"}
        </span>
      </div>
      <figcaption>
        <span className="mono">
          PROCEDURAL STUDY · CONCEPTUAL, NOT EXPERIMENTAL DATA
        </span>
        <div
          className="view-switch"
          role="group"
          aria-label="Terrain explanation"
        >
          <button
            aria-pressed={mode === "terrain"}
            onClick={() => setMode("terrain")}
          >
            Terrain
          </button>
          <button
            aria-pressed={mode === "clearance"}
            onClick={() => setMode("clearance")}
          >
            Clearance
          </button>
        </div>
      </figcaption>
      {mode === "clearance" && (
        <p className="clearance-caption">
          AGL measures height above the local surface. Uneven terrain changes
          rotor clearance even at a constant flight altitude.
        </p>
      )}
    </figure>
  );
}
