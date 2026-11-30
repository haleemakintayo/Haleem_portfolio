# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers and technical recruiters evaluating candidates for Full-Stack, Backend, and AI Engineering roles (with secondary discovery by startup founders and engineering teams reviewing shipped work).

## Product Purpose

Present Akintayo Haleem Opeyemi's shipped backend architectures, frontend applications, stateful AI workflows, professional work history, and downloadable PDF resume so an evaluator can verify production engineering depth in under 60 seconds.

## Positioning

Full-Stack & AI Engineer shipping Python (Django, FastAPI), React/TypeScript, and stateful LLM and webhook systems, backed by live commercial deployments (`cedarmen.shop`, `visaro.ng`, `tsaglobalconsulting.com`) and prototype grant funding (`Project I2M`).

## Operating Context

- Vite + React 19 + TypeScript + Tailwind CSS v4 single-page web application deployed on Vercel (`vercel.json` SPA rewrites).
- Live client-side GitHub REST API telemetry (`@haleemakintayo`) cached in `sessionStorage` with fallback protection for unauthenticated rate limits.
- Embedded desktop PDF viewer paired with a mobile-first structured view and one-click PDF download (`/Akintayo_Haleem_Opeyemi_Resume.pdf`).

## Capabilities and Constraints

- Routes: `/` (Hero Bento + Experience Timeline + Footer), `/projects` (Grid default view with category filter and optional 3D Deck showcase), `/projects/:id` (technical case study with screenshot gallery, lightbox, metrics, architecture, and trade-offs), `/experience` (career timeline & honors), and `/resume` (PDF document viewer & structured CV).
- Static data architecture (`src/data/PortfolioData.ts`): all projects, skills, experience records, and honors are strongly typed via `src/types/index.ts`.
- Strict factual constraint: never invent traffic numbers, revenue figures, user counts, or links that do not exist in verified sources.

## Brand Commitments

- Consistent role title across every surface: `Full-Stack & AI Engineer`.
- Voice: direct, concrete engineering tone focused on mechanisms, constraints, trade-offs, and verified outcomes (no marketing hype or AI template phrasing).
- Visual anchor to preserve: dark obsidian palette (`#050505` / `#0a0a0c`) paired with emerald (`#34d399`) accents.

## Evidence on Hand

- Resume PDF: `public/Akintayo_Haleem_Opeyemi_Resume.pdf` (includes education at OOU Expected Nov 2027, LinkedIn `https://www.linkedin.com/in/haleemakintayo/`, GitHub `https://github.com/haleemakintayo`, `100+ SKUs` on CedarMen, `20+ RESTful endpoints` at Jexhub Limited, `15+ RESTful API endpoints` on TSA Global Consulting, `Project I2M` prototype grant on Bukka AI, and competition/community honors).
- Production sites: `https://cedarmen.shop`, `https://visaro.ng`, `https://tsaglobalconsulting.com`.
- Project screenshots in `src/assets/` (`CedarMen*`, `Visaro*`, `Fanhubplus*`, `Fundwave*`).
- Known gaps (do not fabricate): public `githubUrl` repository links for `Bukka AI`, `Fundwave`, and `Fan Hub Plus`; pilot order volume or latency numbers for `Bukka AI`; user count metrics for `Visaro`; hosted `liveUrl` or competition placement for `Fan Hub Plus`.

## Product Principles

1. **Evidence over adjectives**: Replace vague claims with real API counts, catalog scope, error-handling mechanisms, and live URLs.
2. **Architectural depth over feature lists**: Show why technical choices were made (constraints, schemas, trade-offs) on case study pages.
3. **Scannable hierarchy first**: Surface featured flagship work and resume access from the first viewport with a 12px minimum readable type floor.
4. **Accessible by default**: Maintain WCAG AA text contrast, keyboard navigation across galleries/carousels/modals, 24px+ touch targets, and `prefers-reduced-motion` support.

## Accessibility & Inclusion

- WCAG 2.1 AA minimum contrast (>= 4.5:1 for body text, >= 3:1 for large display headings) across dark obsidian surfaces.
- Full keyboard navigation (`Tab`, `Enter`/`Space`, `Escape`, `ArrowLeft`/`ArrowRight`) with visible emerald focus indicators.
- Respects system `prefers-reduced-motion` via Framer Motion `MotionConfig` and CSS media rules.
- WCAG 2.2 SC 2.5.8 minimum 24x24 CSS px interactive touch targets.
