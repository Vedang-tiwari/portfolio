import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Pin } from "lucide-react";
import { useState } from "react";
import { AboutStats } from "@/components/AboutStats";
import { AboutText } from "@/components/AboutText";
import { CollectionItemsGrid } from "@/components/CollectionSection";
import { ConnectWithMe } from "@/components/ConnectWithMe";
import { CvButton } from "@/components/CvButton";
import { GitHubActivity } from "@/components/GitHubActivity";
import { GridPrinciplesBand, HeroPixelVisual, SectionIndex } from "@/components/PixelPrimitives";
import { SectionSidebar } from "@/components/SectionSidebar";
import {
  groupProjectsByCategory,
  PROFILE,
  SECTIONS,
  SECTION_ORDER,
  selectHomeSectionItems,
  type ProjectCategoryKey,
  type SectionKey,
} from "@/lib/portfolio";
import { useCollection } from "@/lib/use-collection";
import { useOwner } from "@/lib/use-owner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vedang Tiwari — AI/ML Engineer & CS Student" },
      {
        name: "description",
        content:
          "Vedang Tiwari builds AI-native systems: applied ML, data science and AI engineering projects, notes, writing and credentials.",
      },
      { property: "og:title", content: "Vedang Tiwari — AI/ML Engineer & CS Student" },
      {
        property: "og:description",
        content:
          "Applied ML, data science and AI engineering — projects, notes, writing and credentials.",
      },
    ],
  }),
  component: Home,
});

const SECTION_NUMBERS: Record<SectionKey, string> = {
  projects: "01",
  skills: "02",
  achievements: "03",
  certificates: "04",
  notes: "05",
  blog: "06",
};

function HomeSection({
  sectionKey,
  canEditPins,
}: {
  sectionKey: SectionKey;
  canEditPins: boolean;
}) {
  const s = SECTIONS[sectionKey];
  const { items, togglePin } = useCollection(sectionKey);
  const [pinBusyId, setPinBusyId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey | "all">("all");
  const projectGroups = sectionKey === "projects" ? groupProjectsByCategory(items) : [];
  const activeGroup =
    activeCategory === "all"
      ? undefined
      : projectGroups.find((group) => group.meta.key === activeCategory);
  const topItems = activeGroup
    ? selectHomeSectionItems(activeGroup.items, 3)
    : selectHomeSectionItems(items, 3);
  const pinnedCount = items.filter((item) => Boolean(item.pinned)).length;
  const sectionCode = SECTION_NUMBERS[sectionKey];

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
    <section id={sectionKey} className="scroll-mt-20 border-t border-[#3b3b3b]">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 max-w-2xl">
            <SectionIndex
              index={sectionCode}
              label={s.label.toUpperCase()}
              tone={sectionKey === "certificates" ? "purple" : "lime"}
            />
            <h2 className="mt-4 break-words font-display text-[1.15rem] uppercase leading-snug text-[#f4f4f0] sm:text-3xl">
              {s.title}
            </h2>
            <p className="mt-3 text-[#aaa99f]">{s.blurb}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {canEditPins && (
              <Link
                to="/owner"
                className="inline-flex items-center gap-1.5 border border-[#3b3b3b] bg-[#171717] px-3 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#b7ff5a] transition-colors hover:border-[#b7ff5a]"
              >
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                {pinnedCount > 0 ? `${pinnedCount} pinned` : "Manage pins"}
              </Link>
            )}
            <Link
              to={s.path}
              className="inline-flex items-center gap-1.5 border border-[#b7ff5a] bg-[#080808] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b7ff5a] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#b7ff5a] hover:text-[#080808] hover:shadow-[3px_3px_0_0_#7418e8]"
            >
              Open {s.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="rule-pixel mt-6 w-20" />

        {sectionKey === "projects" && (
          <div className="mt-6 space-y-3">
            <div
              role="tablist"
              aria-label="Filter home projects by stack folder"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`min-h-[36px] border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                  activeCategory === "all"
                    ? "border-[#b7ff5a] bg-[#b7ff5a] font-bold text-[#080808]"
                    : "border-[#3b3b3b] bg-[#171717] text-[#aaa99f] hover:border-[#b7ff5a] hover:text-[#f4f4f0]"
                }`}
              >
                All Featured ({items.length})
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
                    className={`min-h-[36px] border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                      selected
                        ? group.meta.accent === "purple"
                          ? "border-[#7418e8] bg-[#7418e8] font-bold text-[#f4f4f0]"
                          : "border-[#b7ff5a] bg-[#b7ff5a] font-bold text-[#080808]"
                        : "border-[#3b3b3b] bg-[#171717] text-[#aaa99f] hover:border-[#b7ff5a] hover:text-[#f4f4f0]"
                    }`}
                  >
                    {group.meta.code} · {group.meta.title} ({group.items.length})
                  </button>
                );
              })}
            </div>
            {activeGroup && (
              <p className="font-mono text-xs text-[#aaa99f]">
                <span className="text-[#b7ff5a]">{activeGroup.meta.subtitle}:</span>{" "}
                {activeGroup.meta.blurb}
              </p>
            )}
          </div>
        )}

        <CollectionItemsGrid
          section={sectionKey}
          items={topItems}
          headingLevel="h3"
          showEmptyActionPlaceholder={false}
          onTogglePin={canEditPins ? handleTogglePin : undefined}
          pinBusyId={pinBusyId}
        />
      </div>
    </section>
  );
}

