import { ArrowUpRight, FileText, Pin, Terminal } from "lucide-react";
import { useState } from "react";
import { openAttachmentPreview } from "@/lib/attachment";
import { formatBytes } from "@/lib/owner";
import {
  groupProjectsByCategory,
  PROJECT_CATEGORIES,
  resolveProjectCategory,
  SECTIONS,
  sortWithPinnedFirst,
  type PortfolioItem,
  type ProjectCategoryKey,
  type SectionKey,
} from "@/lib/portfolio";
import { useCollection } from "@/lib/use-collection";
import { useOwner } from "@/lib/use-owner";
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

function PinBadgeOrButton({
  item,
  onTogglePin,
  busy = false,
  compact = false,
}: {
  item: PortfolioItem;
  onTogglePin?: ((id: string) => void | Promise<unknown>) | undefined;
  busy?: boolean;
  compact?: boolean;
}) {
  const isPinned = Boolean(item.pinned);

  if (!onTogglePin) {
    if (!isPinned) return null;
    return (
      <span
        className={`inline-flex items-center gap-1 border border-[#b7ff5a]/80 bg-[#b7ff5a]/15 font-mono font-bold uppercase tracking-[0.12em] text-[#b7ff5a] ${
          compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[10px]"
        }`}
      >
        <Pin className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
        PINNED
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={busy}
      aria-pressed={isPinned}
      aria-label={isPinned ? `Unpin ${item.title} from Home` : `Pin ${item.title} to Home`}
      onClick={() => onTogglePin(item.id)}
      className={`inline-flex items-center gap-1 border font-mono font-bold uppercase tracking-[0.12em] transition-colors disabled:opacity-50 ${
        compact ? "min-h-[26px] px-2 py-0.5 text-[10px]" : "min-h-[30px] px-2.5 py-1 text-[11px]"
      } ${
        isPinned
          ? "border-[#b7ff5a] bg-[#b7ff5a] text-[#080808] hover:bg-[#b7ff5a]/85"
          : "border-[#3b3b3b] bg-[#080808] text-[#aaa99f] hover:border-[#b7ff5a] hover:text-[#b7ff5a]"
      }`}
    >
      <Pin className={`h-3 w-3 ${isPinned ? "fill-current" : ""}`} aria-hidden="true" />
      {busy ? "Saving" : isPinned ? "Pinned" : "Pin"}
    </button>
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
  onTogglePin,
  pinBusyId,
}: {
  section: SectionKey;
  items: PortfolioItem[];
  headingLevel?: "h2" | "h3";
  showEmptyActionPlaceholder?: boolean;
  onTogglePin?: ((id: string) => void | Promise<unknown>) | undefined;
  pinBusyId?: string | null | undefined;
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
          const catMeta = PROJECT_CATEGORIES[resolveProjectCategory(item)];
          return (
            <li
              key={item.id}
              className={`grid gap-6 border p-6 transition-all md:grid-cols-[1.05fr_0.95fr] md:items-center lg:grid-cols-[1.15fr_0.85fr] ${
                isPurple
                  ? "border-[#7418e8] bg-[#171717] shadow-[4px_4px_0_0_#7418e8] hover:border-[#b7ff5a]"
                  : "border-[#3b3b3b] bg-[#171717] hover:border-[#b7ff5a] hover:shadow-[4px_4px_0_0_#b7ff5a]"
              }`}
            >
              <div className="flex min-w-0 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.14em]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2 py-0.5 font-bold ${
                        isPurple ? "bg-[#7418e8] text-[#f4f4f0]" : "bg-[#b7ff5a] text-[#080808]"
                      }`}
                    >
                      BUILD {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                    <span
                      className={`border px-2 py-0.5 text-[10px] font-bold ${
                        catMeta.accent === "purple"
                          ? "border-[#8c32ff]/80 bg-[#7418e8]/20 text-[#e7d6ff]"
                          : "border-[#b7ff5a]/60 bg-[#b7ff5a]/10 text-[#b7ff5a]"
                      }`}
                    >
                      {catMeta.title}
                    </span>
                    <span className="text-[#aaa99f]">{meta.metaLabel}</span>
                  </div>
                  <PinBadgeOrButton
                    item={item}
                    onTogglePin={onTogglePin}
                    busy={pinBusyId === item.id}
                  />
                </div>
                <Heading className="mt-4 break-words font-sans text-2xl font-bold leading-snug tracking-tight text-[#f4f4f0]">
                  {item.title}
                </Heading>
                <div className="mt-3">
                  <TechTags meta={item.meta} accent={isPurple ? "purple" : "default"} />
                </div>
                <p className="mt-4 flex-1 break-words whitespace-pre-line text-sm leading-relaxed text-[#aaa99f]">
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
            className={`group flex min-w-0 flex-col border border-[#3b3b3b] bg-[#171717] p-5 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#b7ff5a] hover:shadow-[3px_3px_0_0_#b7ff5a] ${topStripe}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              {section === "skills" ? (
                <SkillLevelBadge level={item.meta} />
              ) : section === "achievements" ? (
                <span className="inline-flex min-w-0 items-center gap-2 break-words font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b7ff5a]">
                  <span
                    className={`h-2 w-2 shrink-0 ${isHighlightedAchievement ? "bg-[#7418e8]" : "bg-[#b7ff5a]"}`}
                    aria-hidden="true"
                  />
                  {item.meta}
                </span>
              ) : section === "notes" ? (
                <span className="inline-flex min-w-0 items-center gap-1.5 break-words font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b7ff5a]">
                  <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {item.meta}
                </span>
              ) : (
                <p className="min-w-0 break-words font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b685ff]">
                  {item.meta}
                </p>
              )}
              <div className="flex shrink-0 items-center gap-2">
                <PinBadgeOrButton
                  item={item}
                  onTogglePin={onTogglePin}
                  busy={pinBusyId === item.id}
                  compact
                />
                <span className="font-mono text-[11px] text-[#77766f]">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            </div>

            <Heading className="mt-3 break-words font-sans text-lg font-bold leading-snug text-[#f4f4f0]">
              {item.title}
            </Heading>
            <p className="mt-2.5 flex-1 break-words whitespace-pre-line text-sm leading-relaxed text-[#aaa99f]">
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
  const { items, togglePin } = useCollection(section);
  const { hydrated: ownerHydrated, isOwner } = useOwner();
  const [pinBusyId, setPinBusyId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey | "all">("all");
  const sectionCode = SECTION_NUMBERS[section];
  const orderedItems = sortWithPinnedFirst(items);
  const pinnedCount = items.filter((item) => Boolean(item.pinned)).length;
  const projectGroups = section === "projects" ? groupProjectsByCategory(items) : [];
  const visibleGroups =
    activeCategory === "all"
      ? projectGroups
      : projectGroups.filter((g) => g.meta.key === activeCategory);

  async function handleTogglePin(id: string) {
    if (pinBusyId) return;
    setPinBusyId(id);
    try {
      await togglePin(id);
    } finally {
      setPinBusyId(null);
    }
  }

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
        <div className="flex flex-wrap items-center gap-2">
          {pinnedCount > 0 && (
            <div className="border border-[#b7ff5a]/60 bg-[#171717] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#b7ff5a]">
              [{pinnedCount}] PINNED
            </div>
          )}
          <div className="border border-[#3b3b3b] bg-[#171717] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#b7ff5a]">
            [{String(items.length).padStart(2, "0")}] {items.length === 1 ? "ENTRY" : "ENTRIES"}
          </div>
        </div>
      </div>

      <div className="rule-pixel mt-6 w-28" />

      {section === "projects" ? (
        <div className="mt-8 space-y-12">
          {/* Segregated folder filter bar */}
          <div
            role="tablist"
            aria-label="Project stack sections"
            className="flex flex-wrap gap-2 border border-[#3b3b3b] bg-[#171717] p-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`min-h-[38px] border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                activeCategory === "all"
                  ? "border-[#b7ff5a] bg-[#b7ff5a] font-bold text-[#080808]"
                  : "border-[#3b3b3b] bg-[#080808] text-[#aaa99f] hover:border-[#b7ff5a] hover:text-[#f4f4f0]"
              }`}
            >
              All Sections ({items.length})
            </button>
            {projectGroups.map((group) => {
              const selected = activeCategory === group.meta.key;
              return (
                <button
                  key={group.meta.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(group.meta.key)}
                  className={`min-h-[38px] border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? group.meta.accent === "purple"
                        ? "border-[#7418e8] bg-[#7418e8] font-bold text-[#f4f4f0]"
                        : "border-[#b7ff5a] bg-[#b7ff5a] font-bold text-[#080808]"
                      : "border-[#3b3b3b] bg-[#080808] text-[#aaa99f] hover:border-[#b7ff5a] hover:text-[#f4f4f0]"
                  }`}
                >
                  {group.meta.code} · {group.meta.title} ({group.items.length})
                </button>
              );
            })}
          </div>

          {/* Segregated folder sections */}
          <div className="space-y-14">
            {visibleGroups.map((group) => (
              <section
                key={group.meta.key}
                id={`projects-${group.meta.key}`}
                aria-labelledby={`projects-folder-${group.meta.key}`}
                className="scroll-mt-24 border-t border-[#3b3b3b] pt-8 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="min-w-0 max-w-2xl">
                    <SectionIndex
                      index={`${group.meta.code} // ${group.meta.shortLabel}`}
                      label={group.meta.subtitle.toUpperCase()}
                      tone={group.meta.accent}
                    />
                    <h2
                      id={`projects-folder-${group.meta.key}`}
                      className="mt-4 break-words font-display text-lg uppercase leading-snug text-[#f4f4f0] sm:text-2xl"
                    >
                      {group.meta.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#aaa99f]">
                      {group.meta.blurb}
                    </p>
                  </div>
                  <div
                    className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] ${
                      group.meta.accent === "purple"
                        ? "border-[#7418e8]/80 bg-[#171717] text-[#b685ff]"
                        : "border-[#b7ff5a]/60 bg-[#171717] text-[#b7ff5a]"
                    }`}
                  >
                    [{String(group.items.length).padStart(2, "0")}]{" "}
                    {group.items.length === 1 ? "PROJECT" : "PROJECTS"}
                  </div>
                </div>

                {group.items.length === 0 ? (
                  <div className="mt-6 border border-[#3b3b3b] bg-[#171717] p-6">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#aaa99f]">
                      No projects assigned to {group.meta.title} yet.
                    </p>
                  </div>
                ) : (
                  <CollectionItemsGrid
                    section="projects"
                    items={group.items}
                    headingLevel="h3"
                    onTogglePin={ownerHydrated && isOwner ? handleTogglePin : undefined}
                    pinBusyId={pinBusyId}
                  />
                )}
              </section>
            ))}
          </div>
        </div>
      ) : (
        <CollectionItemsGrid
          section={section}
          items={orderedItems}
          headingLevel="h2"
          onTogglePin={ownerHydrated && isOwner ? handleTogglePin : undefined}
          pinBusyId={pinBusyId}
        />
      )}
    </section>
  );
}
