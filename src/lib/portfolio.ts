/**
 * Portfolio content model + browser persistence.
 *
 * PLACEHOLDER CONTENT: every default entry below is a placeholder.
 * Replace the strings with Vedang's real content, or edit/delete them
 * live in the UI (changes are stored in the visitor's localStorage).
 */

export type SectionKey = "projects" | "skills" | "achievements" | "certificates" | "notes" | "blog";

export type ProjectCategoryKey = "swe" | "fde" | "rag" | "fun";

export interface ProjectCategoryMeta {
  key: ProjectCategoryKey;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  blurb: string;
  accent: "lime" | "purple";
}

export const PROJECT_CATEGORY_ORDER: ProjectCategoryKey[] = ["swe", "fde", "rag", "fun"];

export const PROJECT_CATEGORIES: Record<ProjectCategoryKey, ProjectCategoryMeta> = {
  swe: {
    key: "swe",
    code: "01",
    shortLabel: "SWE",
    title: "SWE Stack",
    subtitle: "Software Engineer Stack",
    blurb:
      "End-to-end engineering builds — architecture, APIs, testing, CI/CD, and production deployment.",
    accent: "lime",
  },
  fde: {
    key: "fde",
    code: "02",
    shortLabel: "FDE",
    title: "FDE Stack",
    subtitle: "Forward Deployed Engineer Stack",
    blurb:
      "Applied enterprise AI systems embedded in operational workflows — customer ops, CRM, document pipelines, and incident response.",
    accent: "purple",
  },
  rag: {
    key: "rag",
    code: "03",
    shortLabel: "RAG",
    title: "RAG Stack",
    subtitle: "Retrieval-Augmented Generation Stack",
    blurb:
      "Citation-grounded retrieval systems, page-aware document ingestion, dual-stage evals, and adversarial RAG stress testing.",
    accent: "lime",
  },
  fun: {
    key: "fun",
    code: "04",
    shortLabel: "FUN",
    title: "Project for Fun",
    subtitle: "Experiments & Foundation Builds",
    blurb:
      "Standalone tools, infra prototypes, agent sandboxes, FinOps utilities, and foundational ML lab builds.",
    accent: "purple",
  },
};

export interface PortfolioItem {
  id: string;
  title: string;
  /** Short kicker: tech stack, issuer, date, tag... */
  meta: string;
  description: string;
  /** Optional segregated track when section === "projects". */
  category?: ProjectCategoryKey;
  /** Optional flag to pin/feature this entry inside Home section previews. */
  pinned?: boolean;
  /** Optional external link (repo, article, credential). */
  url?: string;
  /** Optional attached file (e.g. for certificates). */
  attachment?: {
    name: string;
    dataUrl: string;
    size: number;
  };
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

/* ---------------------------------------------------------------- profile */

// PLACEHOLDER: replace with real personal details.
export const PROFILE = {
  name: "Vedang Tiwari",
  siteName: "VedangTiwari.dev",
  role: "AI/ML Engineer",
  headline: "Building AI-native systems that ship.",
  degree: "B.Tech Computer Science (AIML) · 4th year",
  location: "India",
  email: "vedangt027@gmail.com",
  about: [
    "I'm a final-year B.Tech Computer Science student specialising in Artificial Intelligence and Machine Learning. I work at the seam between research and production: turning models into products that people actually use.",
    "My focus areas are applied machine learning, data science, AI engineering and forward-deployed engineering — sitting close to users, shipping fast, and instrumenting everything. I care about evaluation, latency, and cost as much as accuracy.",
    "Outside of coursework I build side projects end to end: data pipelines, fine-tunes, retrieval systems, agent loops, and the frontends that make them legible.",
  ],
  // PLACEHOLDER: drop your CV at public/cv/vedang-tiwari-cv.pdf
  // PLACEHOLDER: the date you started coding. Years of work are computed
  // from this, so the About section ages itself with no manual edits.
  codingSince: "2021-08-01",
  focus: "AI/ML",
  cvUrl: "/cv/vedang-tiwari-cv.pdf",
  cvFileName: "vedang-tiwari-cv.pdf",
};

export const SOCIALS: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "in/vedang-tiwari",
    href: "https://www.linkedin.com/in/vedang-tiwari-39b035296/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BxiIxd0%2BTQ3y%2BU3BYDnUaOA%3D%3D",
  },
  { label: "Instagram", handle: "@iblamevedang", href: "https://www.instagram.com/iblamevedang/" },
  { label: "Gmail", handle: "vedangt027@gmail.com", href: "mailto:vedangt027@gmail.com" },
  { label: "GitHub", handle: "@Vedang-tiwari", href: "https://github.com/Vedang-tiwari" },
  { label: "LeetCode", handle: "@VEDANG-TIWARI", href: "https://leetcode.com/u/VEDANG-TIWARI/" },
  { label: "Kaggle", handle: "@vedang01tiwari", href: "https://www.kaggle.com/vedang01tiwari" },
];

