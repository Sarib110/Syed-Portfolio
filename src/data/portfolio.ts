export interface FeaturedProject {
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  tint: "tint-sky" | "tint-dark" | "tint-blue" | "tint-green";
  iconLabel: string;
  iconBg: string;
  iconColor: string;
  stats: { value: string; label: string }[];
  stack: string[];
  role: string;
  when: string;
  category: string;
  impactMetric: string;
  demoLabel: string;
  demoUrl?: string;
  features: { title: string; description: string }[];
  did: string[];
  nextSlug: string;
  nextName: string;
  nextTagline: string;
}

export interface PlatformItem {
  slug?: string;
  org: string;
  domain: string;
  name: string;
  description: string;
  stack: string;
  accentColor: string;
  highlights: string[];
  cover: string;
}

export interface ExperienceItem {
  company: string;
  logoSrc: string;
  logoBg: string;
  role: string;
  date: string;
  type: string;
  location: string;
  intro: string;
  bullets: string[];
  chips?: { label: string; href: string }[];
}

export interface RecognitionItem {
  id: string;
  rank: string;
  event: string;
  title: string;
  description: string;
  venue: string;
  tint: string;
  badgeColor: string;
  cover: string;
  url?: string;
  linkLabel?: string;
  category: "Publications" | "Honors & Service" | "Core Specializations";
  details: string;
}

export const PROFILE = {
  name: "Syed Sarib Naveed",
  shortName: "SN",
  avatar: "/profile.jpeg",
  title: "Auditable AI Systems & Multi-Agent Architect",
  currentRole: "NEBRAS AI 2.0 at",
  currentCompany: "Diyar United Company",
  location: "Islamabad, Pakistan",
  email: "gardazisarib@gmail.com",
  phone: "+92 316 0867600",
  linkedin: "https://www.linkedin.com/in/syed-sarib-naveed",
  github: "https://github.com/Sarib110",
  summary:
    "Not demos or prompt wrappers—production multi-agent workflows, real-time Arabic/English phone agents, and OCR-grounded document pipelines running for enterprises in the GCC and Australia. Published in Scientific Reports (Nature Portfolio).",
};

export const HERO_STATS = [
  {
    value: "22+",
    label: "Production LangGraph agents shipped across GCC & Australian enterprises",
  },
  {
    value: "1,000+",
    label: "Arabic & English documents processed daily at 90%+ extraction accuracy",
  },
  {
    value: "70%",
    label: "Reduction in manual enterprise review time with deterministic guardrails",
  },
  {
    value: "2",
    label: "Peer-reviewed papers published in Scientific Reports (Nature Portfolio)",
  },
];

