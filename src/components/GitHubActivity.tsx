import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, GitBranch, RefreshCw } from "lucide-react";
import {
  buildCalendarWeeks,
  formatAccessibleDayLabel,
  formatRelativeUpdate,
  type ContributionLevel,
  type GitHubContributionDay,
} from "@/lib/github";
import { useGitHubContributions } from "@/lib/use-github-contributions";
import { SectionIndex } from "./PixelPrimitives";

const LEVEL_COLORS: Record<ContributionLevel, string> = {
  0: "var(--contrib-0)",
  1: "var(--contrib-1)",
  2: "var(--contrib-2)",
  3: "var(--contrib-3)",
  4: "var(--contrib-4)",
};

const WEEKDAY_LABELS = [
  { row: 1, label: "Mon" },
  { row: 3, label: "Wed" },
  { row: 5, label: "Fri" },
];

/**
 * GitHub Contribution Graph panel styled with the VEDANGSUI cyber-brutalist palette.
 * - `variant="full"`: Full trailing 12-month calendar for /about
 * - `variant="compact"`: Abbreviated recent-weeks preview for Home (#about)
 */
export function GitHubActivity({
  variant = "full",
  className = "",
}: {
  variant?: "full" | "compact";
  className?: string;
}) {
  const { profile, data, status, isStale, isRefreshing, error } = useGitHubContributions();
  const [selectedDay, setSelectedDay] = useState<GitHubContributionDay | null>(null);

  const isCompact = variant === "compact";
  const maxWeeks = isCompact ? 22 : undefined;

  const visibleGrid = data ? buildCalendarWeeks(data.days, maxWeeks) : null;
  const visibleDays = visibleGrid
    ? visibleGrid.weeks.flat().filter((d): d is GitHubContributionDay => d !== null)
    : [];
  const activeDayCount = visibleDays.filter((d) => d.count > 0).length;
  const displayedTotal = isCompact
    ? visibleDays.reduce((acc, d) => acc + d.count, 0)
    : (data?.totalContributions ?? 0);

  return (
    <section
      id={isCompact ? undefined : "github-activity"}
      aria-labelledby={isCompact ? "home-github-heading" : "about-github-heading"}
      className={`border border-[#3b3b3b] bg-[#171717] p-5 shadow-[4px_4px_0_0_#000000] sm:p-6 ${className}`}
    >
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3b3b3b] pb-4">
        <div>
          <SectionIndex
            index="GITHUB"
            label={isCompact ? "RECENT ACTIVITY" : "GITHUB ACTIVITY"}
            tone="lime"
          />
          <h2
            id={isCompact ? "home-github-heading" : "about-github-heading"}
            className="mt-3 font-display text-base uppercase text-[#f4f4f0] sm:text-xl"
          >
            GitHub Activity
          </h2>
          {data && (
            <p className="mt-2 font-mono text-xs text-[#aaa99f]">
              <strong className="font-semibold text-[#b7ff5a]">
                {displayedTotal.toLocaleString()}
              </strong>{" "}
              {displayedTotal === 1 ? "contribution" : "contributions"}{" "}
              {isCompact
                ? `in the last ${visibleGrid?.weeks.length ?? 0} weeks`
                : "in the last year"}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isCompact && (
            <Link
              to="/about"
              hash="github-activity"
              className="inline-flex items-center gap-1 border border-[#3b3b3b] bg-[#101010] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#b7ff5a] transition-colors hover:border-[#b7ff5a] hover:bg-[#b7ff5a] hover:text-[#080808] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c32ff]"
            >
              Full year <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
          {profile && (
            <a
              href={profile.profileUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 border border-[#3b3b3b] bg-[#080808] px-3 py-1.5 font-mono text-xs text-[#f4f4f0] transition-colors hover:border-[#b7ff5a] hover:text-[#b7ff5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c32ff]"
            >
              <GitBranch className="h-3.5 w-3.5 text-[#b7ff5a]" aria-hidden="true" />
              <span>@{profile.username}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Unconfigured state */}
      {status === "unconfigured" && (
        <div className="mt-5 border border-[#3b3b3b] bg-[#080808] p-5 font-mono text-xs text-[#aaa99f]">
          No GitHub profile URL is currently configured in Connect with Me / Owner Studio.
        </div>
      )}

      {/* Initial loading skeleton */}
      {status === "loading" && (
        <div className="mt-5" aria-busy="true" aria-live="polite">
          <div className="border border-[#3b3b3b] bg-[#080808] p-4">
            <div className="grid grid-cols-12 gap-1.5 sm:grid-cols-24">
              {Array.from({ length: isCompact ? 48 : 96 }).map((_, idx) => (
                <span
                  key={idx}
                  className="block h-3 w-full border border-[#3b3b3b]/40 bg-[#202020]"
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-xs text-[#aaa99f]">
              Loading contribution activity...
            </p>
          </div>
        </div>
      )}

      {/* Error state (no valid cached snapshot available) */}
      {status === "error" && (
        <div
          role="status"
          className="mt-5 border border-[#3b3b3b] bg-[#080808] p-5 text-sm text-[#aaa99f]"
        >
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#ffd166]">
            ACTIVITY SNAPSHOT UNAVAILABLE
          </p>
          <p className="mt-2">{error || "Unable to fetch GitHub contributions right now."}</p>
          {profile && (
            <a
              href={profile.profileUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-[#b7ff5a] underline underline-offset-4"
            >
              View contributions directly on GitHub{" "}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {/* Ready state (includes stale-while-revalidate & zero-contributions cases) */}
      {status === "ready" && data && visibleGrid && (
        <div className="mt-5">
          {/* Screen-reader accessible summary */}
          <p className="sr-only">
            GitHub contribution activity for {data.username} from {data.from} to {data.to}:{" "}
            {displayedTotal} total contributions across {activeDayCount} active days.{" "}
            {formatRelativeUpdate(data.updatedAt)}.
          </p>

          {/* Stale / Refreshing notice */}
          {(isStale || isRefreshing) && (
            <div
              role="status"
              className="mb-3 flex flex-wrap items-center justify-between gap-2 border border-[#7418e8]/60 bg-[#080808] px-3 py-2 font-mono text-[11px] text-[#e7d6ff]"
            >
              <span className="inline-flex items-center gap-2">
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#b685ff] ${isRefreshing ? "motion-safe:animate-spin" : ""}`}
                  aria-hidden="true"
                />
                {isRefreshing
                  ? "Showing cached contribution snapshot while checking daily refresh..."
                  : error || "Showing cached contribution snapshot (daily refresh deferred)."}
              </span>
            </div>
          )}

          {/* Scrollable pixel contribution calendar */}
          <div
            tabIndex={0}
            aria-label={`GitHub contribution calendar for ${data.username}`}
            className="overflow-x-auto border border-[#3b3b3b] bg-[#080808] p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8c32ff]"
          >
            <div className="inline-block min-w-max">
              {/* Month labels row */}
              <div className="mb-1.5 flex items-center pl-8 font-mono text-[10px] uppercase tracking-[0.08em] text-[#aaa99f]">
                <div
                  className="grid gap-[3px]"
                  style={{
                    gridTemplateColumns: `repeat(${visibleGrid.weeks.length}, minmax(0, 12px))`,
                  }}
                >
                  {visibleGrid.weeks.map((_, colIdx) => {
                    const monthMatch = visibleGrid.monthLabels.find((m) => m.colIndex === colIdx);
                    return (
                      <span key={colIdx} className="overflow-visible whitespace-nowrap">
                        {monthMatch ? monthMatch.label : ""}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Weekday axis + 7-row weekly grid */}
              <div className="flex gap-2">
                <div
                  className="grid w-6 shrink-0 grid-rows-7 gap-[3px] font-mono text-[10px] leading-[12px] text-[#77766f]"
                  aria-hidden="true"
                >
                  {Array.from({ length: 7 }).map((_, rowIdx) => {
                    const labelMatch = WEEKDAY_LABELS.find((w) => w.row === rowIdx);
                    return (
                      <span key={rowIdx} className="flex h-[12px] items-center">
                        {labelMatch ? labelMatch.label : ""}
                      </span>
                    );
                  })}
                </div>

                <div
                  className="grid gap-[3px]"
                  style={{
                    gridTemplateColumns: `repeat(${visibleGrid.weeks.length}, 12px)`,
                  }}
                >
                  {visibleGrid.weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day, dIdx) => {
                        if (!day) {
                          return (
                            <span
                              key={`pad-${wIdx}-${dIdx}`}
                              className="block h-[12px] w-[12px]"
                              aria-hidden="true"
                            />
                          );
                        }
                        const label = formatAccessibleDayLabel(day);
                        const isSelected = selectedDay?.date === day.date;

                        return (
                          <button
                            key={day.date}
                            type="button"
                            title={label}
                            aria-label={label}
                            aria-pressed={isSelected}
                            onMouseEnter={() => setSelectedDay(day)}
                            onFocus={() => setSelectedDay(day)}
                            onClick={() => setSelectedDay(day)}
                            style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                            className={`block h-[12px] w-[12px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8c32ff] ${
                              isSelected
                                ? "border-[#8c32ff] ring-1 ring-[#8c32ff]"
                                : "border-[#101010] hover:border-[#8c32ff]"
                            }`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Zero-contributions notice */}
          {displayedTotal === 0 && (
            <p className="mt-3 font-mono text-xs text-[#aaa99f]">
              No public contributions recorded in this period.
            </p>
          )}

          {/* Inspector readout + Less -> More legend */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px]">
            <div className="text-[#aaa99f]" aria-live="polite">
              {selectedDay ? (
                <span>
                  <span className="text-[#b685ff]">[{selectedDay.date}]</span>{" "}
                  <span className="text-[#f4f4f0]">
                    {selectedDay.count === 0
                      ? "No contributions"
                      : `${selectedDay.count} ${selectedDay.count === 1 ? "contribution" : "contributions"}`}
                  </span>
                </span>
              ) : (
                <span>Select or focus a day cell to inspect exact activity</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[#aaa99f]">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  aria-hidden="true"
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                  className="inline-block h-[12px] w-[12px] border border-[#3b3b3b]"
                />
              ))}
              <span>More</span>
            </div>
          </div>

          {/* Daily refresh cadence & relative updated timestamp */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#3b3b3b]/70 pt-3 font-mono text-[11px] text-[#77766f]">
            <span title={data.updatedAt}>
              {formatRelativeUpdate(data.updatedAt)} · Daily refresh
            </span>
            <span>
              {data.source === "github-graphql"
                ? "Source: GitHub GraphQL API"
                : "Source: Public GitHub contribution feed"}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