/* --------------------------------------------------------------- sections */

export interface SectionMeta {
  key: SectionKey;
  path: string;
  label: string;
  title: string;
  blurb: string;
  itemNoun: string;
  metaLabel: string;
}

export const SECTIONS: Record<SectionKey, SectionMeta> = {
  projects: {
    key: "projects",
    path: "/projects",
    label: "Projects",
    title: "Projects",
    blurb: "Applied ML and AI-native builds — from data pipeline to deployed interface.",
    itemNoun: "project",
    metaLabel: "Stack",
  },
  skills: {
    key: "skills",
    path: "/skills",
    label: "Skills",
    title: "Skills & stack",
    blurb: "The tools I reach for across modelling, data and delivery.",
    itemNoun: "skill",
    metaLabel: "Level",
  },
  achievements: {
    key: "achievements",
    path: "/achievements",
    label: "Achievements",
    title: "Achievements",
    blurb: "Competitions, ranks, and things I was recognised for.",
    itemNoun: "achievement",
    metaLabel: "Year",
  },
  certificates: {
    key: "certificates",
    path: "/certificates",
    label: "Certificates",
    title: "Certificates",
    blurb: "Verified coursework and credentials.",
    itemNoun: "certificate",
    metaLabel: "Issuer",
  },
  notes: {
    key: "notes",
    path: "/notes",
    label: "Notes",
    title: "Notes",
    blurb: "Study notes and distilled references I keep coming back to.",
    itemNoun: "note",
    metaLabel: "Topic",
  },
  blog: {
    key: "blog",
    path: "/blog",
    label: "Blog",
    title: "Blog",
    blurb: "Longer writing on models, evaluation and engineering practice.",
    itemNoun: "post",
    metaLabel: "Date",
  },
};

export const SECTION_ORDER: SectionKey[] = [
  "projects",
  "skills",
  "achievements",
  "certificates",
  "notes",
  "blog",
];

/* ------------------------------------------------------- placeholder data */