export const ORGS = [
  { name: "Diyar United Company", logo: "/logos/diyar-mark.svg", bg: "#0f1b33" },
  { name: "Techfoot", logo: "/logos/techfoot.svg", bg: "#ffffff" },
  { name: "Veloq", logo: "/logos/veloq.png", bg: "#111113" },
  { name: "Namal University", logo: "/logos/namal.png", bg: "#ffffff" },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "sitemargin",
    name: "SiteMargin",
    subtitle: "Multi-Tenant Cost Control SaaS · Python, FastAPI, React",
    tagline: "Multi-tenant EVM platform with an RBAC-governed AI copilot.",
    description:
      "Earned Value Management platform built for construction and EPC teams with database-per-tenant PostgreSQL isolation, single-round-trip SQL reporting, and a function-calling AI copilot with human-in-the-loop write confirmation.",
    tint: "tint-sky",
    iconLabel: "SM",
    iconBg: "#111827",
    iconColor: "#38bdf8",
    stats: [
      { value: "7×", label: "Faster SQL reporting" },
      { value: "RBAC", label: "Human-in-the-loop writes" },
    ],
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Azure OpenAI", "Function Calling"],
    role: "Creator & Full-Stack AI Engineer",
    when: "2025 – 2026",
    category: "Construction & EPC SaaS",
    impactMetric: "7× faster reporting",
    demoLabel: "Live Demo",
    demoUrl: "https://sitemargin.nsmlabs.tech/login?demo=1",
    features: [
      {
        title: "Database-per-tenant PostgreSQL",
        description:
          "Strict tenant data isolation so every EPC contractor's budgets, forecasts, and cost ledgers remain physically separated.",
      },
      {
        title: "Single-round-trip SQL engine",
        description:
          "Replaced N+1 reporting queries with consolidated analytical SQL pipelines, making cost-performance dashboards 7× faster.",
      },
      {
        title: "RBAC AI Copilot with HITL",
        description:
          "Function-calling copilot powered by Azure OpenAI, enforcing per-role permissions and requiring human confirmation before every write action.",
      },
    ],
    did: [
      "Architected database-per-tenant PostgreSQL isolation and automated tenant provisioning.",
      "Engineered single-round-trip analytical SQL queries that cut EVM reporting latency by 7×.",
      "Built a function-calling Azure OpenAI copilot governed by per-role RBAC policies.",
      "Added explicit human-in-the-loop confirmation gates for every state-mutating tool call.",
      "Delivered a responsive React frontend for project controllers and cost engineers.",
    ],
    nextSlug: "mithaq",
    nextName: "Mithaq",
    nextTagline: "AI contract review & automated Word redlining with OCR bounding-box grounding.",
  },
  {
    slug: "mithaq",
    name: "Mithaq",
    subtitle: "AI Contract Review & Redlining · FastAPI, Angular, PDF.js",
    tagline: "Clause-level risk scoring with OCR bounding-box grounding.",
    description:
      "Legal and procurement contract review engine that scores every clause against custom playbooks, links each finding directly to its exact OCR bounding box in the source PDF, and exports negotiation-ready Word redlines.",
    tint: "tint-dark",
    iconLabel: "MQ",
    iconBg: "#1e293b",
    iconColor: "#6f8bff",
    stats: [
      { value: "OCR", label: "Bounding-box citations" },
      { value: "DOCX", label: "Tracked-changes redlines" },
    ],
    stack: ["Python", "FastAPI", "Angular", "PDF.js", "Docker", "OCR Grounding"],
    role: "Creator & AI Systems Architect",
    when: "2025 – 2026",
    category: "Legal & Document Intelligence",
    impactMetric: "Clause-to-bbox citations",
    demoLabel: "Live Demo",
    demoUrl: "https://mithaq.nsmlabs.tech/login?demo=1",
    features: [
      {
        title: "Custom playbook risk scoring",
        description:
          "Evaluates every contract clause against organization-specific legal playbooks, flagging deviations by severity with clear rationale.",
      },
      {
        title: "OCR bounding-box grounding",
        description:
          "Every AI finding jumps straight to the highlighted coordinates in the original PDF via PDF.js so reviewers can verify in one click.",
      },
      {
        title: "Negotiation-ready exports",
        description:
          "Generates native Word (.docx) tracked-changes redlines and annotated sign-off PDFs ready to send to counterparties.",
      },
    ],
    did: [
      "Built the clause extraction and playbook risk-scoring pipeline in Python and FastAPI.",
      "Implemented OCR bounding-box grounding that maps LLM citations back to exact PDF coordinates.",
      "Integrated PDF.js interactive overlays inside an Angular review workspace.",
      "Engineered native tracked-changes Word (.docx) redline generation and annotated PDF sign-off exports.",
      "Containerized the full pipeline with Docker for reproducible deployment.",
    ],
    nextSlug: "kora",
    nextName: "Kora",
    nextTagline: "Multi-tenant enterprise Voice Operations platform with Gemini Live, Azure Realtime & Asterisk SIP.",
  },
  {
    slug: "kora",
    name: "Kora",
    subtitle: "Enterprise Voice Operations · TypeScript, Gemini Live, Asterisk SIP",
    tagline: "Multi-tenant bilingual voice AI platform with hexagonal architecture.",
    description:
      "Standalone enterprise Voice Operations platform bridging Gemini Live and Azure OpenAI Realtime into on-prem PBX trunks (Cisco, Avaya, 3CX) via Asterisk AudioSocket/AMI—complete with a React + Express RBAC admin console, live SSE call monitoring, and hybrid pgvector knowledge search.",
    tint: "tint-green",
    iconLabel: "KR",
    iconBg: "#0b3d2e",
    iconColor: "#e6b95c",
    stats: [
      { value: "AR / EN", label: "Bilingual voice gate" },
      { value: "SIP", label: "Asterisk AudioSocket bridge" },
    ],
    stack: [
      "TypeScript",
      "Hexagonal Architecture",
      "Gemini Live",
      "Azure OpenAI Realtime",
      "Asterisk AudioSocket",
      "PostgreSQL / pgvector",
      "React",
      "Express",
    ],
    role: "Creator & Systems Architect",
    when: "2026",
    category: "Enterprise Voice Operations · Private Release",
    impactMetric: "3-service multi-tenant monorepo",
    demoLabel: "Private Release",
    features: [
      {
        title: "Dual-Provider Real-Time Voice Engine",
        description:
          "Hexagonal ports-and-adapters voice backend supporting both Gemini Live and Azure OpenAI Realtime with a bilingual AR/EN language gate and hybrid pgvector policy search.",
      },
      {
        title: "Asterisk AudioSocket & AMI Telephony",
        description:
          "Generic SIP telephony bridge connecting on-premises PBX trunks (Cisco, Avaya, 3CX) or cloud DIDs directly into live tool-calling voice agents and outbound campaigns.",
      },
      {
        title: "RBAC + 2FA Voice Ops Admin Portal",
        description:
          "React + Express management console with JWT/RBAC, 2FA, live SSE call dashboards, data-driven Agent CRUD, Policy PDF/DOCX ingestion, audit logs, and HR/ERP approvals.",
      },
    ],
    did: [
      "Architected a 3-service TypeScript monorepo (voice-engine, admin-portal, telephony) using Hexagonal Architecture (Ports & Adapters).",
      "Implemented interchangeable Gemini Live and Azure OpenAI Realtime adapters with a bilingual AR/EN language gate and data-driven prompt builder.",
      "Built the Asterisk AudioSocket + AMI SIP bridge for inbound/outbound enterprise telephony across Cisco, Avaya, and 3CX trunks.",
      "Engineered the React + Express admin console featuring JWT/RBAC + 2FA, live SSE call monitoring, policy ingestion, hybrid pgvector search, and outbound campaigns.",
      "Unified multi-tenant PostgreSQL + pgvector migrations, domain entities, and automated test suites across all packages.",
    ],
    nextSlug: "nebras-ai",
    nextName: "NEBRAS AI 2.0",
    nextTagline: "ISO 42001-certified enterprise AI platform across Google Cloud and Azure.",
  },
];

