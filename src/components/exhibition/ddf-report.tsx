"use client";
import { useTranslation } from "@/components/language";
import Image from "next/image";
import { ExpandFigure } from "./reading-tools";

export function DdfReportFigure({page}:{page:"first"|"results"}) {
  const t = useTranslation();
  const first = page === "first";
  return <ExpandFigure label={first ? "DDF EngrXiv preprint v1, first page" : "Original DDF report, page 3: simulation parameters, results, convergence and C library"}>
    <Image src={first ? "/research/ddf-engrxiv-first-page.png" : "/research/ddf-results-page.png"} alt={first ? "First page of Muwon Lee’s DDF EngrXiv preprint, DOI 10.31224/8747" : "Uncropped page 3 of the DDF report containing the original result tables and embedded-library description"} width={first ? 1132 : 1273} height={first ? 1600 : 1800} sizes={first ? "(max-width:760px) 80vw, 340px" : "(max-width:760px) 90vw, 700px"} priority={first} />
  </ExpandFigure>;
}
export function DdfResults() {
  const t = useTranslation();
  return <div>
    <div className="paper-table-scroll" tabIndex={0} role="region" aria-label="DDF report table 2: simulation fall distance by altitude"><table>
      <caption>{t("Report Table 2 · Simulation fall-distance statistics by altitude")}</caption>
      <thead><tr><th scope="col">{t("Altitude (m)")}</th><th scope="col">{t("Mean distance (m)")}</th><th scope="col">{t("p95 distance (m)")}</th></tr></thead>
      <tbody>{[["10.4","8.76","20.88"],["26.1","13.37","31.25"],["41.8","16.81","38.53"],["57.5","19.72","45.20"],["73.2","22.00","48.77"],["88.9","24.67","54.10"],["104.6","27.27","58.30"],["120.3","30.03","62.80"]].map(([h,...v])=><tr key={h}><th scope="row">{h}</th>{v.map((x,i)=><td key={i}>{x}</td>)}</tr>)}</tbody>
    </table></div>
    <p>{t("These are the report’s simulated distribution statistics, not measured impact-location accuracy. The library separately estimates a p95 radius using a normal approximation; field coverage is not established.")}</p>
    <DdfReportFigure page="results" />
  </div>;
}