export const DEFAULT_ITEMS: Record<SectionKey, PortfolioItem[]> = {
  projects: [
    {
      id: "p1",
      title: "Retrieval agent for lecture archives",
      meta: "Python · FastAPI · pgvector · LangGraph",
      description:
        "PLACEHOLDER — Hybrid BM25 + dense retrieval over 400 hours of transcribed lectures, with a tool-using agent loop and an eval harness scoring groundedness.",
      url: "https://github.com/",
    },
    {
      id: "p2",
      title: "On-device defect classifier",
      meta: "PyTorch · ONNX · Quantisation",
      description:
        "PLACEHOLDER — Fine-tuned vision backbone distilled to 4MB and quantised to int8 for edge inference at 30 FPS on a Raspberry Pi.",
      url: "https://github.com/",
    },
    {
      id: "p3",
      title: "Forecasting pipeline for demand data",
      meta: "Polars · Prefect · LightGBM",
      description:
        "PLACEHOLDER — Feature store plus backtesting framework with walk-forward validation; beat the seasonal-naive baseline by 18% MAPE.",
      url: "https://github.com/",
    },
  ],
  skills: [
    {
      id: "s1",
      title: "Machine learning",
      meta: "Core",
      description:
        "PLACEHOLDER — PyTorch, scikit-learn, transformers, fine-tuning (LoRA/QLoRA), distillation, evaluation design.",
    },
    {
      id: "s2",
      title: "Data engineering",
      meta: "Strong",
      description:
        "PLACEHOLDER — SQL, Polars/pandas, dbt, Airflow/Prefect, Postgres, vector stores, streaming basics.",
    },
    {
      id: "s3",
      title: "AI engineering",
      meta: "Core",
      description:
        "PLACEHOLDER — RAG systems, agent loops, structured output, prompt + context engineering, latency and cost budgeting.",
    },
    {
      id: "s4",
      title: "Production & delivery",
      meta: "Working",
      description:
        "PLACEHOLDER — FastAPI, Docker, CI/CD, observability, TypeScript/React frontends for model-facing tools.",
    },
  ],
  achievements: [
    {
      id: "a1",
      title: "Top 3% — Kaggle tabular playground",
      meta: "2025",
      description:
        "PLACEHOLDER — Ensembled gradient boosting with target-encoded features and careful leakage control.",
    },
    {
      id: "a2",
      title: "National hackathon finalist",
      meta: "2024",
      description:
        "PLACEHOLDER — Built a multimodal accessibility assistant in 36 hours; placed 4th of 210 teams.",
    },
    {
      id: "a3",
      title: "Departmental research assistantship",
      meta: "2024",
      description:
        "PLACEHOLDER — Worked on efficient inference for small language models under faculty supervision.",
    },
  ],
  certificates: [
    {
      id: "c1",
      title: "Deep Learning Specialization",
      meta: "DeepLearning.AI",
      description: "PLACEHOLDER — Five-course sequence covering CNNs, sequence models and tuning.",
      url: "https://coursera.org/",
    },
    {
      id: "c2",
      title: "Machine Learning Engineering for Production",
      meta: "DeepLearning.AI",
      description: "PLACEHOLDER — MLOps lifecycle, data-centric AI, deployment and monitoring.",
      url: "https://coursera.org/",
    },
    {
      id: "c3",
      title: "Cloud Practitioner",
      meta: "AWS",
      description:
        "PLACEHOLDER — Core cloud services, pricing models and shared-responsibility security.",
      url: "https://aws.amazon.com/",
    },
  ],
  notes: [
    {
      id: "n1",
      title: "Transformer internals, from scratch",
      meta: "Deep learning",
      description:
        "PLACEHOLDER — Attention derivations, KV caching, positional schemes, and where the FLOPs actually go.",
    },
    {
      id: "n2",
      title: "Probability & statistics refresher",
      meta: "Maths",
      description:
        "PLACEHOLDER — Estimators, confidence intervals, hypothesis testing and common experiment-design traps.",
    },
    {
      id: "n3",
      title: "System design for ML services",
      meta: "Systems",
      description:
        "PLACEHOLDER — Batching, queues, caching layers, and failure modes of model-serving endpoints.",
    },
  ],
  blog: [
    {
      id: "b1",
      title: "Evals are the product",
      meta: "Mar 2026",
      description:
        "PLACEHOLDER — Why a scrappy eval suite beats prompt tinkering, and how to build one in an afternoon.",
      url: "https://example.com/",
    },
    {
      id: "b2",
      title: "Forward-deployed engineering, as a student",
      meta: "Jan 2026",
      description:
        "PLACEHOLDER — Lessons from sitting with users while shipping an internal AI tool.",
      url: "https://example.com/",
    },
    {
      id: "b3",
      title: "Small models, big wins",
      meta: "Nov 2025",
      description:
        "PLACEHOLDER — When distillation and quantisation beat calling a frontier model on every request.",
      url: "https://example.com/",
    },
  ],
};

/* ------------------------------------------------------------- resume text */

