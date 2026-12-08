import { ArrowUpRight, FileText, Terminal } from "lucide-react";
import { openAttachmentPreview } from "@/lib/attachment";
import { formatBytes } from "@/lib/owner";
import type { PortfolioItem, SectionKey } from "@/lib/portfolio";
import { SECTIONS } from "@/lib/portfolio";
import { useCollection } from "@/lib/use-collection";
import { ProjectVisualFrame, SectionIndex, TechTags } from "./PixelPrimitives";

const SECTION_NUMBERS: Record<SectionKey, string> = {
  projects: "01",
  skills: "02",
  achievements: "03",
  certificates: "04",
  notes: "05",
  blog: "06",
};

function SkillLevelBadge({ level }: { level: string }) {
  const normalized = level.trim().toLowerCase();
  const badgeClass =
    normalized === "core"
      ? "border-[#b7ff5a] bg-[#b7ff5a] text-[#080808]"
      : normalized === "strong"
        ? "border-[#7418e8] bg-[#7418e8] text-[#f4f4f0]"
        : "border-[#626262] bg-[#080808] text-[#f4f4f0]";

  return (
    <span
      className={`inline-block border px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${badgeClass}`}
    >
      {level}
    </span>
  );
}

export function ItemActionLink({ item }: { item: PortfolioItem }) {
  if (item.attachment) {
    const att = item.attachment;
    return (
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            openAttachmentPreview(att);
          }}
          className="inline-flex items-center gap-1.5 border border-[#b7ff5a] bg-[#080808] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#b7ff5a] transition-colors hover:bg-[#b7ff5a] hover:text-[#080808]"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          Preview <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <span className="truncate font-mono text-[10px] text-[#77766f]">
          {att.name} ({formatBytes(att.size)})
        </span>
      </div>
    );
  }

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-1.5 border border-[#3b3b3b] bg-[#080808] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f4f0] transition-colors hover:border-[#b7ff5a] hover:text-[#b7ff5a]"
      >
        Open <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#77766f]">
      No link or attachment
    </span>
  );
}

/**
 * Shared CartoonUI grid/list renderer used by both the Home preview sections
 * and the dedicated full-archive routes (/projects, /skills, ...).
 */
export function CollectionItemsGrid({
  section,
  items,
  headingLevel = "h2",
  showEmptyActionPlaceholder = true,
}: {
  section: SectionKey;
  items: PortfolioItem[];
  headingLevel?: "h2" | "h3";
  showEmptyActionPlaceholder?: boolean;
}) {
  const meta = SECTIONS[section];
  const Heading = headingLevel;

  if (items.length === 0) {
    return (
      <div className="mt-8 border border-[#3b3b3b] bg-[#171717] p-7">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#b685ff]">
          STATUS // EMPTY ARCHIVE
        </p>
        <p className="mt-2 font-sans text-base text-[#f4f4f0]">
          Nothing published here yet — check back soon.
        </p>
      </div>
    );
  }

  if (section === "projects") {
    return (
      <ul className="mt-8 grid gap-6">
        {items.map((item, idx) => {
          const isPurple = idx % 3 === 1;
          return (
            <li
              key={item.id}
              className={`grid gap-6 border p-6 transition-all lg:grid-cols-[1.15fr_0.85fr] lg:items-center ${
                isPurple
                  ? "border-[#7418e8] bg-[#171717] shadow-[4px_4px_0_0_#7418e8] hover:border-[#b7ff5a]"
                  : "border-[#3b3b3b] bg-[#171717] hover:border-[#b7ff5a] hover:shadow-[4px_4px_0_0_#b7ff5a]"
              }`}
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
                  <span
                    className={`px-2 py-0.5 font-bold ${
                      isPurple ? "bg-[#7418e8] text-[#f4f4f0]" : "bg-[#b7ff5a] text-[#080808]"
                    }`}
                  >
                    BUILD {String(idx + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                  <span className="text-[#aaa99f]">{meta.metaLabel}</span>
                </div>
                <Heading className="mt-4 font-sans text-2xl font-bold leading-snug tracking-tight text-[#f4f4f0]">
                  {item.title}
                </Heading>
                <div className="mt-3">
                  <TechTags meta={item.meta} accent={isPurple ? "purple" : "default"} />
                </div>
                <p className="mt-4 flex-1 whitespace-pre-line text-sm leading-relaxed text-[#aaa99f]">
                  {item.description}
                </p>
                <div className="mt-6">
                  <ItemActionLink item={item} />
                </div>
              </div>
              <ProjectVisualFrame item={item} index={idx} accent={isPurple ? "purple" : "dark"} />
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => {
        const isHighlightedAchievement = section === "achievements" && idx === 0;
        const topStripe =
          section === "certificates" || isHighlightedAchievement
            ? "border-t-[3px] border-t-[#7418e8]"
            : section === "achievements" || section === "skills"
              ? "border-t-[3px] border-t-[#b7ff5a]"
              : "";

        const hasAction = Boolean(item.attachment || item.url);

        return (
          <li
            key={item.id}
            className={`group flex flex-col border border-[#3b3b3b] bg-[#171717] p-5 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#b7ff5a] hover:shadow-[3px_3px_0_0_#b7ff5a] ${topStripe}`}
          >
            <div className="flex items-center justify-between gap-2">
              {section === "skills" ? (
                <SkillLevelBadge level={item.meta} />
              ) : section === "achievements" ? (
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b7ff5a]">
                  <span
                    className={`h-2 w-2 ${isHighlightedAchievement ? "bg-[#7418e8]" : "bg-[#b7ff5a]"}`}
                    aria-hidden="true"
                  />
                  {item.meta}
                </span>
              ) : section === "notes" ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b7ff5a]">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.meta}
                </span>
              ) : (
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b685ff]">
                  {item.meta}
                </p>
              )}
              <span className="font-mono text-[11px] text-[#77766f]">
                #{String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <Heading className="mt-3 font-sans text-lg font-bold leading-snug text-[#f4f4f0]">
              {item.title}
            </Heading>
            <p className="mt-2.5 flex-1 whitespace-pre-line text-sm leading-relaxed text-[#aaa99f]">
              {item.description}
            </p>
            {(hasAction || showEmptyActionPlaceholder) && (
              <div className="mt-5 border-t border-[#3b3b3b]/70 pt-3.5">
                <ItemActionLink item={item} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Visitor-facing portfolio section — strictly read-only.
 * Add / Edit / Delete / Restore defaults live in the owner studio (/owner).
 */
export function CollectionSection({ section }: { section: SectionKey }) {
  const meta = SECTIONS[section];
  const { items } = useCollection(section);
  const sectionCode = SECTION_NUMBERS[section];

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 max-w-2xl">
          <SectionIndex
            index={sectionCode}
            label={meta.title.toUpperCase()}
            tone={section === "certificates" ? "purple" : "lime"}
          />
          <h1 className="mt-5 break-words font-display text-[1.15rem] uppercase leading-snug text-[#f4f4f0] sm:text-3xl lg:text-4xl">
            {meta.title}
          </h1>
          <p className="mt-4 text-base text-[#aaa99f]">{meta.blurb}</p>
        </div>
        <div className="border border-[#3b3b3b] bg-[#171717] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#b7ff5a]">
          [{String(items.length).padStart(2, "0")}] {items.length === 1 ? "ENTRY" : "ENTRIES"}
        </div>
      </div>

      <div className="rule-pixel mt-6 w-28" />

      <CollectionItemsGrid section={section} items={items} headingLevel="h2" />
    </section>
  );
}
