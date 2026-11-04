# Local verification — 2026-11-04

## Passed
- Next.js 16.4.5 production build; TypeScript checked by the build.
- 23 content routes fetched successfully: index, four category/about pages and 18 project details.
- Recursive internal link and same-page anchor checks; one h1 and route canonical on each content page.
- 12 image URLs returned image responses; no broken homepage images in the browser.
- Sitemap, robots and generated Open Graph image returned HTTP 200.
- Unknown project path returned HTTP 404.
- Git diff whitespace check.
- Production dependency audit: zero vulnerabilities (`npm audit --omit=dev`). Existing development-tool audit findings remain; no forced incompatible changes were applied.
- Desktop browser review of homepage, GES detail, comparison controls, route navigation, code copying, active section navigation, and native figure-dialog keyboard dismissal. A server/browser floating-point hydration mismatch was found and fixed by serializing SVG coordinates to two decimals.
- A figure-expansion styling issue was found visually and fixed by scoping absolute positioning to the terrain exhibit.
- Medium removed; LinkedIn and Velog links present. Borderless has an additional-project entry and detail route, outside homepage selected work.

## Limits
- Browser permission to change the viewport was declined. Mobile/tablet visual review and mobile-menu interaction testing were therefore not completed. Responsive CSS covers 320px through wide desktop; this is implementation coverage, not a claimed browser test result.
- Reduced motion and unavailable-WebGL fallbacks are implemented, but emulated fallback scenarios were not run because raw browser debugging permission was declined.
- Browser review used Brave/Chromium. Safari and Firefox were not tested.
- Lighthouse / Core Web Vitals scores were not measured and are not claimed.
- The GES terrain is conceptual, not a physical or experimental artifact. Exact closed-loop RMS numbers were not published without full-table verification.

## Local use
Run `npm run dev` for editing, or `npm run build` followed by `npm run start -- --hostname 127.0.0.1` for the production preview. Open http://localhost:3000. The delivery uses a production preview bound to loopback only. No commit, push or deployment was performed.