// PLACEHOLDER: replace with the real resume content shown after registration.
export const RESUME = {
  summary:
    "Final-year B.Tech CSE (AIML) student focused on applied machine learning and AI engineering. Comfortable owning a problem from data collection through deployment and evaluation.",
  experience: [
    {
      role: "AI Engineering Intern",
      org: "PLACEHOLDER Company",
      period: "2025 — 2026",
      points: [
        "Shipped a retrieval-augmented assistant used by an internal support team.",
        "Cut median response latency 62% with caching and smaller routed models.",
        "Built the eval harness that gated every prompt and model change.",
      ],
    },
    {
      role: "Machine Learning Intern",
      org: "PLACEHOLDER Lab",
      period: "2024 — 2025",
      points: [
        "Trained and benchmarked vision models for a defect-detection dataset.",
        "Automated dataset curation, removing ~11% mislabeled samples.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech, Computer Science (AI & ML)",
      org: "PLACEHOLDER University",
      period: "2022 — 2026",
      points: ["Coursework in ML, deep learning, data mining, distributed systems."],
    },
  ],
};

/* ----------------------------------------------------------- localStorage */

const PREFIX = "vt-portfolio:";

export function storageKey(section: SectionKey) {
  return `${PREFIX}${section}`;
}

/** Fired in-tab whenever any section collection changes. */
export const COLLECTION_CHANGE_EVENT = "vt-collection-change";

/** Read a section's current items (owner edits first, defaults otherwise). */
export function readCollection(section: SectionKey): PortfolioItem[] {
  if (typeof window === "undefined") return DEFAULT_ITEMS[section];
  try {
    const raw = window.localStorage.getItem(storageKey(section));
    if (raw) {
      const parsed = JSON.parse(raw) as PortfolioItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* fall through to defaults */
  }
  return DEFAULT_ITEMS[section];
}

export const REGISTRATION_KEY = `${PREFIX}registration`;

export interface Registration {
  name: string;
  email: string;
  purpose: string;
  registeredAt: string;
}

export function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Selects entries for a Home section preview:
 * - No pinned items -> falls back to the first `baseLimit` items.
 * - With pinned items -> shows all pinned items first, filling remaining slots up to `baseLimit`.
 */
export function selectHomeSectionItems(
  items: readonly PortfolioItem[],
  baseLimit = 3,
): PortfolioItem[] {
  const pinned = items.filter((item) => Boolean(item.pinned));
  if (pinned.length === 0) return items.slice(0, baseLimit);
  if (pinned.length >= baseLimit) return pinned;
  const unpinned = items.filter((item) => !item.pinned);
  return [...pinned, ...unpinned.slice(0, baseLimit - pinned.length)];
}

/**
 * Returns a copy of `items` with pinned entries ordered first while preserving relative order.
 */
export function sortWithPinnedFirst(items: readonly PortfolioItem[]): PortfolioItem[] {
  const pinned = items.filter((item) => Boolean(item.pinned));
  if (pinned.length === 0) return [...items];
  const unpinned = items.filter((item) => !item.pinned);
  return [...pinned, ...unpinned];
}

const VALID_PROJECT_CATEGORIES = new Set<ProjectCategoryKey>(PROJECT_CATEGORY_ORDER);

/**
 * Resolves a project's segregated stack folder ("swe" | "fde" | "rag" | "fun").
 * Honors explicit `item.category` first and falls back deterministically by title
 * for legacy/cached items so existing browsers segregate properly immediately.
 */
export function resolveProjectCategory(item: PortfolioItem): ProjectCategoryKey {
  if (item.category && VALID_PROJECT_CATEGORIES.has(item.category)) {
    return item.category;
  }

  const titleLower = item.title.toLowerCase();
  if (titleLower.includes("reconcile")) {
    return "swe";
  }
  if (
    titleLower.includes("customer operation") ||
    titleLower.includes("sales intelligence") ||
    titleLower.includes("crm copilot") ||
    titleLower.includes("ai document processing") ||
    (titleLower.includes("incident") && titleLower.includes("root-cause"))
  ) {
    return "fde";
  }
  if (
    titleLower.includes("rag with citations") ||
    titleLower.includes("break rag") ||
    titleLower.includes("citation rag")
  ) {
    return "rag";
  }

  return "fun";
}

/**
 * Groups project items into the 4 segregated sections in fixed stack order
 * with pinned entries prioritized inside each group.
 */
export function groupProjectsByCategory(
  items: readonly PortfolioItem[],
): Array<{ meta: ProjectCategoryMeta; items: PortfolioItem[] }> {
  const buckets: Record<ProjectCategoryKey, PortfolioItem[]> = {
    swe: [],
    fde: [],
    rag: [],
    fun: [],
  };

  for (const item of items) {
    buckets[resolveProjectCategory(item)].push(item);
  }

  return PROJECT_CATEGORY_ORDER.map((key) => ({
    meta: PROJECT_CATEGORIES[key],
    items: sortWithPinnedFirst(buckets[key]),
  }));
}

const PROJECT_ARCHITECTURE_RULES: ReadonlyArray<{
  match: (titleLower: string, descLower: string, metaLower: string) => boolean;
  stages: readonly [string, string, string];
}> = [
  {
    match: (title) => title.includes("customer operation"),
    stages: ["TICKET + RAG INGEST", "DRAFT + TEAM ROUTER", "HITL OPS ANALYTICS"],
  },
  {
    match: (title) => title.includes("reconcile"),
    stages: ["DOCS + ENTITY LINK", "ML ANOMALY + RULES", "HITL RECONCILE LOG"],
  },
  {
    match: (title) => title.includes("document processing decision engine"),
    stages: ["TESSERACT + DEDUP", "CELERY RULE ENGINE", "HITL REVIEW QUEUE"],
  },
  {
    match: (title) => title.includes("document decision engine"),
    stages: ["OCR + ML CLASSIFY", "LLM + RULES ENGINE", "HITL AUDIT LOG"],
  },
  {
    match: (title) => title.includes("sales intelligence") || title.includes("crm copilot"),
    stages: ["CRM + DOC INGEST", "RISK + CONTEXT LLM", "GATED CRM ACTIONS"],
  },
  {
    match: (title) => title.includes("incident") && title.includes("root-cause"),
    stages: ["OTEL LOGS + EVENTS", "INCIDENT CORRELATE", "ROOT-CAUSE + FIX"],
  },
  {
    match: (title) => title.includes("rag with citations"),
    stages: ["QDRANT + BM25", "CITED GROUNDING", "DUAL-STAGE EVALS"],
  },
  {
    match: (title) => title.includes("agent mesh"),
    stages: ["MCP + A2A ROUTER", "LANGGRAPH AGENTS", "REDIS + OTEL"],
  },
  {
    match: (title) => title.includes("break rag"),
    stages: ["RAG ADAPTERS", "ADVERSARIAL PROBE", "GROUNDING REPORTS"],
  },
  {
    match: (title) => title.includes("deploy core"),
    stages: ["TYPER CLI / API", "DOCKER + JAEGER", "AUTO ROLLBACK"],
  },
  {
    match: (title) => title.includes("chaos probe"),
    stages: ["DOCKER + NETEM", "FAULT GUARDRAILS", "RESILIENCE SCORE"],
  },
  {
    match: (title) => title.includes("citation rag"),
    stages: ["DOC + DEDUP API", "PAGE-LEVEL CHUNKS", "CITATION METADATA"],
  },
  {
    match: (title) => title.includes("job scout"),
    stages: ["JOB DISCOVERY API", "RESUME TAILORING", "PLAYWRIGHT + MCP"],
  },
  {
    match: (title) => title.includes("cost guard"),
    stages: ["COMPLEXITY ROUTER", "PGVECTOR CACHE", "BUDGET + FALLBACK"],
  },
  {
    match: (title) => title.includes("sequence"),
    stages: ["SEQUENCE INPUT", "RNN / LSTM / GRU", "STREAMLIT LAB"],
  },
  {
    match: (title) => title.includes("caption"),
    stages: ["CNN ENCODER", "LSTM DECODER", "BLEU EVAL"],
  },
  {
    match: (title) => title.includes("attention"),
    stages: ["QUERY · KEY^T", "SOFTMAX WEIGHTS", "CONTEXT VECTOR"],
  },
  {
    match: (_title, desc, meta) =>
      desc.includes("rag") || meta.includes("qdrant") || meta.includes("pgvector"),
    stages: ["DOC INGEST", "HYBRID RETRIEVAL", "GROUNDED OUTPUT"],
  },
  {
    match: (_title, desc, meta) =>
      desc.includes("agent") || meta.includes("langgraph") || meta.includes("mcp"),
    stages: ["TOOL / MCP INPUT", "AGENT ORCHESTRATOR", "VERIFIED ACTION"],
  },
];

/**
 * Derives a deterministic 3-stage architecture breakdown from a project's
 * title, description, and declared stack without inventing metrics.
 */
export function getProjectArchitectureStages(
  item: PortfolioItem,
): readonly [string, string, string] {
  const titleLower = item.title.toLowerCase();
  const descLower = item.description.toLowerCase();
  const metaLower = item.meta.toLowerCase();

  for (const rule of PROJECT_ARCHITECTURE_RULES) {
    if (rule.match(titleLower, descLower, metaLower)) {
      return rule.stages;
    }
  }

  return ["DATA INGEST", "MODEL PIPELINE", "RUNTIME OUTPUT"];
}

export interface FullPortfolioData {
  projects: PortfolioItem[];
  skills: PortfolioItem[];
  achievements: PortfolioItem[];
  certificates: PortfolioItem[];
  notes: PortfolioItem[];
  blog: PortfolioItem[];
  about?: string[] | null;
  socials?: SocialLink[] | null;
}

export type PortfolioScopeKey = SectionKey | "about" | "socials";

export interface SavePortfolioResult {
  ok: boolean;
  localSaved: boolean;
  remotePersisted: boolean;
  error?: string;
}

export interface PortfolioSyncSummary {
  hasPending: boolean;
  pendingScopes: PortfolioScopeKey[];
  lastError?: string;
}

interface ScopeSyncRecord {
  localHash: string;
  baseRemoteHash: string | null;
  pendingRemote: boolean;
  remotePersisted: boolean;
  error?: string;
  updatedAt: number;
  confirmedAt?: number;
}

interface PortfolioSyncState {
  lastRemoteHashes: Partial<Record<PortfolioScopeKey, string>>;
  scopes: Partial<Record<PortfolioScopeKey, ScopeSyncRecord>>;
}

export const PORTFOLIO_SYNC_KEY = "vt-portfolio:sync-meta";
export const PORTFOLIO_SYNC_EVENT = "vt-portfolio-sync";

const OWNER_CONTENT_STORAGE_KEY = "vt-portfolio:owner-content";
const REMOTE_PROPAGATION_WINDOW_MS = 5 * 60 * 1000;

let inMemoryCache: FullPortfolioData | null = null;
let inFlightFetch: Promise<FullPortfolioData | null> | null = null;
let saveQueue: Promise<SavePortfolioResult> = Promise.resolve({
  ok: true,
  localSaved: true,
  remotePersisted: true,
});
let localMutationEpoch = 0;

/**
 * Deterministic fast hash for comparing portfolio snapshots without storing large duplicates.
 */
export function fingerprintPortfolioValue(value: unknown): string {
  if (value === undefined) return "undefined";
  const json = JSON.stringify(value) ?? "null";
  let h1 = 0x811c9dc5;
  let h2 = 5381;
  for (let i = 0; i < json.length; i += 1) {
    const code = json.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 = Math.imul(h2, 33) ^ code;
  }
  return `${json.length}:${(h1 >>> 0).toString(16)}:${(h2 >>> 0).toString(16)}`;
}

function readSyncState(): PortfolioSyncState {
  if (typeof window === "undefined") {
    return { lastRemoteHashes: {}, scopes: {} };
  }
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_SYNC_KEY);
    if (!raw) return { lastRemoteHashes: {}, scopes: {} };
    const parsed = JSON.parse(raw) as Partial<PortfolioSyncState>;
    return {
      lastRemoteHashes:
        parsed && typeof parsed.lastRemoteHashes === "object" && parsed.lastRemoteHashes
          ? parsed.lastRemoteHashes
          : {},
      scopes: parsed && typeof parsed.scopes === "object" && parsed.scopes ? parsed.scopes : {},
    };
  } catch {
    return { lastRemoteHashes: {}, scopes: {} };
  }
}

