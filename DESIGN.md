# Design System

## Design Philosophy

An obsidian, artifact-led developer portfolio designed for fast technical scanning by hiring managers and recruiters. Dark high-contrast surfaces let project screenshots, architectural trade-offs, and verified metrics lead without visual clutter or decorative noise.

---

## Color Palette & Tokens

Defined in `src/index.css`:

| Token / Role | Hex / Value | Usage | Contrast vs Canvas |
|---|---|---|---|
| `--bg-primary` (Canvas) | `#050505` | Page root background, nested inner containers (`bg-[#050505]`) | — |
| `--bg-surface` (Card) | `#0a0a0c` | Primary cards (`bg-[#0a0a0c]/85` with subtle border) | — |
| Border Subtle | `rgba(255, 255, 255, 0.08)` | Card, badge, and structural dividers (`border-white/[0.08]`) | — |
| `--text-primary` | `#ededed` / `#ffffff` | Headings, active labels, metric values | ~18.1:1 on `#050505` |
| Slate Secondary | `#94a3b8` (`text-slate-400`) | Captions, metadata, timestamps, pill counters | ~7.3:1 on `#050505` (passes AA) |
| Muted Body | `#8a94a6` (`text-[#8a94a6]`) | Multi-sentence descriptions and technical explanations | ~6.4:1 on `#050505` (passes AA) |
| `--color-accent` | `#34d399` (`emerald-400` / `emerald-500`) | Status dots, active focus rings, key metrics, primary CTAs | ~10.8:1 on `#050505` |

**Rules**:
- Never use `text-slate-500` on dark `#050505` or `#0a0a0c` surfaces for small copy (fails WCAG 4.5:1 AA); use `text-slate-400` or `text-[#8a94a6]` minimum.
- Reserve emerald accent strictly for primary actions, live status indicators, category icons, and active states.

---

## Typography

Loaded once in `index.html` and mapped via Tailwind `@theme` in `src/index.css`:

| Role | Font Family | Weights | Usage |
|---|---|---|---|
| Headings (`--font-heading`) | `Bricolage Grotesque` | 500–800 | Hero headline, page titles, section/card titles (`letter-spacing: -0.025em`) |
| Body & UI (`--font-sans`) | `IBM Plex Sans` | 400–700 | Descriptions, case-study narrative, feature cards, paragraphs |
| Data & Code (`--font-mono`) | `JetBrains Mono` | 400–600 | Tech stack pills, metrics labels, dates, entity schemas, counts (`tabular-nums` on numbers) |

**Scale & Floor Rules**:
- **12px (`text-xs`) readable floor**: Tech pills, badges, timestamps, captions, and counters must be at least `12px` (`text-xs`).
- **Heading hierarchy**: Every route maintains strict `h1 -> h2 -> h3` nesting with zero skipped heading levels.

---

## Depth, Surfaces & Craft Floor

- **Cards**: `rounded-3xl` (major containers) / `rounded-2xl` (nested blocks) on `bg-[#0a0a0c]/85` with `border border-white/[0.08]` and `backdrop-blur-xl`.
- **Grounded Shadows**: Use real vertical offset dark shadows (`shadow-lg shadow-black/40`, `shadow-xl`, `shadow-2xl`) on elevated controls and cards. Avoid zero-offset neon glow halos (`shadow-[0_0_20px_rgba(52,211,153,0.3)]`).
- **No Decorative Eyebrows or List Stripes**: Do not add pill kickers above headings (`h1`/`h2`), and do not style bullet lists inside cards with colored `border-l-2` vertical stripes. Use clean emerald dot markers with vertical spacing instead.

---

## Layout & Navigation Architecture

1. **Fixed Top Navbar (`h-16`)**: Sticky frosted top bar (`fixed top-0 z-50`) with desktop routes, `Download CV` action, and accessible mobile menu. `<main>` uses `pt-16` and `html` uses `scroll-padding-top: 5rem`.
2. **Hero Bento (`/`)**:
   - Top row: 12-column grid (`7` cols bio & CTAs / `5` cols portrait).
   - Bottom row: 3-column grid featuring `2` explicitly curated flagship projects (`featured: true`) plus the live `GithubStatsCard`.
3. **Projects Index (`/projects`)**:
   - **Grid view is the default** (`grid-cols-1 md:grid-cols-2 gap-6`) for direct scanning.
   - Category filter pills + optional **3D Cover Flow Deck** toggle (`stiffness: 200, damping: 25`, CSS transitions omitted on Framer-controlled `motion.div` nodes).
4. **Case Study Page (`/projects/:id`)**:
   - Narrative flow: `Header + Metrics Strip` -> `Captioned Gallery & Lightbox` -> `Challenge & Engineering Solution` -> `Core Features` -> `Database Entities` -> `Architecture Highlights` -> `Outcome & Engineering Trade-offs`.
5. **Resume (`/resume`)**:
   - Desktop (`>= 768px`) defaults to the embedded PDF preview (`.native-cursor` restores the OS pointer over the iframe).
   - Mobile (`< 768px`) defaults to the native `Structured View` tab.

---

## Motion & Accessibility Baselines

- Wrapped in `<MotionConfig reducedMotion="user">` (`src/App.tsx`) alongside `@media (prefers-reduced-motion: reduce)` in `src/index.css`.
- Startup `WavePhysicsLoader` runs once per browser session (`sessionStorage`) using GPU `scaleY` transforms while `<Navbar />` and `<main>` mount underneath in parallel.
- Minimum interactive target size of `24x24px` (`min-w-[24px] min-h-[24px]`), `focus-visible:ring-2 focus-visible:ring-emerald-400` rings, and keyboard support (`Escape`, `ArrowLeft`/`ArrowRight`, `Enter`/`Space`) on lightboxes and cover-flow decks.
