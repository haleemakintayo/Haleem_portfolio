import type { ProjectItem, ExperienceItem, SkillCategory, HonorItem } from '../types';
import cedarMenImg1 from '../assets/CedarMenscreenshot1.webp';
import cedarMenImg2 from '../assets/CedarMenScreenshot2.png';
import fundwaveImg1 from '../assets/FundwaveSCreensht.webp';
import fundwaveImg2 from '../assets/FundwaveSCreensht2.webp';
import fundwaveImg3 from '../assets/FundwaveSCreensht3.webp';
import visaroImg1 from '../assets/VisaroScreenshot1.webp';
import visaroImg2 from '../assets/VisaroScreenshot2.png';
import fanhubImg1 from '../assets/Fanhubplus1.png';
import fanhubImg5 from '../assets/Fanhubplus5.webp';
import fanhubImg6 from '../assets/Fanhubplus6.webp';
import fanhubImg8 from '../assets/Fanhubplus8.png';
import healthyarnLandingImg from '../assets/healthyarn-landing.png';
import healthyarnVoiceImg from '../assets/healthyarn-voice-triage.png';
import healthyarnAnswerImg from '../assets/healthyarn-dual-track-answer.png';
import healthyarnAlertImg from '../assets/healthyarn-red-flag-alert.png';
import healthyarnPortalImg from '../assets/healthyarn-governance-portal.png';
import bukkaAiHeroImg from '../assets/bukka-ai-hero.jpg';
import bukkaAiWorkflowImg from '../assets/bukka-ai-workflow.png';
import hospitalEmrFrontdeskImg from '../assets/hospital-emr-frontdesk.png';
import hospitalEmrDoctorImg from '../assets/hospital-emr-doctor.png';
import hospitalEmrCashierImg from '../assets/hospital-emr-cashier.png';
import hospitalEmrPharmacyImg from '../assets/hospital-emr-pharmacy.png';
import hospitalEmrAdminImg from '../assets/hospital-emr-admin.png';
import fraudshieldScoreImg from '../assets/fraudshield-score.png';
import fraudshieldOverviewImg from '../assets/fraudshield-overview.png';
import fraudshieldModelCardImg from '../assets/fraudshield-model-card.png';
import fraudshieldHowItWorksImg from '../assets/fraudshield-how-it-works.png';

