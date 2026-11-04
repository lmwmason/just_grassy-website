# Prototype verification — 2026-11-04

## Scope

Added only preview routes, prototype components, prototype-scoped CSS, reference analysis, and two original public GES repository figures. No final direction has been applied to the existing homepage or case-study routes. No push or deployment. Next.js also generated an AGENTS.md rules file during development startup.

The existing `src/app/page.tsx` SHA-256 before and after prototype implementation is `30676981bf8e7700f2f0ea57996aebff251cd9e9b2a228490605ab00495e731f`.

## Actual browser observations

Brave/Chromium, rendered through the connected browser. Dimensions were read back from the page rather than inferred from resize requests.

| Prototype          | Desktop                            | Mobile                                        | Interaction checks                                                                                                                                      |
| ------------------ | ---------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A — Field & Form   | 1440 × 1000; initial 1920px review | 390 × 844                                     | Clearance slider End → 100 and Home → 0 changed the rotor transform; context menu opened; Escape closed it; selected-work anchor reached the GES spread |
| B — Working Matter | 1440 × 1000 and 1920px             | 390 × 844                                     | Work anchor reached GES; expanded complete index exposed 18 project links, including Borderless                                                         |
| C — Research Atlas | 1440 × 1000 and 1920px             | 390 × 844; additional 320px navigation review | Direct project selection, next control and Space activation changed the exhibit; book and cbgpu imagery loaded; copy-email control showed confirmation  |

The shared menu was visually inspected at desktop and mobile sizes. A 320px Engineering-label overflow was observed and fixed. After the fix, the open dialog and each link had equal client/scroll widths; no clipped label remained. Initial terrain scaling and mobile caption contrast problems in A were also found visually and corrected.

No document-level horizontal overflow was observed at the recorded desktop/mobile checks. Main images loaded. Browser error/warning logs were empty at the recorded A and C checks. These are sampled checks, not a claim of exhaustive browser coverage.

## Automated checks

- Next.js production build passed: all four preview routes were generated alongside the existing routes.
- TypeScript: `npx tsc --noEmit` passed.
- Four preview routes returned HTTP 200, with one main h1, valid same-page anchors and noindex/nofollow metadata.
- Each direction retains all 18 project links in its complete index.
- Original research figures, book cover, profile photo and cbgpu logo returned HTTP 200.
- Medium links are absent; GitHub, LinkedIn, Velog and email remain available.
- Existing homepage source hash is unchanged.
- Git whitespace check passed.

## Limits

No Lighthouse scores are claimed. Safari/Firefox, physical touchscreen devices and OS reduced-motion settings were not tested. Responsive preview checks use browser viewport emulation. All newly downloaded research figures are unmodified public repository artifacts; the interactive cross-section is explicitly conceptual. No new simulation or experiment was run.

## Reference evidence

See `reference-analysis.md` for the pages and interactions actually inspected on all six reference websites, along with limitations and adaptation decisions. The reference review preceded prototype code.

The original homepage was also opened after leaving a preview route: its original heading and navigation were present, the normal header computed to display:flex, and the prototype wrapper was absent. Temporary viewport overrides were reset and mobile QA tabs closed before handoff. The comparison page is served locally at http://localhost:3001/preview.


## A/B portfolio revision and Three.js study — 2026-11-04

A/B now expose all 18 verified projects by default, with category filtering, combined search, explicit role/scope, status, technologies, and actual resource links. The toolbox preserves all 42 original tools in eight groups. Related-work links connect documented tools to projects without inventing proficiency or platform details. B remains the editorial comparison; the production homepage was not replaced.

### A: physical terrain exhibit

Uses Three.js r182, React Three Fiber 9, and Drei 10 (CameraControls, RoundedBox, Line, Environment/Lightformer, ContactShadows). The stable Three.js version avoids deprecations present with r187 in these libraries. No new GSAP or scroll library was needed. The scene is dynamically imported, uses demand rendering, limits DPR to 1.5, and bakes contact shadows once. Camera transitions respect reduced motion. Touch scrolling remains available until the explicit rotate control is enabled. A 2D terrain section is available at all times and is the fallback when WebGL2 is unavailable or rendering fails. Context loss selects the 2D view.

Terrain source: https://github.com/lmwmason/GES/blob/2a17c7497708b5404365953bfa35595c6a603854/Simulator-Development/simulation/viz/terrain_ref.py

The source generator was evaluated at seed 1 over x=8–32 m, y=-3–3 m (181×65 samples). All 11,765 exported heights were checked against the original NumPy implementation; maximum rounding difference was below 0.0000005 m. Visual relief is exaggerated ×10, explicitly disclosed. The aircraft is schematic, and the level path is an explanatory construction, not recorded trajectory data or a new experiment. No learned/analytical control results are synthesized by this scene.

### Browser checks actually performed

Brave, rendered screenshots at 1440×1000, 390×844, and 320×740. Camera presets visibly changed between orbit, plan, and section. Direct pointer dragging visibly rotated the exhibit. Keyboard End changed the slider to 32.0 m and moved the aircraft. The 2D toggle displayed the SVG fallback and disabled 3D controls; returning to 3D restored the scene. Mobile touch-first composition and scene controls were visually reviewed. The 320px title was tightened after detecting a four-pixel internal text overflow.

Earlier A/B checks in this revision: All=18; STM32 query=3; Products & teams=6; combined team+STM32=1 (Delibot); Writing=3; Embedded=6. Nonsense query displayed the empty state and reset restored all 18. Screenshots of desktop/mobile directory and toolbox were inspected; all eight toolbox groups and 42 tools were present. The minor Borderless project remains in the team index.

Production build and TypeScript passed; 32 routes prerendered. Production preview is served on http://localhost:3001. A clean production browser tab had no captured console errors or warnings. Dependency replacement caused transient dev-server/HMR errors while npm was changing Three.js; these were resolved by a clean build and server restart. WebGL-unavailable hardware and OS reduced-motion emulation were not separately forced; fallback rendering was verified through the 2D control, and reduced-motion branches were reviewed in source. No Lighthouse scores are claimed. No push/deployment occurred.

Final production HTTP smoke check: all 30 public prerendered routes and three research/book assets returned HTTP 200. Internal /_not-found and /_global-error implementation paths are excluded. Final 320px check: no horizontal overflow or internally clipped hero title.