function writeSyncState(state: PortfolioSyncState, emit = false): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PORTFOLIO_SYNC_KEY, JSON.stringify(state));
  } catch {
    /* ignore storage quota failure here; collection write reports it */
  }
  if (emit) {
    window.dispatchEvent(new Event(PORTFOLIO_SYNC_EVENT));
  }
}

function readStoredOwnerFields(): {
  hasRecord: boolean;
  about: string[] | null;
  socials: SocialLink[] | null;
} {
  if (typeof window === "undefined") {
    return { hasRecord: false, about: null, socials: null };
  }
  try {
    const raw = window.localStorage.getItem(OWNER_CONTENT_STORAGE_KEY);
    if (!raw) return { hasRecord: false, about: null, socials: null };
    const parsed = JSON.parse(raw) as {
      about?: unknown;
      socials?: unknown;
    } | null;
    if (!parsed || typeof parsed !== "object") {
      return { hasRecord: false, about: null, socials: null };
    }
    return {
      hasRecord: true,
      about: Array.isArray(parsed.about) ? (parsed.about as string[]) : null,
      socials: Array.isArray(parsed.socials) ? (parsed.socials as SocialLink[]) : null,
    };
  } catch {
    return { hasRecord: false, about: null, socials: null };
  }
}

function hasStoredSection(section: SectionKey): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(storageKey(section)) !== null;
  } catch {
    return false;
  }
}