export const PERSONAL_INFO = {
  name: "Akintayo Haleem Opeyemi",
  role: "Full-Stack & AI Engineer",
  email: "haleemakintayo@gmail.com",
  linkedin: "https://www.linkedin.com/in/haleemakintayo/",
  github: "https://github.com/haleemakintayo",
  twitter: "https://x.com/haleemakintayo",
  education: {
    school: "Olabisi Onabanjo University, Ago-Iwoye Ogun, NG",
    degree: "Bachelor of Science in Computer Science",
    graduationYear: "Expected Nov 2027",
  },
  summary:
    "Full-Stack & AI Engineer with 3 years of experience building Python backends, React applications, and stateful AI workflows.",
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Back-End",
    skills: ["Python", "Django", "Django REST Framework", "FastAPI", "RESTful APIs", "SQL", "PostgreSQL", "MySQL", "SQLite"],
  },
  {
    category: "Front-End",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "AI/ML & Data",
    skills: ["PyTorch", "Hugging Face", "scikit-learn", "TensorFlow", "OpenCV", "LLM Fine-Tuning", "Prompt Engineering"],
  },
  {
    category: "Tools & DevOps",
    skills: ["Docker", "Git", "GitHub", "GitHub Actions", "Linux/Bash", "Postman", "Figma", "Jira"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "healthyarn",
    title: "HealthYarn",
    subtitle: "Offline-first voice health guidance PWA (NCS ITDC 2026)",
    featured: true,
    status: "Competition Build",
    tag: "Healthcare AI",
    role: "Solo Full-Stack & Voice AI Engineer",
    timeline: "Nov 2026",
    description:
      "Voice-first health guidance PWA in English, Yorùbá, and Nigerian Pidgin, combining rule-based emergency triage with Gemini voice routing and offline audio playback.",
    metrics: [
      { label: "Safety", value: "100% Red-Flag Recall" },
      { label: "Languages", value: "EN · Yorùbá · Pidgin" },
      { label: "Verification", value: "77 Passing Tests" },
    ],
    points: [
      "Built a rule-based danger-sign check that catches emergency queries in English and local languages before any AI call runs.",
      "Paired structured Gemini voice routing with automatic fallback to local speech matching and cached offline audio.",
      "Added a role-based staff review workflow separating clinical approval from translation sign-off, backed by 77 automated tests.",
    ],
    techStack: [
      "React 18",
      "TypeScript",
      "FastAPI",
      "SQLModel",
      "Google Gemini API",
      "Workbox PWA",
      "scikit-learn",
    ],
    githubUrl: "https://github.com/haleemakintayo/HealthYarn",
    imageUrl: healthyarnLandingImg,
    screenshots: [
      {
        src: healthyarnLandingImg,
        caption:
          "Landing page built for low-bandwidth devices with voice samples and English, Yorùbá, and Pidgin switching.",
        alt: "HealthYarn landing page hero with voice sample controls",
      },
      {
        src: healthyarnVoiceImg,
        caption:
          "Voice triage screen with browser audio cleanup and offline-cached starter topics.",
        alt: "HealthYarn voice triage hub showing offline status and microphone trigger",
      },
      {
        src: healthyarnAnswerImg,
        caption:
          "Verified answer view separating guidance for untested vs. diagnosed callers, with 1.0x and 0.75x audio playback.",
        alt: "HealthYarn verified answer screen with dual-track toggle and audio speed controls",
      },
      {
        src: healthyarnAlertImg,
        caption:
          "Urgent danger-sign alert that interrupts normal Q&A to surface state-filtered clinic phone numbers.",
        alt: "HealthYarn urgent danger-sign alert with Nigerian clinic contacts",
      },
      {
        src: healthyarnPortalImg,
        caption:
          "Staff review portal requiring both clinical and language sign-off before edited FAQs go live.",
        alt: "HealthYarn staff review portal editing multilingual malaria FAQ",
      },
    ],
    overview:
      "Most health websites assume written English and steady mobile data. HealthYarn lets callers ask health questions by voice in English, Yorùbá, or Nigerian Pidgin and hear vetted answers even on slow or offline connections.",
    challenge:
      "Open-ended AI chat can invent unsafe medical advice or dosages, and short voice clips recorded on budget phones often produce noisy transcripts or miss local-language phrasing.",
    solution:
      "Built a multi-step voice pipeline where every query first passes a rule-based emergency check before Gemini maps it to a vetted FAQ ID. If the connection drops or the API is rate-limited, the app falls back to local text matching and cached audio clips.",
    features: [
      {
        title: "Pre-AI Emergency Triage",
        description:
          "Checks normalized transcripts for urgent danger signs in English and local languages first, locking critical cases into a direct clinic-call screen.",
      },
      {
        title: "Offline Voice & Audio Fallback",
        description:
          "Cleans up browser recordings for transcription and caches core topics and audio clips via a service worker so playback works offline.",
      },
      {
        title: "Two-Stage Staff Review",
        description:
          "Separates guidance for untested vs. diagnosed callers and requires independent clinical and translation approval before publishing updates.",
      },
    ],
    tradeoffs: [
      "Used pre-generated compressed audio clips and an in-memory TF-IDF/fuzzy matcher for offline fallback instead of hosting heavy local speech models on GPUs.",
      "Kept voice handling in RAM with no user accounts or saved chat histories so personal health data is never stored on disk.",
    ],
    outcome:
      "Shipped a Dockerized NCS ITDC 2026 build covering 5 core health topics across 3 languages, verified with 97.1% FAQ match accuracy, 100% red-flag recall, and 77 passing tests.",
  },
  {
    id: "hospital-emr",
    title: "Hospital EMR & Billing Platform",
    subtitle: "Multi-Department Electronic Medical Records & Revenue System",
    featured: true,
    status: "Commercial Product",
    tag: "HealthTech",
    role: "Full-Stack Engineer (Team Build)",
    timeline: "2026",
    description:
      "Full-stack hospital EMR and billing product built with Next.js 16, TypeScript, and Django REST Framework across 6 staff portals, linking patient check-in, payment gates, clinical notes, and pharmacy dispensing.",
    metrics: [
      { label: "Staff Portals", value: "6 Role Workspaces" },
      { label: "Architecture", value: "Next.js 16 + DRF" },
      { label: "Stage", value: "Hospital Product Build" },
    ],
    points: [
      "Worked across the Next.js 16 / TypeScript portals and Django REST Framework backend powering Front Desk, Nursing, Doctors, Cash Point, Pharmacy, and Admin.",
      "Built the clinical visit payment-gate flow and idempotent Cash Point ledger tracking invoices, receipts, and reversals without double-charging.",
      "Implemented the doctor consultation workspace (ICD-10 coding, orders, drafts) and pharmacy dispensing queue decoupling prescribed doses from billable stock packs.",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Django REST Framework",
      "SimpleJWT",
    ],
    imageUrl: hospitalEmrAdminImg,
    screenshots: [
      {
        src: hospitalEmrAdminImg,
        caption:
          "Admin executive dashboard tracking hospital-wide KPIs, live subsystem activity, clinical discard overhead, overdue invoice alerts, and daily revenue.",
        alt: "Hospital EMR Admin Executive Dashboard",
      },
      {
        src: hospitalEmrFrontdeskImg,
        caption:
          "Front Desk patient profile with an active consultation payment gate that keeps vitals intake locked until the fee is cleared at Cash Point.",
        alt: "Hospital EMR Front Desk patient profile and payment gate",
      },
      {
        src: hospitalEmrDoctorImg,
        caption:
          "Doctor consultation workspace combining allergy alerts, chief complaint quick-terms, history snippets, ICD-10 diagnosis search, and draft/sign-off controls.",
        alt: "Hospital EMR Doctor clinical consultation workspace",
      },
      {
        src: hospitalEmrCashierImg,
        caption:
          "Cash Point transaction ledger showing filterable receipts by department, status, and date with total recorded payment volume.",
        alt: "Hospital EMR Cash Point transaction ledger",
      },
      {
        src: hospitalEmrPharmacyImg,
        caption:
          "Pharmacy dispensing queue tracking clinical review status alongside payment clearance before allocating batches and handing over medications.",
        alt: "Hospital EMR Pharmacy prescription queue",
      },
    ],
    overview:
      "Built with a team as a commercial hospital operations product, this platform connects Front Desk, Nursing, Doctors, Cash Point, Pharmacy, and Admin around one shared patient and billing record so departments do not lose visits or revenue between disconnected tools.",
    challenge:
      "Outpatient workflows break easily when billing and clinical queues are separate: patients can slip past payment into triage, invoices get double-settled during retries, and pharmacists receive dosage instructions that do not map cleanly to physical blister packs or bottles.",
    solution:
      "Worked across both the Next.js 16 frontend and modular Django REST backend to enforce a step-by-step visit lifecycle (check-in, payment clearance, triage, consultation, and pharmacy fulfillment) backed by JWT role routing and an idempotent billing ledger.",
    features: [
      {
        title: "Payment-Gated Visit Lifecycle",
        description:
          "Enforces consultation fee clearance before vitals and triage intake while still supporting same-day follow-up visits cleanly.",
      },
      {
        title: "Auditable Cash Point Ledger",
        description:
          "Handles invoice settlement, receipts, and reversals with idempotent payment processing so retries never create duplicate charges.",
      },
      {
        title: "Doctor Consultation Workspace",
        description:
          "Lets physicians record chief complaints, HPI, ICD-10 diagnoses, lab orders, and prescriptions with draft saving and encounter sign-off.",
      },
      {
        title: "Pharmacy Dosage-to-Pack Queue",
        description:
          "Separates clinical prescriptions from billable physical packaging units, tracking clinical review status, financial clearance, and discard overhead.",
      },
    ],
    tradeoffs: [
      "Decoupled prescribed clinical dosages from physical pharmacy stock units (sachets, packs, bottles) instead of billing raw tablet counts, keeping inventory deductions and clinical discard tracking accurate.",
      "Supported both canonical UUIDs and human-readable hospital IDs (like PAT-00001) in backend serializers so staff search stays fast without brittle frontend lookups.",
    ],
    outcome:
      "Built end-to-end across 6 role-based portals and 11 modular Django apps as a commercial hospital EMR product ready for pilot deployment.",
  },
  {
    id: "fraudshield",
    title: "FraudShield",
    subtitle: "Real-Time Credit-Card Fraud Scoring & Drift Monitor",
    status: "Open Source",
    tag: "Fintech",
    role: "Solo ML & Backend Engineer",
    timeline: "Dec 2026",
    description:
      "Real-time credit-card fraud scoring API and risk-ops workbench built with FastAPI, scikit-learn, and SQLite, pairing a tuned Random Forest model (91.7% precision, 81.1% recall) with live PSI drift monitoring.",
    metrics: [
      { label: "Precision / Recall", value: "91.7% / 81.1%" },
      { label: "False Alarms", value: "7 of 56,651" },
      { label: "ROC-AUC", value: "0.9548" },
    ],
    points: [
      "Deduplicated 284,807 transactions before stratified 60/20/20 splitting and tuned a 150-tree Random Forest to a 27.14% validation threshold.",
      "Built a FastAPI scoring service supporting single JSON payloads, 1,000-row CSV batches, optional API-key auth, and Low/Watch/High Risk routing.",
      "Added SQLite decision logging, Population Stability Index (PSI) drift checks, Docker packaging, and automated GitHub Actions CI.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "scikit-learn",
      "SQLite",
      "Bootstrap 5",
      "Docker",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/haleemakintayo/fraudshield",
    imageUrl: fraudshieldScoreImg,
    screenshots: [
      {
        src: fraudshieldScoreImg,
        caption:
          "Transaction scorer flagging a $59.00 anomalous purchase at 89.32% fraud probability against the 27.14% alert threshold.",
        alt: "FraudShield score transaction screen showing high-risk 89.32% fraud alert",
      },
      {
        src: fraudshieldOverviewImg,
        caption:
          "Live operations overview tracking recent SQLite-logged decisions, alert rates, risk tier distribution, and PSI drift sample progress.",
        alt: "FraudShield live overview dashboard with recent predictions and PSI drift status",
      },
      {
        src: fraudshieldModelCardImg,
        caption:
          "Model Card comparing random stratified test metrics against a chronological temporal split alongside exported evaluation plots.",
        alt: "FraudShield Model Card comparing random stratified and chronological split metrics",
      },
      {
        src: fraudshieldHowItWorksImg,
        caption:
          "Built-in How It Works guide documenting the 3-stage validation pipeline, risk tier cutoffs, PSI thresholds, and curl/Python API examples.",
        alt: "FraudShield How It Works pipeline and API quickstart guide",
      },
    ],
    overview:
      "Credit-card fraud makes up only 0.17% of transactions (492 out of 284,807). FraudShield is an open-source FastAPI scoring service and risk-ops workbench built to catch rare fraud with minimal false alarms, log every decision to SQLite, and watch for live feature drift.",
    challenge:
      "A naive classifier hits 99.8% accuracy while catching zero fraud, duplicate rows can leak across train/test splits, and fraud behavior shifts over time so static models silently degrade without monitoring.",
    solution:
      "Removed 1,081 exact duplicate rows before splitting, tuned a 150-tree Random Forest threshold on validation data (27.14%), wrapped inference in a validated FastAPI service with SQLite persistence and PSI drift checks, and served a zero-build operations UI directly from FastAPI.",
    features: [
      {
        title: "Leakage-Free Training & Temporal Audit",
        description:
          "Deduplicates data prior to 60/20/20 splitting, tunes the decision threshold on validation F1, and runs a chronological split (91.67% precision, 74.32% recall) to measure time-ordered decay.",
      },
      {
        title: "FastAPI Scoring & Batch Pipeline",
        description:
          "Validates all 30 numeric predictors (Time, V1-V28, Amount), scores single JSON or 1,000-row CSV batches with optional X-API-Key auth, and maps scores into Low, Watch, and High Risk tiers.",
      },
      {
        title: "SQLite Audit Log & PSI Drift Workbench",
        description:
          "Logs every scored transaction to SQLite and compares live traffic against training quantiles using Population Stability Index (PSI) once 30+ samples accumulate.",
      },
    ],
    tradeoffs: [
      "Tuned the alert threshold on validation data (27.14%) instead of using a default 50% cutoff, catching 77 of 95 test fraud cases with only 7 false alarms out of 56,651 legitimate purchases.",
      "Served the ops workbench as static HTML, Bootstrap 5, and vanilla JS directly from FastAPI with SQLite storage so the full stack runs in one container with no Node build step.",
    ],
    outcome:
      "Shipped an open-source, Dockerized ML service and workbench with 0.9548 ROC-AUC (86.03% F1) on 56,746 held-out test transactions and automated GitHub Actions CI.",
  },
  {
    id: "bukka-ai",
    title: "Bukka AI",
    subtitle: "WhatsApp AI Ordering Agent for Food Vendors",
    status: "Pilot & Grant-Backed",
    tag: "AI & Automation",
    role: "Backend & AI Engineer",
    timeline: "Dec 2025 - Present",
    description:
      "WhatsApp ordering backend that handles customer food chats in English and Pidgin, calculates carts accurately, and confirms bank payments via webhooks.",
    metrics: [
      { label: "Grant Funding", value: "Project I2M" },
      { label: "Stage", value: "Live Pilot Tested" },
      { label: "Core Stack", value: "FastAPI + LLMs" },
    ],
    points: [
      "Built an English and Pidgin intent-classification pipeline to turn free-form WhatsApp messages into structured food orders.",
      "Engineered webhook payment reconciliation with idempotency keys and retries so duplicate callbacks never double-count orders.",
      "Awarded prototype development grant funding from Project I2M (Innovation to Market) after live vendor pilot testing.",
    ],
    techStack: ["Python", "FastAPI", "Hugging Face", "LLMs", "PostgreSQL", "Webhooks"],
    imageUrl: bukkaAiHeroImg,
    screenshots: [
      {
        src: bukkaAiHeroImg,
        caption:
          "Landing page introducing Auntie Chioma, the English and Pidgin WhatsApp assistant, with a live chat preview building a meal cart.",
        alt: "Bukka AI landing page hero with live WhatsApp ordering preview",
      },
      {
        src: bukkaAiWorkflowImg,
        caption:
          "Three-step campus ordering flow from table QR scan to WhatsApp cart building and verified direct bank alerts.",
        alt: "How Bukka AI Works three-step ordering and payment flow",
      },
    ],
    overview:
      "Campus food vendors take rush-hour orders over manual WhatsApp chats, which leads to missed item changes and unverified transfer screenshots. Bukka AI automates the full WhatsApp order flow inside a FastAPI backend.",
    challenge:
      "Customers phrase orders loosely in English and Pidgin, while payment gateways can send delayed or duplicate webhook events during traffic spikes.",
    solution:
      "Separated language understanding from order state. Inbound messages pass through transformer intent extraction into structured JSON, while PostgreSQL handles menu availability, cart totals, and payment verification.",
    features: [
      {
        title: "Conversational Order Intake",
        description:
          "Parses free-form English and Pidgin messages, handles item substitutions, and checks live vendor stock before adding items to a cart.",
      },
      {
        title: "Verified Webhook Settlement",
        description:
          "Validates gateway signatures, deduplicates repeated callbacks with idempotency keys, and retries failed updates before sending kitchen tickets.",
      },
    ],
    tradeoffs: [
      "Kept all pricing and cart math in deterministic database logic rather than letting the LLM calculate totals, preventing arithmetic mistakes.",
      "Recorded webhook keys locally before triggering order confirmation instead of assuming payment gateways deliver events only once.",
    ],
    outcome:
      "Tested with live campus vendors and awarded prototype development grant funding from Project I2M (Innovation to Market).",
  },
  {
    id: "cedarmen",
    title: "CedarMen Collection",
    subtitle: "Production E-Commerce Backend (cedarmen.shop)",
    status: "Production",
    tag: "E-Commerce",
    role: "Full-Stack Engineer",
    timeline: "2025",
    description:
      "Live menswear store serving 100+ SKUs with relational inventory tracking, cross-device server carts, and sales analytics dashboards.",
    metrics: [
      { label: "Catalog Scale", value: "100+ SKUs" },
      { label: "Environment", value: "cedarmen.shop" },
      { label: "Core Stack", value: "Django + MySQL" },
    ],
    points: [
      "Built the Django and MySQL backend managing 100+ SKUs, size variants, stock levels, and order fulfillment.",
      "Implemented server-side carts so shoppers keep their selections across devices and sessions.",
      "Built Chart.js admin views tracking daily sales velocity, low-stock items, and repeat orders.",
    ],
    techStack: ["Python", "Django", "MySQL", "Chart.js", "Bootstrap"],
    liveUrl: "https://cedarmen.shop",
    imageUrl: cedarMenImg1,
    screenshots: [
      {
        src: cedarMenImg1,
        caption: "Product detail page with size selection, quantity controls, and server-backed cart state.",
        alt: "CedarMen Collection product detail screen",
      },
      {
        src: cedarMenImg2,
        caption: "Storefront homepage with category navigation, search, customer accounts, and live cart counter.",
        alt: "CedarMen Collection storefront homepage",
      },
    ],
    overview:
      "CedarMen Collection needed a custom online store to manage over 100 menswear SKUs without losing customer carts across devices or overselling limited stock.",
    challenge:
      "Browser-only cart storage broke when shoppers moved between mobile and desktop, and concurrent checkouts on small apparel runs risked inventory mismatches.",
    solution:
      "Built a Django and MySQL storefront with indexed product variant tables, server-side session carts, transactional stock updates at checkout, and Chart.js admin reporting.",
    features: [
      {
        title: "100+ SKU Variant Catalog",
        description:
          "Manages product sizes, pricing updates, and filtered collection views backed by indexed MySQL tables.",
      },
      {
        title: "Cross-Device Server Carts",
        description:
          "Stores cart items on the server and ties them cleanly to customer accounts so carts stay intact across sessions.",
      },
      {
        title: "Inventory & Sales Analytics",
        description:
          "Surfaces low-stock alerts, daily unit velocity, and fulfillment status inside Chart.js admin views.",
      },
    ],
    tradeoffs: [
      "Used server-rendered Django templates and Bootstrap instead of a separate SPA to keep initial page loads fast on mobile networks.",
      "Stored cart lines in relational tables rather than browser localStorage so stock checks stay accurate at checkout.",
    ],
    outcome:
      "Live in production at cedarmen.shop serving 100+ active menswear SKUs and real customer orders.",
  },
  {
    id: "visaro",
    title: "Visaro",
    subtitle: "Fintech & HR Web Platform (visaro.ng)",
    status: "Production",
    tag: "Commercial",
    role: "Full-Stack Developer",
    timeline: "Dec 2025 - Aug 2026",
    description:
      "Commercial fintech and HR platform where I built customer onboarding flows, operational dashboards, and REST API integrations in React and TypeScript.",
    metrics: [
      { label: "Environment", value: "visaro.ng" },
      { label: "Core Scope", value: "Dashboards & Onboarding" },
      { label: "Core Stack", value: "React + TypeScript" },
    ],
    points: [
      "Built customer onboarding, identity verification flows, and operational dashboards in React, TypeScript, and Tailwind CSS.",
      "Integrated backend REST endpoints across multi-view dashboards, handling data states, filtering, and async error recovery.",
      "Standardized client-server request and response schemas across verification and dashboard modules.",
    ],
    techStack: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://visaro.ng",
    imageUrl: visaroImg1,
    screenshots: [
      {
        src: visaroImg1,
        caption: "Public Fly Now, Pay Later landing screen leading into account login and installment onboarding.",
        alt: "Visaro installment payment landing screen",
      },
      {
        src: visaroImg2,
        caption: "Public HR & Credit on Request overview page introducing employee advance workflows.",
        alt: "Visaro HR and credit product screen",
      },
    ],
    overview:
      "At Visaro Nigeria, I worked on customer-facing onboarding flows and authenticated operational dashboards for installment financing and HR credit products. Only public product pages are shown here because internal dashboard screens are confidential.",
    challenge:
      "Verification flows and multi-section dashboards relied on several asynchronous endpoints returning partial states and external validation errors, making UI state hard to keep consistent across views.",
    solution:
      "Built typed React and Tailwind CSS interfaces backed by a shared API client layer that normalized payloads, loading states, and error recovery across both onboarding forms and dashboard views.",
    features: [
      {
        title: "Operational Dashboards & Endpoint Integration",
        description:
          "Wired multi-view dashboards to backend REST endpoints with typed state handling, filtering, and clear loading and error states.",
      },
      {
        title: "Customer Onboarding & Verification",
        description:
          "Implemented step-by-step onboarding and identity verification screens across personal and business accounts.",
      },
    ],
    tradeoffs: [
      "Centralized API response parsing and error handling in one shared client layer instead of repeating status-code checks inside individual dashboard views.",
    ],
    outcome:
      "Shipped in production on visaro.ng across public onboarding, identity verification, and internal dashboard workflows.",
  },
  {
    id: "tsa-global",
    title: "TSA Global Consulting",
    subtitle: "Course Delivery & Enrollment Backend (tsaglobalconsulting.com)",
    status: "Production",
    tag: "EdTech",
    role: "Backend API Engineer",
    timeline: "2025",
    description:
      "Django and PostgreSQL backend powering course catalogs, student enrollments, and 15+ documented REST endpoints.",
    metrics: [
      { label: "API Surface", value: "15+ REST Endpoints" },
      { label: "Environment", value: "tsaglobalconsulting.com" },
      { label: "Core Stack", value: "Django + PostgreSQL" },
    ],
    points: [
      "Designed PostgreSQL models for courses, curriculum modules, and student enrollment states.",
      "Built and documented 15+ Django REST endpoints with custom serializers and role-based permissions.",
    ],
    techStack: ["Python", "Django", "RESTful APIs", "PostgreSQL"],
    liveUrl: "https://tsaglobalconsulting.com",
    overview:
      "Built the backend API for TSA Global Consulting's education platform, handling international study programs, course modules, and student enrollments for a separate frontend team.",
    challenge:
      "Course tracks had nested modules and prerequisite rules, and advisors needed admin control without exposing student records across accounts.",
    solution:
      "Modeled the course and enrollment schema in PostgreSQL and exposed 15+ documented Django REST endpoints with request-level validation and clear role boundaries.",
    features: [
      {
        title: "Course & Enrollment Models",
        description:
          "Relational PostgreSQL schema tracking study programs, module order, prerequisites, and student enrollment status.",
      },
      {
        title: "Role-Scoped REST API",
        description:
          "15+ documented endpoints with custom serializers separating advisor administration from applicant views.",
      },
    ],
    tradeoffs: [
      "Wrote explicit serializers per workflow instead of generic default ViewSets so frontend engineers got predictable payloads and clear validation errors.",
    ],
    outcome:
      "Running in production at tsaglobalconsulting.com, powering course delivery and student enrollment management.",
  },
  {
    id: "fanhub-plus",
    title: "Fan Hub Plus",
    subtitle: "Multi-Category Media & Community Portal (TechWiz 7)",
    status: "Competition Build",
    tag: "Fandom & Web",
    role: "Full-Stack Lead",
    timeline: "TechWiz 7",
    description:
      "Full-stack React, Django, and MySQL community portal with multi-filter search across 8 entertainment categories, media playback, moderation, and an FAQ assistant.",
    metrics: [
      { label: "Categories", value: "8 Fandoms" },
      { label: "Role", value: "Full-Stack Lead" },
      { label: "Event", value: "TechWiz 7" },
    ],
    points: [
      "Built multi-facet search, category filtering, and popularity sorting across 8 entertainment categories in React, Django, and MySQL.",
      "Implemented role-based moderation, embedded video/audio playback, and an FAQ assistant with query analytics.",
    ],
    techStack: ["React", "Django", "Python", "MySQL", "Tailwind CSS", "REST APIs", "AI Chatbot"],
    imageUrl: fanhubImg1,
    screenshots: [
      {
        src: fanhubImg1,
        caption: "Portal homepage with global search across 104 entries, 8 category filters, font-size controls, and FandomBot.",
        alt: "Fan Hub Plus homepage with global search and category filters",
      },
      {
        src: fanhubImg5,
        caption: "Filtered media index supporting keyword, media type, category, genre tag, and release year queries.",
        alt: "Fan Hub Plus filtered content index",
      },
      {
        src: fanhubImg6,
        caption: "Media player pairing embedded video trailers with audio playlists and user ratings.",
        alt: "Fan Hub Plus multimedia player",
      },
      {
        src: fanhubImg8,
        caption: "Admin dashboard tracking active users, bookmarks, submission approvals, and chatbot FAQ hit rates.",
        alt: "Fan Hub Plus admin analytics dashboard",
      },
    ],
    overview:
      "Built for the TechWiz 7 Web Solutions competition, Fan Hub Plus brings 8 entertainment categories (Anime, Gaming, Movies, TV, K-Pop, Comics, Manga, and Cosplay) into one searchable portal with separate flows for visitors, registered users, and admins.",
    challenge:
      "Supporting fast multi-filter queries across articles, videos, audio clips, and character entries while keeping role permissions and user submissions easy for admins to moderate.",
    solution:
      "Designed a normalized MySQL backend in Django paired with a React UI supporting combined query filters, persisted light/dark themes, embedded media playback, and an admin moderation dashboard.",
    features: [
      {
        title: "Multi-Facet Search & Filtering",
        description:
          "Combines keyword search with category, media type, genre tag, release year, and popularity sorting across all 8 hubs.",
      },
      {
        title: "Media Playback & Bookmarks",
        description:
          "Streams video trailers and audio playlists alongside 5-star ratings, personal bookmarks, and character lore profiles.",
      },
      {
        title: "Admin Moderation & FAQ Bot",
        description:
          "Lets admins approve user submissions, track engagement metrics, and review FandomBot FAQ queries.",
      },
    ],
    tradeoffs: [
      "Paired a local FAQ knowledge base with AI fallback in FandomBot so common questions answer instantly without extra API latency.",
      "Kept merchandise listings showcase-only (Limited Edition, Pre-Order) to stay within competition scope and avoid unnecessary checkout complexity.",
    ],
    outcome:
      "Delivered a complete full-stack React + Django + MySQL build for TechWiz 7 covering search, media streaming, role-based moderation, and admin analytics.",
  },
  {
    id: "fundwave",
    title: "Fundwave",
    subtitle: "Crowdfunding & Payaza Payment Integration (AbkFinhack 2024)",
    status: "Hackathon Build",
    tag: "Fintech",
    role: "Full-Stack Developer",
    timeline: "AbkFinhack 2024",
    description:
      "Crowdfunding web app built at AbkFinhack 2024 using Django, MySQL, and the Payaza API to process donations and update campaign goals automatically.",
    metrics: [
      { label: "Payment API", value: "Payaza" },
      { label: "Hackathon", value: "AbkFinhack 2024" },
      { label: "Core Stack", value: "Django + MySQL" },
    ],
    points: [
      "Integrated the Payaza payment API to process donations and update beneficiary campaign totals automatically.",
      "Built campaign discovery and progress views tracking amount raised, target goals, and percentage funded.",
    ],
    techStack: ["Python", "Django", "Payaza API", "MySQL", "Chart.js", "Bootstrap"],
    imageUrl: fundwaveImg1,
    screenshots: [
      {
        src: fundwaveImg1,
        caption: "Landing page introducing donor onboarding, case browsing, and fundraiser sign-up.",
        alt: "Fundwave landing page",
      },
      {
        src: fundwaveImg2,
        caption: "Healthcare campaign detail view showing raised amount, target goal, and live percentage funded.",
        alt: "Fundwave campaign detail view",
      },
      {
        src: fundwaveImg3,
        caption: "Campaign directory with category filtering across health and scholarship causes.",
        alt: "Fundwave campaign directory",
      },
    ],
    overview:
      "Built during AbkFinhack 2024, Fundwave connects Payaza payment callbacks directly to Django campaign records so donors and fundraisers see accurate progress totals as donations clear.",
    challenge:
      "Under hackathon time limits, payment callbacks and campaign totals needed to stay in sync without double-counting donations or showing stale progress bars.",
    solution:
      "Wired Payaza payment verification to atomic Django/MySQL transactions that update raised totals and recalculate funding percentages immediately on confirmation.",
    features: [
      {
        title: "Payaza Payment Reconciliation",
        description:
          "Processes card and bank-transfer donations via Payaza and updates campaign totals inside atomic database transactions.",
      },
      {
        title: "Campaign Discovery & Progress",
        description:
          "Lets donors browse health and scholarship campaigns with live raised-vs-target progress bars.",
      },
    ],
    tradeoffs: [
      "Focused the hackathon build on reliable Payaza payment updates and clear progress tracking rather than adding secondary social feeds.",
    ],
    outcome:
      "Shipped a working Django + MySQL crowdfunding prototype with live Payaza donation processing at AbkFinhack 2024.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Full-Stack Developer",
    company: "Visaro Nigeria (visaro.ng)",
    location: "Remote",
    period: "Dec 2025 - Aug 2026",
    achievements: [
      "Built customer onboarding, identity verification flows, and operational dashboards in React, TypeScript, and Tailwind CSS.",
      "Integrated backend REST endpoints across dashboard views, handling data states, filtering, and async error recovery.",
      "Standardized client-server API contracts, defining request/response schemas and error handling for asynchronous verification requests.",
    ],
    techStack: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "REST APIs"],
  },
  {
    role: "Back-End Developer",
    company: "Jexhub Limited",
    location: "Remote",
    period: "Nov 2024 - Dec 2025",
    achievements: [
      "Co-architected backend services for the Jexcelhub e-commerce platform in Django and MySQL covering inventory, cart, and checkout flows.",
      "Built and maintained 20+ RESTful endpoints with schema-level payload validation and consistent structured error responses.",
      "Shipped platform features on a sprint cadence alongside frontend engineers and UI/UX designers.",
    ],
    techStack: ["Python", "Django", "MySQL", "REST APIs", "Git"],
  },
  {
    role: "Software Engineering Intern",
    company: "HNG Tech",
    location: "Remote",
    period: "Jan 2024 - Mar 2024",
    achievements: [
      "Completed successive elimination stages of a competitive remote internship, delivering Python engineering tasks under fixed deadlines.",
      "Implemented backend feature modules in Django and FastAPI and collaborated on cross-browser web interfaces.",
    ],
    techStack: ["Python", "FastAPI", "Django", "JavaScript"],
  },
];

export const HONORS: HonorItem[] = [
  {
    title: "1st Place (Faculty Level)",
    organization: "Olabisi Onabanjo University Research Innovation Challenge, 2026",
  },
  {
    title: "2nd Place, African Entelligence Lab Prediction Game",
    organization: "Deep Learning Indaba, 2026",
  },
  {
    title: "Campus Community Ambassador & Co-Lead",
    organization: "Data Science Nigeria (DSN), OOU Chapter",
  },
  {
    title: "Campus Ambassador",
    organization: "Cowrywise",
  },
  {
    title: "Research Team Member",
    organization: "RAIN (Robotics & AI Nigeria), OOU",
  },
];
