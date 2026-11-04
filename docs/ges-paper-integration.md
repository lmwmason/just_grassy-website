# GES manuscript integration

The inner research, engineering, writing, and About routes now use the homepage’s Geist typography, #0B080C canvas, #FFB6C4 accent, fox identity, ABOUT / WORK / CONTACT navigation, and portrait/social footer. The earlier green visual language and conceptual GES terrain illustration are removed from the case-study route.

## Primary source

Muwon Lee, *GES: Ground Effect Stabilizer — Onboard-Sensor-Based Feedforward Estimation of Ground Effect on Irregular Terrain via Machine Learning versus Analytical Models*. Research Square v1, DOI 10.21203/rs.3.rs-10822671/v1. Public manuscript: https://assets-eu.researchsquare.com/files/rs-10822671/v1_covered_68dece77-cf81-4406-a139-9f3f59bafbbe.pdf

License stated in the public PDF: Creative Commons Attribution 4.0. Figures are reproduced with author, source, and license attribution in the page’s references. No private project files were added.

## Figure provenance

The existing manuscript first-page rendering is physical PDF page 2 (the Research Square wrapper is page 1). Figures were extracted directly using Poppler pdfimages, with each PDF soft mask composited onto white, then losslessly encoded as WebP. They have not been redrawn, recolored, or cropped.

- Figure 1: physical page 4, camera and lighting photographs.
- Figure 5: physical page 7, original architecture diagram.
- Figure 6: physical page 12, seed-wise offline RMSE comparison.
- Figure 16: physical page 18, eight-seed closed-loop comparison.
- Figure 17: physical page 19, 30 independent closed-loop seeds.

The diagram’s original right-edge label clipping is present in the manuscript itself; the full original image extent is retained.

## Evaluation integrity

Table 1 is transcribed from manuscript page 10 / physical PDF page 11. Offline: 240 training, 30 validation, 30 test seeds. Random Forest has the highest reported R² (0.998679); Transformer has the lowest reported RMSE (0.000883). Baseline R² is 0.851025.

Section 4.4 / Figure 16 is the eight-seed control comparison, mean ± SD in metres: none 0.07004 ± 0.01050; analytical 0.06322 ± 0.00738; hybrid MLP 0.06438 ± 0.00750. These values must not be labeled as the separate 30-seed experiment. Figure 17 shows the latter. Offline R² and closed-loop AGL error are separate quantities. The analytical controller has lower mean AGL tracking error than the ordinary hybrid MLP.

The pilot photographs are informal qualitative motivation, not physical validation of simulator results. The terrain correction is heuristic; model and controller limitations are retained.

## Verification

- Production build passed with TypeScript checking and 32 generated routes.
- HTTP smoke check: all 23 sitemap routes returned 200; all 46 image URLs then referenced by those pages returned 200. Subsequent index-thumbnail reuse points to the same existing MyWorks assets.
- Real-browser visual review at desktop, 390px and 320px: no document horizontal overflow on GES; mobile tables scroll within their own regions.
- Figure dialog opens with the original architecture image loaded and closes correctly; mobile navigation opens correctly.
- Actual manuscript pilot photographs and eight-seed closed-loop figure were inspected in the production browser.
- Production GES browser console returned no errors or warnings.
- Engineering Extreme-FC case study was visually checked with the same navigation, typography and palette.
- No push or deployment. Preview runs at http://localhost:3001/research/drone-ground-effect .