function Home() {
  const { hydrated: ownerHydrated, isOwner } = useOwner();
  const canEditPins = ownerHydrated && isOwner;
  return (
    <>
      {/* Hero / Identity Billboard */}
      <section className="relative border-b border-[#3b3b3b]">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 md:grid-cols-[1.15fr_0.85fr] md:items-center lg:grid-cols-[1.2fr_0.8fr]">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 border border-[#3b3b3b] bg-[#171717] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#b7ff5a]">
              <span className="h-2 w-2 bg-[#b7ff5a]" aria-hidden="true" />
              {PROFILE.degree}
            </div>

            <h1 className="mt-6 break-words font-display text-[1.35rem] uppercase leading-[1.32] text-[#f4f4f0] sm:text-2xl md:text-[1.75rem] lg:text-[2.45rem] xl:text-[2.75rem]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#aaa99f] sm:text-lg">
              I&apos;m <strong className="font-semibold text-[#f4f4f0]">{PROFILE.name}</strong> —{" "}
              {PROFILE.role} working across machine learning, data science and forward-deployed
              engineering.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border-2 border-[#b7ff5a] bg-[#b7ff5a] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#080808] shadow-[4px_4px_0_0_#7418e8] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                Explore builds <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <CvButton />
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 border border-[#3b3b3b] bg-[#171717] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f4f0] transition-colors hover:border-[#b7ff5a] hover:text-[#b7ff5a]"
              >
                About <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rule-pixel mt-9 max-w-md" />

            <ul
              className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#aaa99f]"
              aria-label="Focus areas"
            >
              {["AI / ML", "DATA SCIENCE", "NEURAL NETS", "FORWARD-DEPLOYED"].map((tag) => (
                <li key={tag} className="border border-[#3b3b3b] bg-[#080808] px-2.5 py-1">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <HeroPixelVisual />
        </div>
      </section>

      <SectionSidebar />

      {/* About & Live Telemetry */}
      <section id="about" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-start lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionIndex index="00" label="ENGINEERING PHILOSOPHY" />
            <h2 className="mt-4 font-display text-[1.25rem] uppercase text-[#f4f4f0] sm:text-3xl">
              About me
            </h2>
            <div className="rule-pixel mt-5 w-20" />
            <AboutText className="mt-5 text-[#aaa99f]" />
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-1.5 border border-[#3b3b3b] bg-[#171717] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#b7ff5a] transition-colors hover:border-[#b7ff5a] hover:bg-[#b7ff5a] hover:text-[#080808]"
            >
              Read more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <AboutStats />
        </div>
        <GitHubActivity variant="compact" className="mt-10" />
      </section>

      {SECTION_ORDER.map((key) => (
        <div key={key}>
          <HomeSection sectionKey={key} canEditPins={canEditPins} />
          {key === "skills" && <GridPrinciplesBand />}
        </div>
      ))}

      {/* Electric-purple CV Unlock Clearance Callout */}
      <section className="relative scroll-mt-20">
        <div className="pixel-checker-purple" aria-hidden="true" />
        <div className="bg-[#7418e8] text-[#f4f4f0]">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 py-14 sm:px-8">
            <div className="max-w-xl">
              <span className="inline-block border border-[#b7ff5a] bg-[#080808] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7ff5a]">
                ACCESS GATE // RESUME &amp; CV
              </span>
              <h2 className="mt-4 font-display text-2xl uppercase text-[#f4f4f0] sm:text-3xl">
                CV
              </h2>
              <p className="mt-3 text-base text-[#f4f4f0]/90">
                Verify your email once with a 6-digit verification code to unlock the full resume
                and download the CV.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <CvButton />
            </div>
          </div>
        </div>
        <div className="pixel-checker-purple rotate-180" aria-hidden="true" />
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-[#3b3b3b]">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8">
          {/* Owner-managed social links; view-only for visitors */}
          <ConnectWithMe />
        </div>
      </section>
    </>
  );
}
