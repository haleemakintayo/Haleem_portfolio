# New Project Guide & Storytelling Handbook

Use this guide whenever you add a new project to `src/data/PortfolioData.ts` so every entry maintains strong engineering credibility, clean visuals, and zero filler copy.

---

## 1. Quick Intake Checklist (What You Need Before Writing)

### Minimum Required (for Grid & Hero cards)
- **Slug ID** (`id`): lowercase hyphenated URL slug (e.g., `"bukka-ai"`). Routes automatically to `/projects/<id>`.
- **Title & Subtitle**: Name + 1-line descriptor (what it is, optionally the client domain or event in parentheses).
- **Status & Tag**:
  - `status`: `'Production'` | `'Pilot & Grant-Backed'` | `'Competition Build'` | `'Hackathon Build'`
  - `tag`: Match an existing category (`"AI & Automation"`, `"Fintech"`, `"E-Commerce"`, `"Commercial"`, `"EdTech"`, `"Fandom & Web"`). If you create a new tag, update `CATEGORIES` and `getCategoryIcon` in `src/pages/Projects.tsx`, `src/components/ProjectsShowcase.tsx`, and `src/pages/ProjectDetails.tsx`.
- **1-Sentence Description**: Plain-English summary stating who uses it and what mechanism it automates or serves.
- **2–3 `points`**: Concrete deliverables with real numbers or mechanisms (never `"worked on backend"`).
- **Tech Stack**: 4–7 tools you directly wrote or operated.

### Case Study Depth (Recommended for `/projects/:id`)
- **Role & Timeline**: e.g., `"Backend & AI Engineer"`, `"Jan 2026 - Mar 2026"`.
- **Metrics (`metrics`)**: 2–3 verified facts (`label` + `value`), such as endpoint count, SKUs served, grant/award, latency, or table count. **Never invent metrics.**
- **Story Sections**: `overview`, `challenge`, `solution`, `outcome`, `tradeoffs` (2–3 concrete decisions), `features`, `databaseEntities` (if backend/data-heavy), `architecturePoints`.
- **Links**: `liveUrl`, `githubUrl`, `demoVideoUrl` (include whichever exist).
- **Featured Flag (`featured: true`)**: Keep `featured: true` on **only your top 2 projects** to display on the homepage Hero Bento row.

---

## 2. The 5-Part Engineering Story Framework

Hiring managers scan case studies looking for **engineering judgment**, not marketing copy. Frame every project around this arc:

1. **Context & Problem (`overview` + `challenge`)**:
   - Name the exact workflow bottleneck or failure mode before your code existed.
   - *Weak*: "Users faced a fragmented experience and needed a seamless platform."
   - *Strong*: "Campus food vendors took orders over raw WhatsApp chats, losing track of substitutions and double-counting split bank transfers."
2. **Architecture & Mechanism (`solution` + `architecturePoints` + `databaseEntities`)**:
   - Explain *how* your system solves the constraint under the hood (webhooks, idempotency keys, session locking, normalized schemas, serializers).
3. **Engineering Trade-offs (`tradeoffs`)**:
   - Name 1–3 real decisions where you chose simplicity, correctness, or speed over another option (and why).
   - *Example*: "Used server-side PostgreSQL sessions instead of client localStorage carts so checkout state stays intact across devices and resists price tampering."
4. **Core Capabilities (`features`)**:
   - Pair each module with what it executes (`title` + `description`). Limit to the 2–5 modules that matter most.
5. **Verified Outcome (`outcome` + `metrics`)**:
   - State the concrete result: live storefront URL, SKU volume, API surface, hackathon/competition milestone, or grant funding awarded.

---

## 3. Screenshot Standards (`src/assets/`)

- **Format & Resolution**: `16:10` desktop viewport capture (`1280x800` or `1440x900`), PNG or WebP (`< 300 KB` recommended for fast page loads).
- **Quantity**: 2–4 clean screens are better than 8 repetitive crops. Put the strongest UI or dashboard frame first as `imageUrl`.
- **Captioned Objects**: Always pair screenshots with factual captions explaining what architectural piece or user flow the screen shows instead of leaving `"View 1"` / `"View 2"`.
  ```ts
  screenshots: [
    {
      src: myAppDashboardImg,
      caption: "Admin analytics dashboard tracking live order throughput and low-stock SKUs.",
      alt: "MyApp inventory and sales dashboard"
    },
  ]
  ```