export const EXTRA_CASE_STUDIES: FeaturedProject[] = [
  {
    slug: "nebras-ai",
    name: "NEBRAS AI 2.0",
    subtitle: "Diyar United Company · ISO 42001 Enterprise AI Platform",
    tagline: "Multi-cloud enterprise AI platform running on GCP and Azure from one codebase.",
    description:
      "Architected a hexagonal ports-and-adapters layer that switches LLM, OCR, storage, translation, and vector search between Google Cloud and Azure with a single setting—orchestrating 12 production LangGraph agents and a real-time Arabic/English phone agent.",
    tint: "tint-blue",
    iconLabel: "NA",
    iconBg: "#111827",
    iconColor: "#6f8bff",
    stats: [
      { value: "12", label: "Production LangGraph agents" },
      { value: "70%", label: "Manual review reduction" },
    ],
    stack: [
      "LangGraph",
      "Gemini / Vertex AI",
      "Gemini Live",
      "Azure OpenAI & Realtime",
      "FastAPI",
      "Hexagonal Architecture",
      "Langfuse",
      "Docker",
    ],
    role: "AI Engineer",
    when: "Aug 2026 – Present",
    category: "Enterprise AI · GCC",
    impactMetric: "1,000+ docs/day at 90%+ accuracy",
    demoLabel: "Enterprise Platform",
    features: [
      {
        title: "GCP & Azure Ports-and-Adapters",
        description:
          "Unified abstraction over LLM, OCR, storage, translation, and vector search so every agent deploys to either cloud with one configuration flag.",
      },
      {
        title: "Auditable LangGraph Orchestration",
        description:
          "12 production agents for enterprise clients including Kuwait Oil Company, pairing LLM reasoning with deterministic validation to cut manual review by 70%.",
      },
      {
        title: "Real-Time Arabic/English Voice AI",
        description:
          "Live phone agent on Gemini Live and Azure Realtime bridged from Cisco/Asterisk, handling HR and IT calls with tool calling and identity verification.",
      },
    ],
    did: [
      "Architected the hexagonal ports-and-adapters layer spanning Google Cloud and Microsoft Azure.",
      "Orchestrated 12 production LangGraph agents for enterprise clients including Kuwait Oil Company.",
      "Built bilingual Arabic/English document-intelligence and RAG pipelines processing 1,000 documents/day at 90%+ accuracy.",
      "Built and deployed an on-premises real-time Arabic/English phone agent bridged from Cisco/Asterisk.",
      "Delivered shared platform services—multi-tenant data scoping, malware-scan gating, Langfuse tracing, and streaming chat—backed by 250+ automated tests.",
    ],
    nextSlug: "veloq-procurement",
    nextName: "Procurement Automation",
    nextTagline: "10+ LangGraph agents cutting Arabic/English compliance reviews from 3 hours to 5 minutes.",
  },
  {
    slug: "veloq-procurement",
    name: "Procurement Automation",
    subtitle: "Veloq (Melbourne, Remote) · Agentic AI & Enterprise Automation",
    tagline: "10+ LangGraph agents cutting compliance reviews from 3 hours to 5 minutes.",
    description:
      "Multi-agent enterprise procurement platform running on FastAPI, Gemini (Vertex AI), and Google Cloud Run—automating compliance checks, contractor evaluation, contract automation, and claims routing with page-level evidence citations.",
    tint: "tint-green",
    iconLabel: "VQ",
    iconBg: "#111113",
    iconColor: "#3ccf7f",
    stats: [
      { value: "~5 min", label: "Down from ~3 hr reviews" },
      { value: "10K+", label: "Indexed RAG records (<2s)" },
    ],
    stack: ["LangGraph", "FastAPI", "Gemini / Vertex AI", "Cloud Run", "pgvector", "FAISS", "PostgreSQL"],
    role: "Software Engineer, Agentic AI",
    when: "Jan 2025 – Jun 2025",
    category: "Enterprise Automation · Australia",
    impactMetric: "3 hrs → 5 min compliance review",
    demoLabel: "Enterprise Platform",
    features: [
      {
        title: "10+ Specialized LangGraph Agents",
        description:
          "Coordinated agent workflows for compliance checks, contractor evaluation, contract automation, and claims routing deployed on Cloud Run.",
      },
      {
        title: "Page-Level Bilingual Citations",
        description:
          "Every compliance decision on Arabic and English scans is backed by direct page-level evidence citations for auditability.",
      },
      {
        title: "Sub-2-Second Multi-Tenant RAG",
        description:
          "Hybrid retrieval across 10,000+ enterprise records using pgvector and FAISS with strict multi-tenant PostgreSQL isolation.",
      },
    ],
    did: [
      "Built a procurement automation platform of 10+ LangGraph agents on FastAPI and Vertex AI.",
      "Reduced compliance review turnaround from ~3 hours to ~5 minutes on Arabic and English scans.",
      "Designed page-level evidence citation pipelines so every agent decision is verifiable.",
      "Built sub-2-second RAG search over 10,000+ records using pgvector, FAISS, and multi-tenant PostgreSQL.",
    ],
    nextSlug: "spree-ai",
    nextName: "Spree AI & SpreeSuite",
    nextTagline: "Permission-scoped AI billing assistant and multi-tenant SaaS billing core for 3,000+ customers/cycle.",
  },
  {
    slug: "spree-ai",
    name: "Spree AI & SpreeSuite",
    subtitle: "Techfoot (Lahore) · Multi-Tenant SaaS Billing & AI Assistant",
    tagline: "Permission-scoped AI billing assistant on a 99.9%-uptime multi-tenant SaaS.",
    description:
      "Introduced Spree AI inside the SpreeSuite multi-tenant billing SaaS—answering live workspace questions and executing billing actions (retrieving bills, reversing late fees, posting invoices) through permission-scoped access tokens across 3,000+ customers per cycle.",
    tint: "tint-blue",
    iconLabel: "SP",
    iconBg: "#1e3a8a",
    iconColor: "#93c5fd",
    stats: [
      { value: "99.9%", label: "Live billing uptime" },
      { value: "3,000+", label: "Customers per bill cycle" },
    ],
    stack: ["Node.js", "TypeScript", "MySQL", "Angular", "Scoped Access Tokens", "REST APIs"],
    role: "Software Engineer, Backend & AI",
    when: "Jul 2025 – Aug 2026",
    category: "Multi-Tenant SaaS · Billing AI",
    impactMetric: "35% faster Angular UI · 99.9% uptime",
    demoLabel: "Enterprise SaaS",
    features: [
      {
        title: "Spree AI with Scoped Access Tokens",
        description:
          "Live workspace assistant that queries real tenant billing data and executes sensitive actions—retrieving bills, reversing late fees, and posting invoices—strictly within permission-scoped tokens.",
      },
      {
        title: "7-Module Billing & Rating Engine",
        description:
          "Node.js/TypeScript/MySQL APIs covering rule-based pricing, meter rating, and automated bill runs serving 3,000+ customers every billing cycle.",
      },
      {
        title: "High-Reliability Data & UI Layer",
        description:
          "Designed 15+ MySQL schemas maintaining 99.9% uptime on live billing, paired with 20+ Angular components that cut page load time by 35%.",
      },
    ],
    did: [
      "Introduced Spree AI to answer workspace queries and perform billing actions (retrieving bills, reversing late fees, posting invoices) via permission-scoped access tokens.",
      "Built Node.js, TypeScript, and MySQL APIs across 7 core modules including rule-based pricing, meter rating, and bill runs for 3,000+ customers per cycle.",
      "Designed 15+ normalized MySQL schemas sustaining 99.9% uptime on production billing workloads.",
      "Built 20+ reusable Angular components, reducing application page load times by 35%.",
    ],
    nextSlug: "sitemargin",
    nextName: "SiteMargin",
    nextTagline: "Multi-tenant EVM cost control SaaS with an RBAC-governed AI copilot.",
  },
];