function buildPortfolioPayload(partial: Partial<FullPortfolioData>): FullPortfolioData {
  const ownerStored = readStoredOwnerFields();
  const base: FullPortfolioData = {
    projects:
      partial.projects !== undefined
        ? partial.projects
        : hasStoredSection("projects")
          ? readCollection("projects")
          : (inMemoryCache?.projects ?? readCollection("projects")),
    skills:
      partial.skills !== undefined
        ? partial.skills
        : hasStoredSection("skills")
          ? readCollection("skills")
          : (inMemoryCache?.skills ?? readCollection("skills")),
    achievements:
      partial.achievements !== undefined
        ? partial.achievements
        : hasStoredSection("achievements")
          ? readCollection("achievements")
          : (inMemoryCache?.achievements ?? readCollection("achievements")),
    certificates:
      partial.certificates !== undefined
        ? partial.certificates
        : hasStoredSection("certificates")
          ? readCollection("certificates")
          : (inMemoryCache?.certificates ?? readCollection("certificates")),
    notes:
      partial.notes !== undefined
        ? partial.notes
        : hasStoredSection("notes")
          ? readCollection("notes")
          : (inMemoryCache?.notes ?? readCollection("notes")),
    blog:
      partial.blog !== undefined
        ? partial.blog
        : hasStoredSection("blog")
          ? readCollection("blog")
          : (inMemoryCache?.blog ?? readCollection("blog")),
    about:
      "about" in partial && partial.about !== undefined
        ? partial.about
        : ownerStored.about !== null
          ? ownerStored.about
          : (inMemoryCache?.about ?? null),
    socials:
      "socials" in partial && partial.socials !== undefined
        ? partial.socials
        : ownerStored.socials !== null
          ? ownerStored.socials
          : (inMemoryCache?.socials ?? null),
  };
  return base;
}

