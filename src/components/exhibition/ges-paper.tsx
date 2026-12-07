"use client";
import { useTranslation } from "@/components/language";
import Image from "next/image";
import closedLoop from "@/data/ges-closed-loop.json";
import { ExpandFigure } from "./reading-tools";

const figures = {
  "first-page": ["/research/ges-first-page.png", 1061, 1500, "GES manuscript first page, by Muwon Lee"],
  "pilot-camera": ["/research/ges/pilot-camera.webp", 1600, 1200, "Figure 1, left: high-speed camera and reference camera rig used for the informal pilot observation"],
  "pilot-lighting": ["/research/ges/pilot-lighting.webp", 1600, 1200, "Figure 1, right: lighting setup for high-speed filming at 1000 fps"],
  architecture: ["/research/ges/architecture.webp", 4060, 2008, "Figure 5: original simulator, sensor, feedforward, and flight-controller architecture"],
  "offline-models": ["/research/ges/offline-models.webp", 1920, 1440, "Figure 6: held-out-seed prediction RMSE for the seed-wise offline model comparison"],
  "closed-loop-8-seeds": ["/research/ges/closed-loop-8-seeds.webp", 1800, 750, "Figure 16: mean and standard deviation of gyroscope RMS and AGL tracking RMS across eight terrain seeds"],
  "closed-loop-30-seeds": ["/research/ges/closed-loop-30-seeds.webp", 1920, 1440, "Figure 17: AGL tracking RMS across six controller configurations on 30 independent terrain seeds"],
} as const;
export function GesPaperFigure({name}:{name:keyof typeof figures}) {
  const t = useTranslation();
  const [src,width,height,alt] = figures[name];
  return <ExpandFigure label={t(alt)}><Image src={src} width={width} height={height} alt={t(alt)} sizes={name === "first-page" ? "(max-width: 760px) 80vw, 400px" : "(max-width: 760px) 94vw, 900px"} priority={name === "first-page"} /></ExpandFigure>;
}
export function GesResults() {
  const t = useTranslation();
  return <div className="ges-paper-results">
    <h3>{t("Offline prediction · 30 held-out seeds")}</h3>
    <div className="paper-table-scroll" tabIndex={0} role="region" aria-label="Table 1: offline prediction results"><table>
      <caption>{t("Table 1 · Seed-wise split: 240 training / 30 validation / 30 test seeds")}</caption>
      <thead><tr><th scope="col">{t("Model")}</th><th scope="col">{t("RMSE")}</th><th scope="col">{t("MAE")}</th><th scope="col">{t("R²")}</th></tr></thead>
      <tbody>{[
        ["Transformer","0.000883","0.000495","0.998321"],
        ["LSTM","0.000932","0.000553","0.998129"],
        ["Random Forest","0.000981","0.000428","0.998679"],
        ["Gradient Boosting","0.001109","0.000491","0.998314"],
        ["MLP","0.001260","0.000641","0.997822"],
        ["Decision Tree","0.001371","0.000521","0.997424"],
        ["Analytical baseline","0.010424","0.002337","0.851025"],
        ["Linear Regression","0.010702","0.006093","0.842952"],
      ].map(([model,...values])=><tr key={model}><th scope="row">{t(model)}</th>{values.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody>
    </table></div>
    <h3>{t("Closed-loop control · 8-seed comparison")}</h3>
    <GesPaperFigure name="closed-loop-8-seeds" />
    <div className="paper-table-scroll" tabIndex={0} role="region" aria-label="Eight-seed closed-loop AGL tracking results"><table>
      <caption>{t("Section 4.4 / Figure 16 · AGL tracking RMS, mean ± standard deviation")}</caption>
      <thead><tr><th scope="col">{t("Controller")}</th><th scope="col">{t("Mean (m)")}</th><th scope="col">{t("SD (m)")}</th></tr></thead>
      <tbody><tr><th scope="row">{t("No feedforward")}</th><td>0.07004</td><td>0.01050</td></tr><tr><th scope="row">{t("Analytical feedforward")}</th><td>0.06322</td><td>0.00738</td></tr><tr><th scope="row">{t("Hybrid MLP feedforward")}</th><td>0.06438</td><td>0.00750</td></tr></tbody>
    </table></div>
    <p>{t("Lower tracking RMS is better. The analytical baseline has the lower error in this comparison. These control errors in metres are separate from the offline prediction scores above.")}</p>
    <h3>{t("Closed-loop control · 30 independent seeds")}</h3>
    <GesPaperFigure name="closed-loop-30-seeds" />
    <div className="paper-table-scroll" tabIndex={0} role="region" aria-label="Repository CSV: primary closed-loop AGL RMS on 30 independent seeds"><table>
      <caption>{t("Repository CSV · Seeds 331–360 · Primary post-transient body-center AGL RMS")}</caption>
      <thead><tr><th scope="col">{t("Mode")}</th><th scope="col">{t("Mean (m)")}</th><th scope="col">{t("SD (m)")}</th></tr></thead>
      <tbody>{closedLoop.map(row=><tr key={row.mode}><th scope="row">{t(({analytical:"Analytical",ml:"Hybrid MLP",ml_asym_clamp:"Asymmetric-clamp MLP",ml_direct:"Direct MLP",none:"No feedforward",oracle:"Oracle"} as Record<string,string>)[row.mode])}</th><td>{row.mean.toFixed(6)}</td><td>{row.sd.toFixed(6)}</td></tr>)}</tbody>
    </table></div>
    <p>{t("Figure 17 uses 30 seeds disjoint from the offline splits. The oracle has access to exact simulator ground truth, yet does not improve on analytical feedforward. This is a separate experiment from the eight-seed table.")}</p>
  </div>;
}
