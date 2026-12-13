import { FileUp, Pencil, Pin, Plus, RefreshCw, Search, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import {
  DynamicPlaceholderInput,
  DynamicPlaceholderTextarea,
} from "@/components/DynamicPlaceholderField";
import { TechTags } from "@/components/PixelPrimitives";
import { fileToStored, formatBytes } from "@/lib/owner";
import {
  getPortfolioSyncSummary,
  PORTFOLIO_SYNC_EVENT,
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_ORDER,
  resolveProjectCategory,
  SECTION_ORDER,
  SECTIONS,
  syncPendingPortfolioChanges,
  type PortfolioItem,
  type ProjectCategoryKey,
  type SavePortfolioResult,
  type SectionKey,
} from "@/lib/portfolio";
import { useCollection } from "@/lib/use-collection";

/**
 * Owner-only content manager. Hosts the Add / Edit / Delete / Restore defaults
 * controls for every section (Projects, Skills, Achievements, Certificates,
 * Notes, Blog). Visitor pages are strictly read-only.
 */
export function OwnerCollections({
  activeSection = "all",
}: {
  activeSection?: SectionKey | "all";
}) {
  const sectionsToShow = activeSection === "all" ? SECTION_ORDER : [activeSection];
  const [syncSummary, setSyncSummary] = useState(() => getPortfolioSyncSummary());
  const [syncing, setSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState("");

  useEffect(() => {
    const refreshSync = () => setSyncSummary(getPortfolioSyncSummary());
    refreshSync();
    window.addEventListener(PORTFOLIO_SYNC_EVENT, refreshSync);
    window.addEventListener("storage", refreshSync);
    return () => {
      window.removeEventListener(PORTFOLIO_SYNC_EVENT, refreshSync);
      window.removeEventListener("storage", refreshSync);
    };
  }, []);

  async function handleRetrySync() {
    if (syncing) return;
    setSyncing(true);
    setSyncFeedback("");
    try {
      const result = await syncPendingPortfolioChanges();
      setSyncSummary(getPortfolioSyncSummary());
      setSyncFeedback(
        result.remotePersisted
          ? "Pending browser edits synced to server."
          : (result.error ?? "Still stored in browser only; remote sync did not succeed."),
      );
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div>
      <div className="border-b border-[#3b3b3b] pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7ff5a]">
          CONTENT CRUD // PUBLIC COLLECTIONS
        </p>
        <h2 className="mt-2 font-display text-lg uppercase text-[#f4f4f0] sm:text-xl">
          {activeSection === "all" ? "All Sections" : SECTIONS[activeSection].title}
        </h2>
        <p className="mt-2 text-sm text-[#aaa99f]">
          Add, edit, delete, and restore entries synced to public portfolio pages.
        </p>
      </div>
      {(syncSummary.hasPending || syncFeedback) && (
        <div
          role="status"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-[#b7ff5a]/50 bg-[#101010] px-4 py-3"
        >
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs text-[#b7ff5a]">
              {syncSummary.hasPending
                ? `BROWSER-PRESERVED CHANGES (${syncSummary.pendingScopes.join(", ")})`
                : "SYNC COMPLETE"}
            </p>
            <p className="mt-1 text-xs text-[#aaa99f]">
              {syncFeedback ||
                syncSummary.lastError ||
                "Edits are preserved in this browser across refreshes until remote persistence catches up."}
            </p>
          </div>
          {syncSummary.hasPending && (
            <button
              type="button"
              disabled={syncing}
              onClick={handleRetrySync}
              className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#b7ff5a] bg-[#b7ff5a] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#080808] disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {syncing ? "Syncing..." : "Sync to server"}
            </button>
          )}
        </div>
      )}
      <div className="mt-6 grid gap-6">
        {sectionsToShow.map((key) => (
          <SectionManager key={key} section={key} />
        ))}
      </div>
    </div>
  );
}

const TITLE_MAX_LENGTH = 180;
const META_MAX_LENGTH = 500;
const DESCRIPTION_MAX_LENGTH = 2000;
const URL_MAX_LENGTH = 600;

const SECTION_PLACEHOLDERS: Record<
  SectionKey,
  {
    title: readonly string[];
    meta: readonly string[];
    description: readonly string[];
    url: readonly string[];
  }
> = {
  projects: {
    title: [
      "Hybrid RAG Engine with Citations & Dual Evals",
      "Distributed Multi-Agent Orchestrator",
      "FinOps LLM Routing Gateway",
    ],
    meta: [
      "Python · FastAPI · LangGraph · Qdrant · PostgreSQL · Redis · OpenTelemetry · Docker · React · TypeScript",
      "PyTorch · Transformers · LoRA · vLLM · FastAPI · Prometheus · Grafana · Docker Compose",
      "TypeScript · React · Tailwind CSS · PostgreSQL · pgvector · Alembic · Celery · pytest",
    ],
    description: [
      "Describe the system problem, architecture pipeline, retrieval/model choices, evaluation loop, and deployment setup...",
      "Explain inputs -> processing pipeline -> deterministic guardrails or observable runtime outcomes...",
    ],
    url: [
      "https://github.com/Vedang-tiwari/your-project-repository",
      "https://your-live-deployment-demo.vercel.app",
    ],
  },
  skills: {
    title: ["LLM Systems & Agents", "Distributed Backend Infra", "MLOps & Observability"],
    meta: ["Core · Production · Applied", "Strong · Systems · APIs", "Working · Tooling"],
    description: [
      "List the frameworks, tooling depth, and workflows you rely on across this capability domain...",
      "Mention practical engineering tools, benchmarks, orchestration, and monitoring libraries...",
    ],
    url: ["https://github.com/Vedang-tiwari"],
  },
  achievements: {
    title: [
      "Top 1% AI Engineering Hackathon Winner",
      "Open-Source Maintainer Milestone",
      "Kaggle Competition Medal",
    ],
    meta: ["2026 · National Finals", "2025 · Open Source", "2025 · Research Track"],
    description: [
      "Summarize the competition, build constraints, evaluation outcome, and your exact contribution...",
      "Capture measurable rankings, peer recognition, or technical deliverables...",
    ],
    url: ["https://www.kaggle.com/vedang01tiwari"],
  },
  certificates: {
    title: [
      "AWS Certified Machine Learning Specialty",
      "DeepLearning.AI Agentic Systems",
      "Model Context Protocol Engineering",
    ],
    meta: ["Amazon Web Services · Verified", "DeepLearning.AI · Coursera", "Anthropic / OpenAI"],
    description: [
      "Summarize verified topics, coursework evaluations, and practical skills validated by this credential...",
      "Note key architecture patterns, safety practices, or core competencies covered...",
    ],
    url: ["https://verify.credential-provider.com/certificate-id"],
  },
  notes: {
    title: [
      "FlashAttention-2 Memory Tiling Notes",
      "RAG Retrieval Evaluation Tradeoffs (MRR vs NDCG)",
      "Latency Budgeting for Voice/Agent Loops",
    ],
    meta: [
      "ML Systems · Inference",
      "Retrieval · Evals · Architecture",
      "Distributed Systems · Latency",
    ],
    description: [
      "Distill key equations, tradeoffs, failure modes, and engineering rules of thumb from your study...",
      "Keep notes focused on why an approach works, bottlenecks, and when to choose alternatives...",
    ],
    url: ["https://github.com/Vedang-tiwari/AI-Essentials"],
  },
  blog: {
    title: [
      "Why Citation Grounding Fails in Production RAG",
      "Building Deterministic Guardrails Around Agent Loops",
      "Reducing LLM Inference Spend Without Regressing Quality",
    ],
    meta: ["Dec 2026 · 7 min read", "Nov 2026 · Deep Dive", "Oct 2026 · Postmortem"],
    description: [
      "Summarize the thesis, real failure mode or architecture lessons, benchmarks, and practical takeaways...",
      "Write an intro or concise essay abstract readers see before opening the full article link...",
    ],
    url: ["https://vedangtiwari.dev/blog/your-post-slug"],
  },
};

function SectionManager({ section }: { section: SectionKey }) {
  const meta = SECTIONS[section];
  const placeholders = SECTION_PLACEHOLDERS[section];
  const { items, addItem, updateItem, removeItem, togglePin, updateCategory, reset } =
    useCollection(section);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [itemMeta, setItemMeta] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState<ProjectCategoryKey>("fun");
  const [filterCategory, setFilterCategory] = useState<ProjectCategoryKey | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [pinned, setPinned] = useState(false);
  const [attachment, setAttachment] = useState<{
    name: string;
    dataUrl: string;
    size: number;
  } | null>(null);
  const [formError, setFormError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  /** item id to delete, "reset" for restore-defaults, null when idle */
  const [pending, setPending] = useState<string | null>(null);
  const pinnedCount = items.filter((item) => Boolean(item.pinned)).length;
  const normalizedQuery = section === "projects" ? searchQuery.trim().toLowerCase() : "";
  const searchMatchedItems =
    normalizedQuery.length > 0
      ? items.filter((item) => {
          const catMeta = PROJECT_CATEGORIES[resolveProjectCategory(item)];
          return (
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.meta.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            (item.url?.toLowerCase().includes(normalizedQuery) ?? false) ||
            catMeta.shortLabel.toLowerCase().includes(normalizedQuery) ||
            catMeta.title.toLowerCase().includes(normalizedQuery)
          );
        })
      : items;
  const visibleItems =
    section === "projects" && filterCategory !== "all"
      ? searchMatchedItems.filter((item) => resolveProjectCategory(item) === filterCategory)
      : searchMatchedItems;

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setItemMeta("");
    setDescription("");
    setUrl("");
    setCategory("fun");
    setPinned(false);
    setAttachment(null);
    setFormError("");
    setFormOpen(false);
  }

  function startEdit(item: PortfolioItem) {
    setEditingId(item.id);
    setTitle(item.title);
    setItemMeta(item.meta);
    setDescription(item.description);
    setUrl(item.url ?? "");
    setCategory(resolveProjectCategory(item));
    setPinned(Boolean(item.pinned));
    setAttachment(item.attachment ?? null);
    setFormError("");
    setStatusMsg("");
    setFormOpen(true);
  }

  async function handleCategoryChange(item: PortfolioItem, nextCategory: ProjectCategoryKey) {
    if (busy || resolveProjectCategory(item) === nextCategory) return;
    setBusy(true);
    try {
      const result = await updateCategory(item.id, nextCategory);
      const targetLabel = PROJECT_CATEGORIES[nextCategory].title;
      setStatusMsg(
        result.remotePersisted
          ? `Moved “${item.title}” to ${targetLabel}.`
          : `Moved “${item.title}” to ${targetLabel} (${result.error ?? "preserved in browser only"}).`,
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleTogglePin(item: PortfolioItem) {
    if (busy) return;
    setBusy(true);
    try {
      const willPin = !item.pinned;
      const result = await togglePin(item.id);
      const verb = willPin ? "Pinned" : "Unpinned";
      const preposition = willPin ? "to Home" : "from Home";
      setStatusMsg(
        result.remotePersisted
          ? `${verb} “${item.title}” ${preposition}.`
          : `${verb} “${item.title}” ${preposition} (${result.error ?? "preserved in browser only"}).`,
      );
    } finally {
      setBusy(false);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || busy) return;

    const payload: Omit<PortfolioItem, "id"> = {
      title: title.trim(),
      meta: itemMeta.trim() || meta.metaLabel,
      description: description.trim(),
      ...(section === "projects" ? { category } : {}),
      ...(pinned ? { pinned: true } : {}),
      ...(url.trim() ? { url: url.trim() } : {}),
      ...(attachment ? { attachment } : {}),
    };

    setBusy(true);
    setFormError("");
    try {
      const actionVerb = editingId ? "Updated" : "Added";
      const result: SavePortfolioResult = editingId
        ? await updateItem(editingId, payload)
        : await addItem(payload);

      if (!result.localSaved && !result.remotePersisted) {
        setFormError(result.error ?? "Failed to save entry locally or remotely.");
        return;
      }

      setStatusMsg(
        result.remotePersisted
          ? `${actionVerb} “${payload.title}”.`
          : `${actionVerb} “${payload.title}” (${result.error ?? "preserved in browser only"}).`,
      );
      resetForm();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="border border-[#3b3b3b] bg-[#171717] p-5 shadow-[4px_4px_0_0_#000000]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-sans text-lg font-bold text-[#f4f4f0]">{meta.title}</h3>
          <p className="mt-1 font-mono text-xs text-[#aaa99f]">
            {items.length} {items.length === 1 ? "entry" : "entries"}
            {pinnedCount > 0 && (
              <span className="ml-2 text-[#b7ff5a]">· {pinnedCount} pinned to Home</span>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => setPending("reset")}
            className="min-h-[38px] border border-[#3b3b3b] bg-[#080808] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:border-[#f4f4f0] hover:text-[#f4f4f0] disabled:opacity-50"
          >
            {busy ? "Restoring..." : "Restore defaults"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (formOpen) {
                resetForm();
              } else {
                setEditingId(null);
                setFormOpen(true);
              }
            }}
            aria-expanded={formOpen}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#b7ff5a] bg-[#b7ff5a] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080808] transition-transform hover:-translate-y-0.5"
          >
            {formOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            {formOpen ? "Cancel" : `Add ${meta.itemNoun}`}
          </button>
        </div>
      </div>

      {formOpen && (
        <form
          onSubmit={submit}
          className="mt-5 grid gap-4 border border-[#b7ff5a]/60 bg-[#080808] p-4 sm:grid-cols-2"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b7ff5a] sm:col-span-2">
            {editingId ? `Editing ${meta.itemNoun}` : `New ${meta.itemNoun}`}
          </p>
          <label className="text-sm sm:col-span-2">
            <span className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
              <span>Title</span>
              <span className="text-[10px] text-[#77766f]">
                {title.length}/{TITLE_MAX_LENGTH}
              </span>
            </span>
            <DynamicPlaceholderInput
              suggestions={placeholders.title}
              value={title}
              onChange={setTitle}
              required
              maxLength={TITLE_MAX_LENGTH}
              wrapperClassName="mt-1.5"
              className="w-full border border-[#3b3b3b] bg-[#101010] px-3 py-2 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
            />
          </label>
          {section === "projects" && (
            <div className="sm:col-span-2">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
                Project Stack Section
              </span>
              <div
                role="radiogroup"
                aria-label="Project stack section"
                className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
              >
                {PROJECT_CATEGORY_ORDER.map((catKey) => {
                  const cat = PROJECT_CATEGORIES[catKey];
                  const selected = category === catKey;
                  return (
                    <button
                      key={catKey}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setCategory(catKey)}
                      className={`border px-3 py-2 text-left font-mono text-xs transition-colors ${
                        selected
                          ? cat.accent === "purple"
                            ? "border-[#7418e8] bg-[#7418e8]/25 font-bold text-[#e7d6ff]"
                            : "border-[#b7ff5a] bg-[#b7ff5a]/15 font-bold text-[#b7ff5a]"
                          : "border-[#3b3b3b] bg-[#101010] text-[#aaa99f] hover:border-[#b7ff5a]"
                      }`}
                    >
                      <span className="block text-[10px] uppercase tracking-[0.14em]">
                        {cat.code} · {cat.shortLabel}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-sans text-[#f4f4f0]">
                        {cat.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <label className="text-sm sm:col-span-2">
            <span className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
              <span>{meta.metaLabel}</span>
              <span
                className={`text-[10px] ${
                  itemMeta.length >= META_MAX_LENGTH - 30 ? "text-[#ffd166]" : "text-[#77766f]"
                }`}
              >
                {itemMeta.length}/{META_MAX_LENGTH}
              </span>
            </span>
            <DynamicPlaceholderInput
              suggestions={placeholders.meta}
              value={itemMeta}
              onChange={setItemMeta}
              maxLength={META_MAX_LENGTH}
              wrapperClassName="mt-1.5"
              className="w-full border border-[#3b3b3b] bg-[#101010] px-3 py-2 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
            />
            {section === "projects" && itemMeta.trim() && (
              <div className="mt-2">
                <TechTags meta={itemMeta} />
              </div>
            )}
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
              <span>Description</span>
              <span
                className={`text-[10px] ${
                  description.length >= DESCRIPTION_MAX_LENGTH - 100
                    ? "text-[#ffd166]"
                    : "text-[#77766f]"
                }`}
              >
                {description.length}/{DESCRIPTION_MAX_LENGTH}
              </span>
            </span>
            <DynamicPlaceholderTextarea
              suggestions={placeholders.description}
              value={description}
              onChange={setDescription}
              rows={4}
              maxLength={DESCRIPTION_MAX_LENGTH}
              wrapperClassName="mt-1.5"
              className="w-full border border-[#3b3b3b] bg-[#101010] px-3 py-2 text-sm leading-relaxed text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
            />
          </label>
          {section === "certificates" ? (
            <div className="space-y-3 border border-[#3b3b3b] bg-[#101010] p-3 sm:col-span-2">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
                Link or Attachment (Optional)
              </span>
              {attachment ? (
                <div className="flex items-center justify-between border border-[#3b3b3b] bg-[#171717] px-3 py-2">
                  <span className="min-w-0 flex-1 truncate text-sm text-[#f4f4f0]">
                    <span className="font-mono text-[#b7ff5a]">{attachment.name}</span> (
                    {formatBytes(attachment.size)})
                  </span>
                  <button
                    type="button"
                    onClick={() => setAttachment(null)}
                    className="ml-2 font-mono text-xs uppercase text-[#ff5c65] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <DynamicPlaceholderInput
                    suggestions={placeholders.url}
                    value={url}
                    onChange={setUrl}
                    type="url"
                    maxLength={URL_MAX_LENGTH}
                    wrapperClassName="min-w-[200px] flex-1"
                    className="w-full border border-[#3b3b3b] bg-[#080808] px-3 py-2 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
                  />
                  <span className="font-mono text-xs font-medium uppercase text-[#77766f]">Or</span>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap border border-[#7418e8] bg-[#7418e8] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#f4f4f0] transition-transform hover:-translate-y-0.5"
                  >
                    <FileUp className="h-4 w-4" aria-hidden="true" />
                    Attach File
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    className="hidden"
                    onChange={async (e) => {
                      const picked = e.target.files?.[0];
                      e.target.value = "";
                      if (!picked) return;
                      if (picked.size > 2 * 1024 * 1024) {
                        setFormError(
                          `File is too large (${formatBytes(picked.size)}). Max is 2 MB.`,
                        );
                        return;
                      }
                      try {
                        const stored = await fileToStored(picked);
                        setAttachment({
                          name: stored.name,
                          dataUrl: stored.dataUrl,
                          size: stored.size,
                        });
                        setUrl("");
                        setFormError("");
                      } catch {
                        setFormError("Upload failed.");
                      }
                    }}
                  />
                </div>
              )}
            </div>
          ) : (
            <label className="text-sm sm:col-span-2">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
                Link (optional)
              </span>
              <DynamicPlaceholderInput
                suggestions={placeholders.url}
                value={url}
                onChange={setUrl}
                type="url"
                maxLength={URL_MAX_LENGTH}
                wrapperClassName="mt-1.5"
                className="w-full border border-[#3b3b3b] bg-[#101010] px-3 py-2 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
              />
            </label>
          )}
          <label className="flex cursor-pointer items-center gap-2.5 border border-[#3b3b3b] bg-[#101010] px-3 py-2.5 sm:col-span-2">
            <input
              type="checkbox"
              checked={pinned}
              onChange={(e) => setPinned(e.target.checked)}
              className="h-4 w-4 accent-[#b7ff5a]"
            />
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
              Pin to Home section
            </span>
            <span className="font-mono text-[11px] text-[#77766f]">(featured first on Home)</span>
          </label>
          {formError && (
            <p role="alert" className="font-mono text-xs text-[#ff5c65] sm:col-span-2">
              {formError}
            </p>
          )}
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={busy}
              className="min-h-[40px] border border-[#b7ff5a] bg-[#b7ff5a] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080808] transition-transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              {busy ? "Saving..." : editingId ? `Update ${meta.itemNoun}` : `Save ${meta.itemNoun}`}
            </button>
          </div>
        </form>
      )}

      {section === "projects" && items.length > 0 && (
        <div className="mt-5 space-y-2.5">
          {/* Search projects by title, stack, description, link, or folder */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[220px] flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77766f]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && searchQuery) {
                    e.preventDefault();
                    setSearchQuery("");
                  }
                }}
                aria-label="Search projects"
                placeholder="Search projects by title, stack (e.g. FastAPI, Qdrant), or folder..."
                className="w-full border border-[#3b3b3b] bg-[#080808] py-2 pl-9 pr-9 text-sm text-[#f4f4f0] placeholder:text-[#77766f] focus-visible:border-[#b7ff5a]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear project search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#aaa99f] hover:text-[#b7ff5a]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            {(normalizedQuery || filterCategory !== "all") && (
              <span className="border border-[#3b3b3b] bg-[#080808] px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#b7ff5a]">
                {visibleItems.length}/{items.length} shown
              </span>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by section folder"
            className="flex flex-wrap gap-1.5 border border-[#3b3b3b] bg-[#080808] p-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filterCategory === "all"}
              onClick={() => setFilterCategory("all")}
              className={`min-h-[32px] border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                filterCategory === "all"
                  ? "border-[#b7ff5a] bg-[#b7ff5a] font-bold text-[#080808]"
                  : "border-[#3b3b3b] bg-[#171717] text-[#aaa99f] hover:border-[#b7ff5a]"
              }`}
            >
              All ({searchMatchedItems.length})
            </button>
            {PROJECT_CATEGORY_ORDER.map((catKey) => {
              const cat = PROJECT_CATEGORIES[catKey];
              const count = searchMatchedItems.filter(
                (item) => resolveProjectCategory(item) === catKey,
              ).length;
              const selected = filterCategory === catKey;
              return (
                <button
                  key={catKey}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilterCategory(catKey)}
                  className={`min-h-[32px] border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    selected
                      ? cat.accent === "purple"
                        ? "border-[#7418e8] bg-[#7418e8] font-bold text-[#f4f4f0]"
                        : "border-[#b7ff5a] bg-[#b7ff5a] font-bold text-[#080808]"
                      : "border-[#3b3b3b] bg-[#171717] text-[#aaa99f] hover:border-[#b7ff5a]"
                  }`}
                >
                  {cat.title} ({count})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-[#3b3b3b] bg-[#080808] p-4 text-sm text-[#aaa99f]">
          <p>
            {items.length === 0
              ? `Nothing here yet. Use “Add ${meta.itemNoun}” to create the first entry.`
              : normalizedQuery
                ? `No projects matched “${searchQuery.trim()}”.`
                : "No projects in this stack folder yet."}
          </p>
          {items.length > 0 && (normalizedQuery || filterCategory !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFilterCategory("all");
              }}
              className="border border-[#3b3b3b] bg-[#171717] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#b7ff5a] hover:border-[#b7ff5a]"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-5 grid gap-2">
          {visibleItems.map((item) => {
            const currentCat = section === "projects" ? resolveProjectCategory(item) : null;
            const currentCatMeta = currentCat ? PROJECT_CATEGORIES[currentCat] : null;
            return (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 border border-[#3b3b3b] bg-[#101010] px-4 py-3"
              >
                <div className="min-w-0 flex-1 break-words">
                  <span className="font-sans text-sm font-semibold text-[#f4f4f0]">
                    {item.title}
                  </span>{" "}
                  <span className="font-mono text-xs text-[#b7ff5a]">{item.meta}</span>
                  {currentCatMeta && (
                    <span
                      className={`ml-2 inline-flex items-center border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        currentCatMeta.accent === "purple"
                          ? "border-[#8c32ff]/80 bg-[#7418e8]/20 text-[#e7d6ff]"
                          : "border-[#b7ff5a]/60 bg-[#b7ff5a]/10 text-[#b7ff5a]"
                      }`}
                    >
                      {currentCatMeta.shortLabel}
                    </span>
                  )}
                  {item.pinned && (
                    <span className="ml-2 inline-flex items-center gap-1 border border-[#b7ff5a]/80 bg-[#b7ff5a]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#b7ff5a]">
                      <Pin className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                      PINNED
                    </span>
                  )}
                  {item.attachment && (
                    <span className="ml-2 border border-[#7418e8] bg-[#7418e8]/20 px-1.5 py-0.5 font-mono text-[10px] uppercase text-[#b685ff]">
                      FILE
                    </span>
                  )}
                  {!item.attachment && item.url && (
                    <span className="ml-2 border border-[#3b3b3b] bg-[#080808] px-1.5 py-0.5 font-mono text-[10px] uppercase text-[#aaa99f]">
                      LINK
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {section === "projects" && currentCat && (
                    <select
                      aria-label={`Folder for ${item.title}`}
                      disabled={busy}
                      value={currentCat}
                      onChange={(e) =>
                        handleCategoryChange(item, e.target.value as ProjectCategoryKey)
                      }
                      className="min-h-[34px] border border-[#3b3b3b] bg-[#171717] px-2 py-1 font-mono text-xs text-[#f4f4f0] focus-visible:border-[#b7ff5a] disabled:opacity-50"
                    >
                      {PROJECT_CATEGORY_ORDER.map((catKey) => (
                        <option key={catKey} value={catKey}>
                          {PROJECT_CATEGORIES[catKey].title}
                        </option>
                      ))}
                    </select>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleTogglePin(item)}
                    aria-pressed={Boolean(item.pinned)}
                    aria-label={
                      item.pinned ? `Unpin ${item.title} from Home` : `Pin ${item.title} to Home`
                    }
                    className={`inline-flex min-h-[34px] items-center gap-1 border px-2.5 py-1 font-mono text-xs transition-colors disabled:opacity-50 ${
                      item.pinned
                        ? "border-[#b7ff5a] bg-[#b7ff5a]/15 font-bold text-[#b7ff5a]"
                        : "border-[#3b3b3b] bg-[#171717] text-[#aaa99f] hover:border-[#b7ff5a] hover:text-[#b7ff5a]"
                    }`}
                  >
                    <Pin
                      className={`h-3.5 w-3.5 ${item.pinned ? "fill-current" : ""}`}
                      aria-hidden="true"
                    />
                    {item.pinned ? "Pinned" : "Pin"}
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    aria-label={`Edit ${item.title}`}
                    className="inline-flex min-h-[34px] items-center gap-1 border border-[#3b3b3b] bg-[#171717] px-2.5 py-1 font-mono text-xs text-[#aaa99f] transition-colors hover:border-[#b7ff5a] hover:text-[#b7ff5a]"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setPending(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="inline-flex min-h-[34px] items-center gap-1 border border-[#3b3b3b] bg-[#171717] px-2.5 py-1 font-mono text-xs text-[#aaa99f] transition-colors hover:border-[#ff5c65] hover:text-[#ff5c65]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDelete
        open={pending !== null}
        title={
          pending === "reset"
            ? `Restore default ${meta.title}?`
            : `Delete “${items.find((i) => i.id === pending)?.title ?? ""}”?`
        }
        description={
          pending === "reset"
            ? "Your added entries in this section will be replaced by the defaults."
            : "This entry will disappear from the visitor view."
        }
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          const target = pending;
          setPending(null);
          if (target === "reset") {
            setBusy(true);
            try {
              const result = await reset();
              setStatusMsg(
                result.remotePersisted
                  ? `Restored defaults for ${meta.title}.`
                  : `Restored defaults for ${meta.title} (${result.error ?? "preserved in browser only"}).`,
              );
            } finally {
              setBusy(false);
            }
          } else if (target) {
            const removed = items.find((i) => i.id === target)?.title;
            setBusy(true);
            try {
              const result = await removeItem(target);
              const label = removed ? `Deleted “${removed}”` : "Entry removed";
              setStatusMsg(
                result.remotePersisted
                  ? `${label}.`
                  : `${label} (${result.error ?? "preserved in browser only"}).`,
              );
            } finally {
              setBusy(false);
            }
          }
        }}
      />
      {statusMsg && (
        <p role="status" className="mt-4 font-mono text-xs text-[#b7ff5a]">
          {statusMsg}
        </p>
      )}
    </div>
  );
}
