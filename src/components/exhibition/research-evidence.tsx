"use client";
import { useTranslation } from "@/components/language";
import Image from "next/image";
import { ExpandFigure, CopyCode } from "./reading-tools";

const documents: Record<string,{first:string;firstWidth:number;firstHeight:number;result:string;name:string}> = {
  "samara-autorotation": {first:"/projects/samara-paper.png",firstWidth:990,firstHeight:1400,result:"/research/samara-results-page.png",name:"Samara emergency-descent report"},
  "imu-integration": {first:"/research/imu-first-page.png",firstWidth:1061,firstHeight:1500,result:"/research/imu-results-page.png",name:"IMU numerical-integration report"},
  "lipo-thermal-guard": {first:"/research/thermal-first-page.png",firstWidth:1061,firstHeight:1500,result:"/research/thermal-results-page.png",name:"FPV battery-state and thermal-risk modeling report"},
};
export function hasResearchDocument(slug:string) {return !!documents[slug];}
export function ResearchDocument({slug,first=false}:{slug:string;first?:boolean}) {
  const t = useTranslation();
 const d=documents[slug];if(!d)return null;
 return <ExpandFigure label={`${d.name}, ${first ? "first page" : "original results page"}`}><Image src={first?d.first:d.result} width={first?d.firstWidth:1273} height={first?d.firstHeight:1800} alt={`${d.name}: ${first?"original first page":"original result tables and figures, full page"}`} sizes={first?"(max-width:760px) 80vw, 340px":"(max-width:760px) 90vw, 800px"} priority={first} /></ExpandFigure>;
}
function DataTable({caption,head,rows}:{caption:string;head:string[];rows:string[][]}) {
  const t = useTranslation();
 return <div className="paper-table-scroll" tabIndex={0} role="region" aria-label={caption}><table><caption>{t(caption)}</caption><thead><tr>{head.map(h=><th key={h} scope="col">{t(h)}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((v,j)=>j===0?<th key={j} scope="row">{t(v)}</th>:<td key={j}>{t(v)}</td>)}</tr>)}</tbody></table></div>;
}
export function ResearchEvidence({slug}:{slug:string}) {
  const t = useTranslation();
 return <>
 {slug==="samara-autorotation" && <DataTable caption="Report Table 3 · Nine simulated descents" head={["Run","Impact KE (J)","Nearest person (m)"]} rows={[["1","1.22","8.31"],["2","1.21","9.06"],["3","1.19","8.77"],["4","1.04","4.61"],["5","1.16","6.68"],["6","1.41","13.24"],["7","1.23","11.59"],["8","1.35","16.70"],["9","1.02","3.41"],["Reported mean","1.20","9.15"]]} />}
 {slug==="imu-integration" && <>
 <DataTable caption="Report Table 5 · Full simulated mission, T = 35 s, Δt = 5 ms" head={["Method","Mean error (m)","Final error (m)","RMSE (m)"]} rows={[["Euler","2.258","8.140","3.283"],["Trapezoidal","2.258","8.141","3.283"],["Simpson","2.189","7.942","3.199"]]} />
 <DataTable caption="Report Table 6 · Separate noisy time-step sweep" head={["Δt (s)","Euler RMSE (m)","Trapezoidal RMSE (m)","Simpson RMSE (m)"]} rows={[["0.001","0.0827","0.0826","0.0838"],["0.002","0.1108","0.1110","0.1107"],["0.005","0.1080","0.1078","0.1082"],["0.010","0.1030","0.1033","0.1049"],["0.020","0.1056","0.1022","0.1032"],["0.050","0.1079","0.0961","0.0984"],["0.100","0.1449","0.1126","0.1132"]]} />
 </>}
 <ResearchDocument slug={slug}/>
 </>;
}
const GES="https://github.com/lmwmason/GES/blob/2a17c7497708b5404365953bfa35595c6a603854/Simulator-Development/simulation/";
const DDF="https://github.com/lmwmason/DDF/blob/e7563cf45e4b372b27a476135bd672b6e9c00e9a/";
const IMU="https://github.com/lmwmason/IMU-Simulator/blob/8c54c1a09023d8dbb9f37901d77fd3ef3752b393/";
const BATTERY="https://github.com/lmwmason/FPV-LiPo-Thermal-Runaway-Guard/blob/7e56aae2a2ebd159286890073b2f1e25665321a5/";
const sources:Record<string,[string,string][]>={
 "drone-ground-effect":[["Feedforward firmware",GES+"firmware/ge_ff.c"],["Ground-effect model",GES+"physics/aero_ground_effect.c"],["Seed-wise experiment protocol",GES+"experiments/README.md"],["Offline result CSV",GES+"experiments/results/ijira_validity/offline_seedwise_final_v2_20260826/offline_metrics.csv"],["30-seed control result CSV",GES+"experiments/results/ijira_validity/closed_loop_30seed_20260825/summary_by_mode.csv"]],
 "drone-crash-monte-carlo":[["C99 prediction API",DDF+"library/drone_drop.h"],["LUT implementation",DDF+"library/drone_drop.c"],["Integration documentation",DDF+"library/README.md"]],
 "imu-integration":[["IMU noise model",IMU+"src/imu_sim.c"],["Integration methods",IMU+"src/integrator.c"],["Monte Carlo analysis",IMU+"scripts/analysis.py"]],
 "lipo-thermal-guard":[["Extended Kalman filter",BATTERY+"c/src/ekf.c"],["Reaction-rate model",BATTERY+"c/src/arrhenius.c"],["Adaptive output policy",BATTERY+"c/src/controller.c"]],
};
export function ResearchSourceLinks({slug}:{slug:string}) {
  const t = useTranslation();
 const links=sources[slug];if(!links)return null;
 return <div className="research-source-files"><h3>{t("Implementation & data")}</h3><p>{t("Source files at the reviewed repository revision.")}</p>{links.map(([name,url])=><a className="text-link" key={url} href={url}>{t(name)}<span aria-hidden="true">↗</span></a>)}</div>;
}
export function ResearchCode({slug}:{slug:string}) {
  const t = useTranslation();
 if(slug==="drone-ground-effect")return <CopyCode label="C / ACTUAL FEEDFORWARD IMPLEMENTATION" code={`double ge_ff_compensate_throttle(double throttle_raw, double factor) {
    if (!isfinite(factor) || factor <= 0.0) return NAN;
    return throttle_raw / sqrt(factor);
}`} />;
 if(slug==="drone-crash-monte-carlo")return <CopyCode label="C99 / PUBLIC PREDICTION API" code={`DroneDrop_Status drone_drop_predict(float altitude_m,
                                   float h_speed_mps,
                                   float v_speed_mps,
                                   DroneDrop_Prediction *out);`} />;
 return null;
}
