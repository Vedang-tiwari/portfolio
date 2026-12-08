import type { PortfolioItem } from "@/lib/portfolio";

/**
 * Mono technical section index pill with a small pixel square marker.
 */
export function SectionIndex({
  index,
  label,
  tone = "lime",
}: {
  index: string;
  label: string;
  tone?: "lime" | "purple";
}) {
  const markerClass = tone === "purple" ? "bg-[#7418e8]" : "bg-[#b7ff5a]";
  const textClass = tone === "purple" ? "text-[#b685ff]" : "text-[#b7ff5a]";

  return (
    <div className="inline-flex items-center gap-2.5 border border-[#3b3b3b] bg-[#080808] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em]">
      <span className={`h-2 w-2 shrink-0 ${markerClass}`} aria-hidden="true" />
      <span className={textClass}>{index}</span>
      <span className="text-[#77766f]" aria-hidden="true">
        //
      </span>
      <span className="text-[#f4f4f0]">{label}</span>
    </div>
  );
}

/**
 * Splits delimited metadata strings (e.g., "Python · PyTorch · TorchText")
 * into crisp mono pixel badges without altering stored strings.
 */
export function TechTags({
  meta,
  accent = "default",
}: {
  meta: string;
  accent?: "default" | "lime" | "purple";
}) {
  const tokens = meta
    .split(/\s*[·,|/]\s*/g)
    .map((part) => part.trim())
    .filter(Boolean);

  if (tokens.length === 0) return null;

  const badgeClass =
    accent === "lime"
      ? "border-[#080808]/40 bg-[#080808] text-[#b7ff5a]"
      : accent === "purple"
        ? "border-[#8c32ff]/70 bg-[#080808] text-[#e7d6ff]"
        : "border-[#3b3b3b] bg-[#080808] text-[#f4f4f0]";

  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technology and metadata tags">
      {tokens.map((tag, idx) => (
        <li
          key={`${idx}-${tag}`}
          className={`border px-2 py-0.5 font-mono text-[11px] tracking-[0.06em] ${badgeClass}`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

/**
 * Original engineering pixel-art visual for the hero billboard.
 * Depicts a neural computation node graph inside a terminal schematic —
 * zero animal/ape/NFT motifs.
 */
export function HeroPixelVisual() {
  return (
    <div
      className="relative border border-[#3b3b3b] bg-[#080808] p-4 shadow-block-purple sm:p-5"
      aria-hidden="true"
    >
      {/* Terminal title bar */}
      <div className="flex items-center justify-between border-b border-[#3b3b3b] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#aaa99f]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#b7ff5a]" />
          <span className="h-2.5 w-2.5 bg-[#7418e8]" />
          <span className="h-2.5 w-2.5 border border-[#626262]" />
          <span className="ml-1 text-[#f4f4f0]">SYS://NEURAL_CORE.SVG</span>
        </div>
        <span className="text-[#b7ff5a]">ONLINE</span>
      </div>

      {/* Crisp engineering pixel schematic */}
      <div className="pixel-grid-fine mt-4 border border-[#3b3b3b]/80 p-3">
        <svg
          viewBox="0 0 320 220"
          className="h-auto w-full"
          shapeRendering="crispEdges"
          role="presentation"
        >
          {/* Background coordinate blocks */}
          <rect x="8" y="8" width="6" height="6" fill="#3b3b3b" />
          <rect x="306" y="8" width="6" height="6" fill="#3b3b3b" />
          <rect x="8" y="206" width="6" height="6" fill="#3b3b3b" />
          <rect x="306" y="206" width="6" height="6" fill="#3b3b3b" />

          {/* Orthogonal pixel routing lines */}
          <path
            d="M54 54 H116 V86 H144 M54 110 H144 M54 166 H116 V134 H144"
            stroke="#3b3b3b"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M176 86 H210 V64 H254 M176 110 H254 M176 134 H210 V156 H254"
            stroke="#7418e8"
            strokeWidth="4"
            fill="none"
          />
          <path d="M54 110 H144" stroke="#b7ff5a" strokeWidth="4" fill="none" />
          <path d="M176 110 H254" stroke="#b7ff5a" strokeWidth="4" fill="none" />

          {/* Input tensor nodes (left) */}
          <rect
            x="26"
            y="40"
            width="28"
            height="28"
            fill="#171717"
            stroke="#626262"
            strokeWidth="2"
          />
          <rect x="34" y="48" width="12" height="12" fill="#aaa99f" />

          <rect
            x="26"
            y="96"
            width="28"
            height="28"
            fill="#171717"
            stroke="#b7ff5a"
            strokeWidth="2"
          />
          <rect x="34" y="104" width="12" height="12" fill="#b7ff5a" />

          <rect
            x="26"
            y="152"
            width="28"
            height="28"
            fill="#171717"
            stroke="#626262"
            strokeWidth="2"
          />
          <rect x="34" y="160" width="12" height="12" fill="#7418e8" />

          {/* Central compute kernel */}
          <rect
            x="128"
            y="66"
            width="64"
            height="88"
            fill="#171717"
            stroke="#b7ff5a"
            strokeWidth="3"
          />
          <rect x="136" y="74" width="48" height="14" fill="#7418e8" />
          <rect x="140" y="96" width="16" height="16" fill="#b7ff5a" />
          <rect
            x="164"
            y="96"
            width="16"
            height="16"
            fill="#202020"
            stroke="#626262"
            strokeWidth="2"
          />
          <rect
            x="140"
            y="120"
            width="16"
            height="16"
            fill="#202020"
            stroke="#626262"
            strokeWidth="2"
          />
          <rect x="164" y="120" width="16" height="16" fill="#b7ff5a" />

          {/* Output nodes (right) */}
          <rect
            x="254"
            y="50"
            width="38"
            height="28"
            fill="#171717"
            stroke="#7418e8"
            strokeWidth="2"
          />
          <rect x="262" y="58" width="22" height="12" fill="#8c32ff" />

          <rect x="254" y="96" width="38" height="28" fill="#b7ff5a" />
          <rect x="264" y="106" width="18" height="8" fill="#080808" />

          <rect
            x="254"
            y="142"
            width="38"
            height="28"
            fill="#171717"
            stroke="#7418e8"
            strokeWidth="2"
          />
          <rect x="262" y="150" width="22" height="12" fill="#7418e8" />

          {/* Accent pixel blocks */}
          <rect x="96" y="26" width="10" height="10" fill="#b7ff5a" />
          <rect x="218" y="180" width="10" height="10" fill="#7418e8" />
          <rect x="155" y="186" width="10" height="10" fill="#f4f4f0" />
        </svg>
      </div>

      {/* Deterministic status footer */}
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
        <div className="border border-[#3b3b3b] bg-[#171717] px-2.5 py-1.5">
          <span className="block text-[#77766f]">DOMAIN</span>
          <span className="text-[#f4f4f0]">AI / ML</span>
        </div>
        <div className="border border-[#3b3b3b] bg-[#171717] px-2.5 py-1.5">
          <span className="block text-[#77766f]">MODE</span>
          <span className="text-[#b7ff5a]">SYSTEMS</span>
        </div>
        <div className="border border-[#3b3b3b] bg-[#171717] px-2.5 py-1.5">
          <span className="block text-[#77766f]">BUILD</span>
          <span className="text-[#b685ff]">PRODUCTION</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Deterministic technical visual panel rendered alongside featured projects.
 * Derives all stages directly from the project's title & metadata without
 * inventing fake accuracy, latency, or user metrics.
 */
export function ProjectVisualFrame({
  item,
  index,
  accent,
}: {
  item: PortfolioItem;
  index: number;
  accent: "lime" | "purple" | "dark";
}) {
  const tags = item.meta
    .split(/\s*[·,|/]\s*/g)
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 6);

  const lower = item.title.toLowerCase();
  const stages = lower.includes("sequence")
    ? ["SEQUENCE INPUT", "RNN / LSTM / GRU", "STREAMLIT LAB"]
    : lower.includes("caption")
      ? ["CNN ENCODER", "LSTM DECODER", "BLEU EVAL"]
      : lower.includes("attention")
        ? ["QUERY · KEY^T", "SOFTMAX WEIGHTS", "CONTEXT VECTOR"]
        : ["DATA INGEST", "MODEL PIPELINE", "RUNTIME OUTPUT"];

  const borderColor =
    accent === "lime"
      ? "border-[#080808] bg-[#101010] text-[#f4f4f0]"
      : accent === "purple"
        ? "border-[#b7ff5a]/60 bg-[#080808] text-[#f4f4f0]"
        : "border-[#3b3b3b] bg-[#080808] text-[#f4f4f0]";

  const stageFill = accent === "purple" ? "border-[#b7ff5a]" : "border-[#7418e8]";

  return (
    <div className={`border p-4 font-mono ${borderColor}`}>
      <div className="flex items-center justify-between border-b border-[#3b3b3b] pb-2.5 text-[11px] uppercase tracking-[0.14em] text-[#aaa99f]">
        <span>BUILD_0{index + 1} // ARCHITECTURE</span>
        <span className="text-[#b7ff5a]">MODULE</span>
      </div>

      {/* Deterministic 3-stage pipeline schematic */}
      <div className="pixel-grid-fine mt-3 border border-[#3b3b3b] p-3">
        <div className="grid gap-2 sm:grid-cols-3">
          {stages.map((stage, i) => (
            <div
              key={stage}
              className={`border bg-[#171717] p-2.5 text-[11px] uppercase tracking-[0.1em] ${
                i === 1 ? stageFill : "border-[#3b3b3b]"
              }`}
            >
              <span className="block text-[10px] text-[#77766f]">0{i + 1}</span>
              <span className="mt-1 block font-semibold text-[#f4f4f0]">{stage}</span>
            </div>
          ))}
        </div>

        {/* Stack allocation strip */}
        {tags.length > 0 && (
          <div className="mt-3 border-t border-[#3b3b3b] pt-2.5">
            <span className="block text-[10px] uppercase tracking-[0.14em] text-[#77766f]">
              DECLARED STACK
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#3b3b3b] bg-[#101010] px-2 py-0.5 text-[10px] text-[#b7ff5a]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const PRINCIPLES = [
  {
    code: "01",
    title: "PROBLEM FIRST",
    detail: "Start with the real user or system constraint before picking a model.",
  },
  {
    code: "02",
    title: "MEASURED SYSTEMS",
    detail: "Evaluate actual behavior and failure modes instead of trusting demos.",
  },
  {
    code: "03",
    title: "MODULAR BY DESIGN",
    detail: "Keep data pipelines, model interfaces, and serving layers cleanly separated.",
  },
  {
    code: "04",
    title: "BUILT TO OPERATE",
    detail: "Account for latency, deployment boundaries, cost, and observability.",
  },
  {
    code: "05",
    title: "HUMAN CONTROL",
    detail: "Preserve clear verification and oversight gates where actions matter.",
  },
];

/**
 * High-contrast acid-lime Grid System / Engineering Principles section
 * adapted from CARTOONUI.md to break up dark grid sections.
 */
export function GridPrinciplesBand() {
  return (
    <section aria-labelledby="principles-heading" className="relative">
      <div className="pixel-checker-lime" aria-hidden="true" />
      <div className="bg-[#b7ff5a] text-[#080808]">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#080808] pb-6">
            <div>
              <span className="inline-block bg-[#080808] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7ff5a]">
                GRID SYSTEM // ENGINEERING PRINCIPLES
              </span>
              <h2
                id="principles-heading"
                className="mt-4 font-display text-2xl uppercase leading-tight text-[#080808] sm:text-3xl"
              >
                HOW I APPROACH SYSTEMS
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm font-medium text-[#080808]/85 sm:text-base">
              Turning research notebooks and models into software people can rely on.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRINCIPLES.map((p) => (
              <li
                key={p.code}
                className="flex flex-col border-2 border-[#080808] bg-[#c5ff69] p-4 shadow-[4px_4px_0_0_#080808]"
              >
                <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#7418e8]">
                  [{p.code}]
                </span>
                <h3 className="mt-2 font-mono text-sm font-bold uppercase tracking-[0.06em] text-[#080808]">
                  {p.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#080808]/85">
                  {p.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pixel-checker-lime rotate-180" aria-hidden="true" />
    </section>
  );
}