export const ALL_CASE_STUDIES = [...FEATURED_PROJECTS, ...EXTRA_CASE_STUDIES];

export const ENTERPRISE_PLATFORMS: PlatformItem[] = [
  {
    slug: "veloq-procurement",
    org: "Veloq · Melbourne",
    domain: "procurement.veloq.ai",
    name: "Procurement Automation Platform",
    description:
      "10+ LangGraph agents on FastAPI and Vertex AI cutting Arabic/English compliance reviews from ~3 hours to ~5 minutes with page-level evidence citations.",
    stack: "FastAPI · LangGraph · Vertex AI · pgvector",
    accentColor: "#3ccf7f",
    highlights: ["10+ Agents", "3h → 5m", "10K+ RAG"],
    cover: "/covers/procurement.jpg",
  },
  {
    slug: "spree-ai",
    org: "Techfoot · SpreeSuite SaaS",
    domain: "spree-ai.spreesuite.com",
    name: "Spree AI Billing Assistant",
    description:
      "Permission-scoped workspace AI assistant answering live billing questions and executing actions (retrieving bills, reversing late fees, posting invoices) for 3,000+ customers/cycle.",
    stack: "Node.js · TypeScript · MySQL · Angular",
    accentColor: "#6f8bff",
    highlights: ["99.9% Uptime", "3,000+ Customers", "Scoped Tokens"],
    cover: "/covers/spree-ai.jpg",
  },
  {
    slug: "nebras-ai",
    org: "Diyar United · On-Premises VM",
    domain: "voice.nebras-ai.internal",
    name: "Arabic/English Real-Time Voice Agent",
    description:
      "Bilingual phone agent built on Gemini Live and Azure Realtime, bridged from Cisco/Asterisk to handle HR and IT calls with live tool calling and identity verification.",
    stack: "Gemini Live · Azure Realtime · Cisco/Asterisk",
    accentColor: "#f59e0b",
    highlights: ["Bilingual AR/EN", "Live Tool Calling", "On-Prem VM"],
    cover: "/covers/voice-agent.jpg",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Diyar United Company",
    logoSrc: "/logos/diyar-mark.svg",
    logoBg: "#0f1b33",
    role: "AI Engineer, NEBRAS AI 2.0 (ISO 42001-certified enterprise AI platform)",
    date: "Aug 2026 – Present",
    type: "Full-time",
    location: "Kuwait · Remote",
    intro:
      "Architecting and shipping production multi-agent, voice, and bilingual document-intelligence systems for major GCC enterprise clients.",
    bullets: [
      "Architected a ports-and-adapters layer (LLM, OCR, storage, translation, vector search) that switches between Google Cloud and Azure with one setting, so every agent ships to either client environment from one codebase.",
      "Orchestrate 12 production agents in LangGraph for enterprise clients including Kuwait Oil Company, pairing LLM reasoning with deterministic validation; cut manual review by 70%.",
      "Built Arabic/English document-intelligence and RAG pipelines processing 1,000 documents/day at 90%+ accuracy.",
      "Built a real-time Arabic/English phone agent on Gemini Live and Azure Realtime, bridged from Cisco/Asterisk, handling HR and IT calls with tool calling and identity verification; deployed on a client's on-premises VM.",
      "Built shared services (multi-tenant data scoping, malware-scan gating, Langfuse tracing, streaming agent chat) with 250+ tests.",
    ],
    chips: [{ label: "NEBRAS AI 2.0 Case Study", href: "/work/nebras-ai" }],
  },
  {
    company: "Techfoot",
    logoSrc: "/logos/techfoot.svg",
    logoBg: "#ffffff",
    role: "Software Engineer, Backend & AI (SpreeSuite multi-tenant SaaS)",
    date: "Jul 2025 – Aug 2026",
    type: "Full-time",
    location: "Lahore, Pakistan",
    intro:
      "Engineered core multi-tenant billing APIs, database schemas, frontend performance improvements, and the Spree AI billing assistant.",
    bullets: [
      "Introduced Spree AI, a billing assistant that answers questions from live workspace data and performs actions (retrieving bills, reversing late fees, posting invoices) through permission-scoped access tokens.",
      "Built Node.js/TypeScript/MySQL APIs across 7 modules: rule-based pricing, meter rating, and bill runs for 3,000+ customers per cycle.",
      "Designed 15+ MySQL schemas with 99.9% uptime on live billing; built 20+ Angular components, cutting page load time by 35%.",
    ],
    chips: [{ label: "Spree AI Case Study", href: "/work/spree-ai" }],
  },
  {
    company: "Veloq",
    logoSrc: "/logos/veloq.png",
    logoBg: "#111113",
    role: "Software Engineer, Agentic AI & Enterprise Automation",
    date: "Jan 2025 – Jun 2025",
    type: "Full-time",
    location: "Melbourne · Remote",
    intro:
      "Built multi-agent enterprise procurement automation and bilingual RAG search systems deployed on Google Cloud Run.",
    bullets: [
      "Built a procurement automation platform of 10+ LangGraph agents (compliance checks, contractor evaluation, contract automation, claims routing) on FastAPI and Gemini (Vertex AI), deployed on Cloud Run.",
      "Cut compliance reviews from ~3 hours to ~5 minutes, with page-level evidence citations for every decision on Arabic/English scans.",
      "Built RAG search over 10,000+ records with pgvector and FAISS at sub-2-second latency, with multi-tenant PostgreSQL isolation.",
    ],
    chips: [{ label: "Procurement Platform Case Study", href: "/work/veloq-procurement" }],
  },
  {
    company: "Namal University",
    logoSrc: "/logos/namal.png",
    logoBg: "#ffffff",
    role: "Research Assistant, Deep Learning & Computer Vision",
    date: "Jul 2024 – Jun 2025",
    type: "Research",
    location: "Mianwali, Pakistan",
    intro:
      "Conducted applied deep learning and computer vision research resulting in two peer-reviewed publications in Scientific Reports (Nature Portfolio).",
    bullets: [
      "Optimizing Imbalanced Learning with Genetic Algorithm, Scientific Reports, 2025: +8–12% accuracy vs SMOTE, ADASYN, and GANs.",
      "Scene Flow Based Deep Network for Hand Reconstruction Using Depth Images, Scientific Reports, 2025.",
    ],
    chips: [{ label: "View Research & Publications", href: "/research" }],
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: "sr-ga",
    rank: "Nature",
    event: "Scientific Reports · 2025",
    title: "Optimizing Imbalanced Learning with Genetic Algorithm",
    description:
      "Peer-reviewed paper demonstrating +8–12% accuracy improvements over SMOTE, ADASYN, and GAN baselines on imbalanced datasets.",
    venue: "Nature Portfolio · 2025",
    tint: "var(--tint-blue)",
    badgeColor: "#2f55f4",
    cover: "/covers/research-ga.jpg",
    url: "https://www.nature.com/articles/s41598-025-09424-x",
    linkLabel: "Read Paper",
    category: "Publications",
    details:
      "Published in Scientific Reports (Nature Portfolio), 2025. Formulated a genetic-algorithm optimization pipeline for class-imbalanced machine learning benchmarks, outperforming SMOTE, ADASYN, and GAN-based oversampling by +8–12% accuracy.",
  },
  {
    id: "sr-hand",
    rank: "Nature",
    event: "Scientific Reports · 2025",
    title: "Scene Flow Based Deep Network for Hand Reconstruction",
    description:
      "Deep learning architecture leveraging scene flow and depth images for accurate 3D hand reconstruction.",
    venue: "Nature Portfolio · 2025",
    tint: "var(--tint-green)",
    badgeColor: "#128a49",
    cover: "/covers/research-hand.jpg",
    url: "https://www.nature.com/articles/s41598-025-16821-9",
    linkLabel: "Read Paper",
    category: "Publications",
    details:
      "Published in Scientific Reports (Nature Portfolio), 2025. Designed a scene-flow-driven deep neural network for 3D hand pose and surface reconstruction directly from depth-image sequences.",
  },
  {
    id: "psifi",
    rank: "2nd",
    event: "PSIFI XVI AI Nexus · LUMS",
    title: "2nd Place of 50+ Teams",
    description:
      "Finished 2nd overall among 50+ competing teams at Pakistan's premier university AI competition hosted by LUMS.",
    venue: "LUMS, Lahore · 2025",
    tint: "var(--tint-sky)",
    badgeColor: "#0284c7",
    cover: "/covers/award-psifi.jpg",
    category: "Honors & Service",
    details:
      "Competed against 50+ teams nationwide at PSIFI XVI AI Nexus at Lahore University of Management Sciences (LUMS) in 2025, earning 2nd place overall.",
  },
  {
    id: "ieee",
    rank: "Reviewer",
    event: "IEEE Access",
    title: "Peer Reviewer — AI, ML & Computer Vision",
    description:
      "Invited peer reviewer evaluating submitted research manuscripts in Artificial Intelligence, Machine Learning, and Computer Vision.",
    venue: "IEEE Access · Ongoing",
    tint: "var(--tint-sage)",
    badgeColor: "#15803d",
    cover: "/covers/review-ieee.jpg",
    category: "Honors & Service",
    details:
      "Serve as an academic peer reviewer for IEEE Access, assessing methodology, experimental rigor, and reproducibility for submissions in AI, Machine Learning, and Computer Vision.",
  },
];