function recordPendingMutations(partial: Partial<FullPortfolioData>): Record<string, string> {
  localMutationEpoch += 1;
  const hashes: Record<string, string> = {};
  const state = readSyncState();
  const now = Date.now();
  const allScopes: PortfolioScopeKey[] = [...SECTION_ORDER, "about", "socials"];

  for (const scope of allScopes) {
    if (!(scope in partial) || partial[scope] === undefined) continue;
    const localHash = fingerprintPortfolioValue(partial[scope]);
    hashes[scope] = localHash;
    const existing = state.scopes[scope];
    state.scopes[scope] = {
      localHash,
      baseRemoteHash: existing ? existing.baseRemoteHash : (state.lastRemoteHashes[scope] ?? null),
      pendingRemote: true,
      remotePersisted: false,
      updatedAt: now,
    };
  }

  writeSyncState(state, true);
  return hashes;
}

function finalizeRemoteSyncResult(
  sentHashes: Record<string, string>,
  remotePersisted: boolean,
  error?: string,
): void {
  const state = readSyncState();
  const now = Date.now();
  let changed = false;

  for (const [scopeKey, sentHash] of Object.entries(sentHashes)) {
    const scope = scopeKey as PortfolioScopeKey;
    const rec = state.scopes[scope];
    if (!rec || rec.localHash !== sentHash) continue;
    if (remotePersisted) {
      state.scopes[scope] = {
        localHash: rec.localHash,
        baseRemoteHash: rec.baseRemoteHash,
        pendingRemote: false,
        remotePersisted: true,
        updatedAt: rec.updatedAt,
        confirmedAt: now,
      };
    } else {
      state.scopes[scope] = {
        localHash: rec.localHash,
        baseRemoteHash: rec.baseRemoteHash,
        pendingRemote: true,
        remotePersisted: false,
        updatedAt: rec.updatedAt,
        ...(error ? { error } : {}),
        ...(rec.confirmedAt !== undefined ? { confirmedAt: rec.confirmedAt } : {}),
      };
    }
    changed = true;
  }

  if (changed) {
    writeSyncState(state, true);
  }
}

/**
 * Clears local sync tracking for a scope (used when resetting back to remote defaults).
 */
export function clearPortfolioSyncScope(scope: PortfolioScopeKey): void {
  const state = readSyncState();
  if (state.scopes[scope]) {
    delete state.scopes[scope];
    writeSyncState(state, true);
  }
}

/**
 * Returns whether any local edits still have not persisted remotely.
 */
export function getPortfolioSyncSummary(): PortfolioSyncSummary {
  const state = readSyncState();
  const pendingScopes: PortfolioScopeKey[] = [];
  let lastError: string | undefined;

  for (const [scope, rec] of Object.entries(state.scopes)) {
    if (rec?.pendingRemote) {
      pendingScopes.push(scope as PortfolioScopeKey);
      if (rec.error) lastError = rec.error;
    }
  }

  return {
    hasPending: pendingScopes.length > 0,
    pendingScopes,
    ...(lastError ? { lastError } : {}),
  };
}

/**
 * Determines whether incoming remote data should overwrite current browser state for a scope.
 * Protects un-synced or newly committed local edits from being wiped by stale server snapshots.
 */
export function shouldAcceptRemoteScope<K extends PortfolioScopeKey>(
  scope: K,
  remoteValue: FullPortfolioData[K] | undefined,
  currentLocalValue: FullPortfolioData[K],
  hasLocalRecord = true,
): boolean {
  if (remoteValue === undefined) return false;

  const remoteHash = fingerprintPortfolioValue(remoteValue);
  const localHashNow = fingerprintPortfolioValue(currentLocalValue);
  const state = readSyncState();
  const prevRemoteHash = state.lastRemoteHashes[scope];
  let stateChanged = prevRemoteHash !== remoteHash;
  let emitEvent = false;
  state.lastRemoteHashes[scope] = remoteHash;

  const rec = state.scopes[scope];
  if (!rec) {
    if (stateChanged) writeSyncState(state, false);
    return true;
  }

  if (remoteHash === rec.localHash) {
    delete state.scopes[scope];
    writeSyncState(state, true);
    return true;
  }

  if (!hasLocalRecord || localHashNow !== rec.localHash) {
    delete state.scopes[scope];
    writeSyncState(state, true);
    return true;
  }

  if (rec.pendingRemote) {
    if (stateChanged) writeSyncState(state, false);
    return false;
  }

  const confirmedAge = Date.now() - (rec.confirmedAt ?? rec.updatedAt);
  if (rec.baseRemoteHash !== null && remoteHash === rec.baseRemoteHash) {
    if (confirmedAge < REMOTE_PROPAGATION_WINDOW_MS) {
      if (stateChanged) writeSyncState(state, false);
      return false;
    }
  }

  delete state.scopes[scope];
  stateChanged = true;
  emitEvent = true;
  if (stateChanged) writeSyncState(state, emitEvent);
  return true;
}