---

## 4. Copywriting Self-Check Before Committing

Run these three checks on every line you write:

1. **No AI Buzzwords**: Cut `utilize` -> `use`, `seamless` -> state how sync works, `frictionless` -> state step count or speed, `delightful`, `immersive`, `ecosystem`, `robust`, `comprehensive`, `ultra-responsive`, `empowering`, `high-converting`, `cutting-edge`, `innovative`.
2. **No Template Sentence Structures**:
   - Avoid `"It's not X, it's Y"` contrast reveals.
   - Avoid `"No X, no Y, no Z"` negation lists.
   - Avoid `"The result? ..."` self-answered questions and `"The best part: ..."` colon reveals.
   - Avoid em dashes (`—`) in titles, subtitles, CTAs, and card headers.
3. **Specificity & Swap Test**: Could another developer copy-paste your sentence unchanged onto an unrelated portfolio? If yes, replace the abstract noun with the actual endpoint count, database guarantee, API provider, or live constraint from your project.

---

## 5. Copy-Paste Project Template (`src/data/PortfolioData.ts`)

1. Import your images at the top of `src/data/PortfolioData.ts`:
   ```ts
   import newProjImg1 from '../assets/NewProject1.png';
   import newProjImg2 from '../assets/NewProject2.png';
   ```
2. Add this object into the `PROJECTS` array:
   ```ts
   {
     id: "project-slug",
     title: "Project Name",
     subtitle: "Short Technical Descriptor (Client or Event)",
     featured: false, // Set true only for the 2 flagship projects shown on the homepage
     status: "Production", // 'Production' | 'Pilot & Grant-Backed' | 'Competition Build' | 'Hackathon Build'
     tag: "AI & Automation", // Match existing CATEGORIES in src/pages/Projects.tsx
     role: "Full-Stack Engineer",
     timeline: "Month Year",
     description: "One clear sentence explaining what the system does and who uses it.",
     metrics: [
       { label: "Metric 1", value: "Concrete Value" },
       { label: "Core Stack", value: "FastAPI + React" },
       { label: "Status", value: "Live Production" },
     ],
     points: [
       "Built [specific module/API] with [mechanism] to solve [constraint].",
       "Shipped [feature/integration] resulting in [verified outcome].",
     ],
     techStack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
     liveUrl: "https://example.com", // optional
     githubUrl: "https://github.com/haleemakintayo/repo", // optional
     demoVideoUrl: "https://...", // optional
     imageUrl: newProjImg1,
     screenshots: [
       {
         src: newProjImg1,
         caption: "Primary workspace screen showing [real workflow or feature].",
         alt: "Project Name primary workspace screenshot",
       },
       {
         src: newProjImg2,
         caption: "Secondary flow illustrating [admin / checkout / data visualization].",
         alt: "Project Name secondary screen",
       },
     ],
     overview: "2-3 sentences explaining the project context, target users, and system goal.",
     challenge: "What technical bottleneck, failure mode, or scale constraint made this hard?",
     solution: "Concrete architecture choices made to solve the challenge reliably.",
     features: [
       {
         title: "Capability Name",
         description: "What this feature does and the backend/frontend mechanism behind it.",
       },
     ],
     databaseEntities: [
       "EntityName (id, foreign_key, key_fields)", // Optional: include for data-heavy apps
     ],
     architecturePoints: [
       "Specific engineering guarantee, caching strategy, or validation pattern.",
     ],
     tradeoffs: [
       "Chose [Approach A] over [Approach B] because [concrete project reason].",
     ],
     outcome: "Verified real-world impact, live deployment details, grant, or award earned.",
   },
   ```
3. Run `cmd.exe /c npm run build` to verify TypeScript and image imports bundle cleanly.