export const SPECIALIZATIONS = [
  {
    issuer: "Agentic AI Architecture",
    title: "Production Multi-Agent Systems & Deterministic Guardrails",
    date: "LangGraph · LangChain · Function Calling · Langfuse",
    badge: "AI",
  },
  {
    issuer: "Voice & Telephony AI",
    title: "Real-Time Arabic/English Voice Agents & Telephony Bridging",
    date: "Gemini Live · Azure Realtime · Cisco/Asterisk · WebSockets",
    badge: "VA",
  },
  {
    issuer: "Document Intelligence",
    title: "Bilingual OCR, Bounding-Box Grounding & Auditable RAG",
    date: "Azure Document Intelligence · Google Document AI · pgvector · FAISS",
    badge: "DI",
  },
];

export const TECH_STACK = [
  { name: "LangGraph", mark: "LG", bg: "#e8edff", fg: "#2f55f4" },
  { name: "LangChain", mark: "LC", bg: "#e4f2eb", fg: "#128a49" },
  { name: "Gemini / Vertex", mark: "GV", bg: "#e5efff", fg: "#2563eb" },
  { name: "Gemini Live", mark: "GL", bg: "#f0e7ff", fg: "#7c3aed" },
  { name: "Azure OpenAI", mark: "AZ", bg: "#e0f2fe", fg: "#0284c7" },
  { name: "Langfuse", mark: "LF", bg: "#fef3c7", fg: "#b45309" },
  { name: "Python", mark: "Py", bg: "#e6f0ff", fg: "#1d4ed8" },
  { name: "TypeScript", mark: "TS", bg: "#dbeafe", fg: "#1e40af" },
  { name: "FastAPI", mark: "FA", bg: "#dff7ef", fg: "#047857" },
  { name: "Node.js", mark: "JS", bg: "#e6f4ea", fg: "#15803d" },
  { name: "PostgreSQL", mark: "PG", bg: "#e8eefc", fg: "#336791" },
  { name: "pgvector", mark: "PV", bg: "#ede9fe", fg: "#6d28d9" },
  { name: "React", mark: "Re", bg: "#e0f7fa", fg: "#0891b2" },
  { name: "Angular", mark: "Ng", bg: "#fee2e2", fg: "#dc2626" },
  { name: "FAISS", mark: "FS", bg: "#f3e8ff", fg: "#7e22ce" },
  { name: "Docker", mark: "Dk", bg: "#e0f2fe", fg: "#0369a1" },
  { name: "Google Cloud", mark: "GC", bg: "#e8f0fe", fg: "#1a73e8" },
  { name: "Azure", mark: "Az", bg: "#e3f2fd", fg: "#0078d4" },
];

export const OTHER_SYSTEMS = [
  {
    name: "Ports-and-Adapters Cloud Layer",
    desc: "Hexagonal architecture switching LLM, OCR, storage, translation, and vector search between GCP and Azure via one config setting.",
    tag: "Hexagonal · Cloud",
  },
  {
    name: "Multi-Tenant Security & Gating",
    desc: "Shared enterprise platform services covering tenant data scoping, malware-scan gating, Langfuse tracing, and 250+ automated tests.",
    tag: "ISO 42001 · Security",
  },
  {
    name: "Hybrid Bilingual RAG Engine",
    desc: "Sub-2-second semantic and lexical search across 10,000+ Arabic and English enterprise documents using pgvector and FAISS.",
    tag: "RAG · pgvector",
  },
  {
    name: "SpreeSuite Billing Core",
    desc: "15+ MySQL schemas and 7 Node.js/TypeScript API modules powering rule-based pricing, meter rating, and 99.9% uptime bill runs.",
    tag: "SaaS · Backend",
  },
];