export async function fetchPortfolioData(): Promise<FullPortfolioData | null> {
  if (inFlightFetch) return inFlightFetch;

  const startEpoch = localMutationEpoch;
  inFlightFetch = (async () => {
    try {
      const res = await fetch("/api/portfolio", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as FullPortfolioData;
        if (localMutationEpoch === startEpoch) {
          inMemoryCache = data;
        }
        return data;
      }
    } catch {
      /* try static file fallback */
    }

    try {
      const res = await fetch("/data/portfolio.json", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as FullPortfolioData;
        if (localMutationEpoch === startEpoch) {
          inMemoryCache = data;
        }
        return data;
      }
    } catch {
      /* fallback to local defaults */
    }

    return inMemoryCache;
  })().finally(() => {
    inFlightFetch = null;
  });

  return inFlightFetch;
}

export async function savePortfolioData(
  partial: Partial<FullPortfolioData>,
): Promise<SavePortfolioResult> {
  const sentHashes = recordPendingMutations(partial);
  const immediatePayload = buildPortfolioPayload(partial);
  inMemoryCache = immediatePayload;

  let localSaved = true;
  let localError: string | undefined;

  if (typeof window !== "undefined") {
    for (const key of SECTION_ORDER) {
      if (key in partial || !hasStoredSection(key)) {
        try {
          window.localStorage.setItem(storageKey(key), JSON.stringify(immediatePayload[key]));
        } catch (err) {
          localSaved = false;
          localError =
            err instanceof Error
              ? err.message
              : "Browser storage quota exceeded; could not save locally.";
        }
      }
    }
  }

  const queued = saveQueue.then(async (): Promise<SavePortfolioResult> => {
    const payload = buildPortfolioPayload(partial);
    inMemoryCache = payload;

    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let errorMsg = `Remote save failed (${res.status}).`;
        try {
          const errBody = (await res.json()) as { error?: string; githubError?: string };
          if (errBody.githubError || errBody.error) {
            errorMsg = errBody.githubError ?? errBody.error ?? errorMsg;
          }
        } catch {
          /* ignore non-json error response */
        }
        finalizeRemoteSyncResult(sentHashes, false, errorMsg);
        const finalError = localError ?? errorMsg;
        return {
          ok: localSaved,
          localSaved,
          remotePersisted: false,
          ...(finalError ? { error: finalError } : {}),
        };
      }

      const body = (await res.json()) as {
        success?: boolean;
        remotePersisted?: boolean;
        githubError?: string;
        reason?: string;
      };
      const remotePersisted =
        body.remotePersisted !== undefined ? Boolean(body.remotePersisted) : Boolean(body.success);
      const remoteError = !remotePersisted
        ? (body.githubError ??
          (body.reason === "github-not-configured"
            ? "Server storage is read-only without GitHub token; saved in this browser only."
            : "Server could not persist remotely; saved in this browser only."))
        : undefined;

      finalizeRemoteSyncResult(sentHashes, remotePersisted, remoteError);
      const finalError = localError ?? remoteError;
      return {
        ok: localSaved || remotePersisted,
        localSaved,
        remotePersisted,
        ...(finalError ? { error: finalError } : {}),
      };
    } catch {
      const offlineMsg = "Network error reaching /api/portfolio; saved in this browser only.";
      finalizeRemoteSyncResult(sentHashes, false, offlineMsg);
      const finalError = localError ?? offlineMsg;
      return {
        ok: localSaved,
        localSaved,
        remotePersisted: false,
        ...(finalError ? { error: finalError } : {}),
      };
    }
  });

  saveQueue = queued.catch(() => ({
    ok: localSaved,
    localSaved,
    remotePersisted: false,
    ...(localError ? { error: localError } : {}),
  }));

  return queued;
}

/**
 * Re-pushes current local portfolio state to /api/portfolio when pending changes exist.
 */
export async function syncPendingPortfolioChanges(): Promise<SavePortfolioResult> {
  const summary = getPortfolioSyncSummary();
  const partial: Partial<FullPortfolioData> = {};
  const ownerStored = readStoredOwnerFields();

  for (const scope of summary.pendingScopes) {
    if (scope === "about") {
      partial.about = ownerStored.about;
    } else if (scope === "socials") {
      partial.socials = ownerStored.socials;
    } else {
      partial[scope] = readCollection(scope);
    }
  }

  return savePortfolioData(partial);
}
