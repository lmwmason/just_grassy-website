"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { sample, terrainHeight } from "./terrain-sample";

const Scene = dynamic(() => import("./terrain-scene"), { ssr: false });

function TerrainSection({ station }: { station: number }) {
  const path = Array.from(
    { length: 181 },
    (_, i) =>
      `${40 + (i * 700) / 180},${220 - terrainHeight(8 + (24 * i) / 180) * 300}`,
  ).join(" ");
  return (
    <svg
      viewBox="0 0 780 360"
      role="img"
      aria-label="Centerline section of the GES seed 1 terrain, from x 8 to 32 meters. Vertical relief exaggerated ten times."
    >
      <path d={`M30 280 L${path} L750 280 Z`} fill="#ab6347" />
      <polyline points={path} stroke="#eed9bf" strokeWidth="2" fill="none" />
      <path
        d="M30 100 H750"
        stroke="#405346"
        strokeWidth="1"
        strokeDasharray="5 5"
      />
      <g
        transform={`translate(${40 + ((station - 8) / 24) * 700},100)`}
        stroke="#22352d"
        strokeWidth="3"
      >
        <path d="M-32 0 H32 M-12 -6 H12 M0 0 V20" />
        <ellipse cx="-26" rx="15" ry="4" fill="#22352d" />
        <ellipse cx="26" rx="15" ry="4" fill="#22352d" />
      </g>
      <path
        d={`M${40 + ((station - 8) / 24) * 700} 124 V${220 - terrainHeight(station) * 300}`}
        stroke="#22352d"
        strokeWidth="1"
      />
      <text x="30" y="310" fontSize="13" fill="#35483e">
        8 m
      </text>
      <text x="710" y="310" fontSize="13" fill="#35483e">
        32 m
      </text>
    </svg>
  );
}

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function TerrainExhibit() {
  const target = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [webgl, setWebgl] = useState(false);
  const [flat, setFlat] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 0.85", "end 0.15"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });
  useMotionValueEvent(smoothProgress, "change", (value) => {
    if (!paused && !reduced) setProgress(Math.max(0, Math.min(1, value)));
  });
  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    setWebgl(Boolean(gl));
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }, []);
  const sceneProgress = reduced ? 0.35 : progress;
  const station = 10 + sceneProgress * 20;
  const fallback = (
    <div className="t-section-fallback">
      <TerrainSection station={station} />
    </div>
  );
  return (
    <figure
      className="t-exhibit"
      ref={target}
      aria-label="Scroll-responsive GES terrain study"
      data-scroll-progress={sceneProgress.toFixed(3)}
    >
      <div className="t-exhibit-top">
        <span>GES — GROUND EFFECT ON IRREGULAR TERRAIN</span>
        <span className="t-scroll-cue">Scroll to inspect ↓</span>
      </div>
      <div className="t-stage">
        <div className="t-render" aria-hidden="true">
          {!flat && webgl ? (
            <SceneBoundary fallback={fallback}>
              <Scene
                station={station}
                progress={sceneProgress}
                onReady={() => setReady(true)}
                onUnavailable={() => setFlat(true)}
              />
              {!ready && fallback}
            </SceneBoundary>
          ) : (
            fallback
          )}
        </div>
      </div>
      <div className="t-exhibit-foot">
        <p>
          Public GES terrain generator, seed 1. Relief ×10.
          <br />
          Schematic aircraft and level path; not a flight recording.{" "}
          <a
            href={sample.source.replace(
              "raw.githubusercontent.com/lmwmason/GES/",
              "github.com/lmwmason/GES/blob/",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Source ↗
          </a>
        </p>
        <div>
          <button
            aria-pressed={paused || Boolean(reduced)}
            disabled={Boolean(reduced)}
            onClick={() => setPaused(!paused)}
          >
            {paused || reduced ? "Motion paused" : "Pause motion"}
          </button>
          <button aria-pressed={flat} onClick={() => setFlat(!flat)}>
            {flat ? "3D view" : "2D view"}
          </button>
        </div>
      </div>
    </figure>
  );
}
