# just_grassy — Muwon Lee

A personal portfolio for independent research, embedded systems engineering, and flight technology. Built with Next.js, React, TypeScript, and Three.js.

The site brings together research case studies, firmware and hardware projects, team engineering work, and technical writing. GES (Ground Effect Stabilizer) is the primary research feature; DDF (Drone Drop Finder) includes its EngrXiv preprint and original supporting report.

**[Visit the portfolio](https://just-grassy.vercel.app/)** · **[About Muwon Lee](https://just-grassy.vercel.app/about)** · **[GPLv3 license](LICENSE)**

## Features

- A Three.js robot with cursor tracking and a scroll-driven workstation scene, including a connected drone.
- Separate desktop, tablet, and mobile compositions. Wide touch screens use a centered character; mobile uses a portrait.
- Research and engineering case studies with section navigation, reading progress, expandable figures, copyable code, and KaTeX equations.
- Original project photographs, PCB images, manuscript pages, and documented research results.
- Keyboard focus styles, reduced-motion support, and responsive layouts.
- Page metadata, canonical URLs, Open Graph images, a sitemap, and structured person and publication data.

## Getting started

Requirements: **Node.js 20.9 or newer** and **npm**. The committed lockfile pins the dependency versions.

```bash
git clone https://github.com/lmwmason/just_grassy-website.git
cd just_grassy-website
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To use another port:

```bash
npm run dev -- --port 3001
```

No environment variables or database are required for the current portfolio. Installation and an initial build need network access to download dependencies and the Google Fonts used through `next/font`.

### Production and checks

```bash
npm run typecheck
npm run build
npm run start
```

`start` serves the production build, so run `build` first. The repository also contains a legacy `lint` script using `next lint`; it needs migration before use with the current Next.js version. The commands above are the current TypeScript and production-build checks.

## Stack

| Area | Tools |
| --- | --- |
| Application | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 3, CSS custom properties, scoped global styles |
| 3D | Three.js, GLTFLoader, Draco decoding, HDR environment lighting |
| Motion | GSAP / ScrollTrigger, Framer Motion, Lenis |
| Technical content | TypeScript content modules, KaTeX |
| Typography | Space Grotesk, Inter, Geist, IBM Plex Mono, Korean font fallbacks |
| Analytics | Vercel Analytics |

The main robot scene uses Three.js directly. React Three Fiber and Drei are also used by the experimental preview components. Case studies are stored in TypeScript, rather than MDX.

## Routes

| Route | Contents |
| --- | --- |
| `/` | Main interactive portfolio |
| `/myworks` | Complete project directory |
| `/research`, `/research/[slug]` | Research index and case studies |
| `/engineering`, `/engineering/[slug]` | Engineering index and case studies |
| `/writing`, `/writing/[slug]` | Books, articles, and publishing projects |
| `/about` | Profile, tools, background, and contact links |
| `/preview` | Three earlier design prototypes |

The prototype routes are `/preview/field-form`, `/preview/research-atlas`, and `/preview/working-matter`. They are marked `noindex` and excluded from the sitemap.

## Project structure

```text
src/
  app/                    App Router pages, metadata, sitemap, and robots.txt
  components/
    reference/            Main homepage, robot, workstation, and scroll choreography
    exhibition/           Shared navigation, case studies, figures, and research tables
    prototypes/           Experimental preview components
  content/case-studies.ts Technical case-study sections
  data/portfolio.ts       Projects, skills, publications, and profile history
  data/ges-closed-loop.json
  lib/projects.ts         Project categories, display titles, and route helpers
  lib/site.ts             Site identity, SEO metadata, and structured data
public/
  identity/               Profile images
  projects/               Project photographs and screenshots
  research/               Manuscript pages and research figures
  reference/              3D models, environment, decoders, and scene assets
docs/                     Design notes, source audits, and verification records
THIRD_PARTY_NOTICES/       Upstream attribution and license notices
```

## Editing content

| Change | Files |
| --- | --- |
| Add or edit a project | [`src/data/portfolio.ts`](src/data/portfolio.ts) |
| Assign a project category or display title | [`src/lib/projects.ts`](src/lib/projects.ts) |
| Write a technical case study | [`src/content/case-studies.ts`](src/content/case-studies.ts) |
| Change featured projects, thumbnail overrides, homepage copy, or contact links | [`src/components/reference/config.ts`](src/components/reference/config.ts) |
| Change site name, domain, metadata, or profile identities | [`src/lib/site.ts`](src/lib/site.ts), [`src/app/layout.tsx`](src/app/layout.tsx) |
| Adjust tablet and desktop scene selection | [`src/components/reference/responsive.ts`](src/components/reference/responsive.ts) |
| Edit the robot and workstation | [`character.tsx`](src/components/reference/character.tsx), [`engineering-workbench.ts`](src/components/reference/engineering-workbench.ts), [`gsap-scroll.ts`](src/components/reference/gsap-scroll.ts) |

Project slugs determine the generated detail routes. Use a unique slug, add the content and actual assets, then check both the project directory and its detail page. Research projects are explicitly categorized in `src/lib/projects.ts`.

Some profile and email links also appear directly in the shared navigation, footer, About page, and preview components. When changing identity, search those locations as well as the homepage config. Replace the Google Search Console verification value in `src/app/layout.tsx` for your own site.

For research changes, preserve the distinction between source-reported results and new measurements. Offline prediction, closed-loop control, simulation, and physical validation are separate evaluations. See the [research source audit](docs/research-source-audit.md) and [GES integration notes](docs/ges-paper-integration.md).

## Deployment

Deploy the **repository root** as a Next.js application, or build and serve it with Node.js using the commands above. The `redirect/` directory is a separate redirect configuration, not the portfolio application root.

When hosting a fork, update `siteUrl`, identity links, verification metadata, and analytics as appropriate. The sitemap and robots file use `siteUrl`. The legacy Extreme-FC URL redirects to the Extreme Environment Drone Firmware case study through `next.config.ts`.

Before publishing changes, check the production build, navigation, images, keyboard interactions, reduced-motion behavior, and narrow and wide layouts. Build success alone does not verify visual quality. Notes in [`docs/`](docs/) describe checks performed at particular revisions; they are not a claim that every future revision has passed them.

## License and credits

The repository includes the **GNU General Public License v3.0**. See [LICENSE](LICENSE) for the full text.

- The homepage composition and parts of the scene and motion implementation were adapted from [Redoyanul Haque’s portfolio](https://github.com/red1-for-hek/portfolio-website), released under MIT. The [original notice](THIRD_PARTY_NOTICES/redoyanul-portfolio-MIT.txt) is retained.
- The robot uses [Three.js’s RobotExpressive model](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive), by Tomas Laulhe / Quaternius, with facial-expression and glTF modifications by Don McCurdy. See the [CC0 notice](THIRD_PARTY_NOTICES/RobotExpressive-CC0.txt).
- Research figures, manuscript pages, publications, and other third-party media retain their respective source licenses and attribution. Refer to the linked publications and source-audit documents before reusing them.

If adapting this site, replace the personal photographs, names, contact information, branding, project claims, and publication material with your own. Keep the upstream attribution and applicable license notices.

## Contact

[contact@just-grassy.com](mailto:contact@just-grassy.com) · [GitHub](https://github.com/lmwmason) · [LinkedIn](https://www.linkedin.com/in/lee-muwon/) · [ORCID](https://orcid.org/0009-0007-9707-6384)
