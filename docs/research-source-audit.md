# Public research-source audit — 2026-11-04

Public GitHub account inventory and recursive trees were read through the GitHub API, without authentication or reading private repositories. README files, selected implementation files, existing CSV summaries, and original reports were inspected. Research programs and tests were not rerun; site text attributes existing results to their sources.

## Reviewed revisions

- GES: `2a17c7497708b5404365953bfa35595c6a603854` — README, experiments/README, firmware/ge_ff.c, physics/aero_ground_effect.c, final v2 offline_metrics.csv, closed_loop_30seed summary_by_mode.csv.
- DDF: `e7563cf45e4b372b27a476135bd672b6e9c00e9a` — README, library/README, drone_drop.h, drone_drop.c. Original IESBJ report at https://iesbj.vercel.app/papers/cmpvf9zjc000004jzv6x5qcgm . Its publicly linked English and Korean PDFs are preserved as external resources.
- IMU-Simulator: `8c54c1a09023d8dbb9f37901d77fd3ef3752b393` — README, imu_sim.c, integrator.c, analysis.py, docs/Report_EN.pdf.
- FPV-LiPo-Thermal-Runaway-Guard: `7e56aae2a2ebd159286890073b2f1e25665321a5` — README, ekf.c, arrhenius.c, controller.c, docs/Report_EN.pdf.
- Samara: existing author-published IESBJ report, https://iesbj.vercel.app/papers/cmq0b42mi000004lbe30trqxb . No matching public implementation repository was found. `propeller-plotter` was inspected and is a mechanical/flutter/RLC comparison; it is not attributed to Samara.

## Corrections and boundaries

GES curvature multiplier 0.5–1.8 and final GE multiplier 0.85–1.6 are distinct in the code. Seed groups are 1–300 offline, 301–330 clamp validation, and 331–360 final control evaluation. Archived CSV values are linked at the reviewed revision. The 8-seed report comparison remains separate from 30-seed primary post-transient metrics. No new experiment was invented or run.

DDF report: 62,912 simulated trials, 8 × 8 altitude/cruise cells, about 983 trials/cell; mass 0.6 kg, Cd 1.1, area 0.03 m². Original Table 2 is transcribed. The library’s mean+1.6449*SD estimate is not treated as empirically calibrated physical 95% coverage. The report explicitly states no actual crash field validation. The previously supplied field image is retained as project context.

IMU report Table 5 uses T=35 s, dt=5 ms (RMSE 3.283/3.283/3.199 m). Separate Table 6/analysis.py uses a T=10 s Monte Carlo integration sweep (at 5 ms, 0.1080/0.1078/0.1082 m). README mission-duration/error shorthand is not substituted for either experiment. Nominal integration orders are not represented as measured full-flight convergence.

Battery: 22% lower SOC RMSE and 34% lower modeled exposure are attributed to the report. No physical thermal-runaway prevention or flight qualification is claimed. NASA discharge comparisons and synthetic endurance modeling remain separate. The current policy’s 100/70/0% states are documented as a software prototype.

Samara report’s nine-run averages (1.20 J, 9.15 m) are explicitly simulation results. Prototype observations and completed circuit design are separated from aircraft integration, PCB fabrication, and physical person-avoidance validation.

## Presentation

Original report first/result pages are rendered with Poppler, preserving full-page aspect ratio and content. No diagrams, measurements, or citations were fabricated. Added the two previously omitted public research studies to the research index and project archive (19 total projects). GES remains the primary featured research project.

## Follow-up portfolio refinements

The extreme-environment firmware project is titled **Extreme Environment Drone Firmware**. It does not claim FC board development. Its canonical route is `/engineering/extreme-environment-drone-firmware`; the legacy `/engineering/extreme-fc` URL redirects.

User-supplied swatch sampled as RGB(255,182,196), **#FFB6C4**. Accent colors and 3D signal lighting follow this palette; original report/photo pixels are unchanged. Portrait desaturation filters removed; the concept image uses rounded corners. Homepage About Me is divided into three paragraphs.

Robot: larger seated body with proportionate head, hip placement measured against the original seat, endpoint nodes resolved correctly, typing hand geometry kept separate from the imported oversized hand skin, and authored transforms reset before each animation update. The hero neutral pose was visually checked after scrolling back from the typing scene.

## DDF EngrXiv preprint update — 2026-11-09

Verified the public EngrXiv landing-page citation metadata and downloaded v1 PDF:
- Landing page: https://engrxiv.org/preprint/view/8747
- DOI: https://doi.org/10.31224/8747
- PDF: https://engrxiv.org/preprint/download/8747/14179
- Author: Muwon Lee; posted 2026-11-08; CC BY 4.0.
- Status is a preprint, not a peer-reviewed journal publication.

Replaced the DDF thumbnail/header with the uncropped first page rendered directly from this PDF. Original IESBJ report links, results-page image, and transcribed tables remain explicitly labeled as report evidence. Checked the preprint abstract against the existing 62,912-trial / 20.33 m mean / 49.02 m empirical p95 summary. No new experiments or field validation are claimed. Added DOI, citation metadata, and ScholarlyArticle structured data with preprint status.
