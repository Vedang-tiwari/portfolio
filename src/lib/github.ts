import type { SocialLink } from "./portfolio";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GitHubContributionsPayload {
  username: string;
  profileUrl: string;
  totalContributions: number;
  from: string;
  to: string;
  updatedAt: string;
  source?: "github-graphql" | "public-contributions-api";
  days: GitHubContributionDay[];
  stale?: boolean;
  cached?: boolean;
  warning?: string;
  retryAfterAt?: string;
}

export interface ResolvedGitHubProfile {
  username: string;
  profileUrl: string;
}

const USERNAME_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/**
 * Extracts a GitHub username and normalized profile URL from the owner-managed
 * social links without guessing or hardcoding an assumed username.
 */
export function resolveGitHubProfile(
  socials: SocialLink[] | null | undefined,
): ResolvedGitHubProfile | null {
  if (!Array.isArray(socials) || socials.length === 0) return null;

  const entry = socials.find((s) => /github/i.test(s.label) || /github\.com/i.test(s.href));
  if (!entry) return null;

  if (entry.href) {
    try {
      const parsed = new URL(entry.href.trim());
      const host = parsed.hostname.toLowerCase();
      if (host === "github.com" || host === "www.github.com") {
        const segment = parsed.pathname.split("/").filter(Boolean)[0];
        if (segment && USERNAME_RE.test(segment)) {
          return {
            username: segment,
            profileUrl: `https://github.com/${segment}`,
          };
        }
      }
    } catch {
      /* fall through to handle fallback */
    }
  }

  if (entry.handle) {
    const clean = entry.handle.trim().replace(/^@+/, "");
    if (USERNAME_RE.test(clean)) {
      return {
        username: clean,
        profileUrl: `https://github.com/${clean}`,
      };
    }
  }

  return null;
}

export function isValidContributionsPayload(value: unknown): value is GitHubContributionsPayload {
  if (!value || typeof value !== "object") return false;
  const obj = value as Record<string, unknown>;

  if (typeof obj["username"] !== "string" || !USERNAME_RE.test(obj["username"])) {
    return false;
  }
  if (typeof obj["profileUrl"] !== "string") return false;
  if (
    typeof obj["totalContributions"] !== "number" ||
    !Number.isInteger(obj["totalContributions"]) ||
    obj["totalContributions"] < 0
  ) {
    return false;
  }
  if (typeof obj["from"] !== "string" || !DATE_RE.test(obj["from"])) return false;
  if (typeof obj["to"] !== "string" || !DATE_RE.test(obj["to"])) return false;
  if (typeof obj["updatedAt"] !== "string" || Number.isNaN(Date.parse(obj["updatedAt"]))) {
    return false;
  }
  if (!Array.isArray(obj["days"]) || obj["days"].length === 0) return false;

  for (const item of obj["days"]) {
    if (!item || typeof item !== "object") return false;
    const d = item as Record<string, unknown>;
    if (typeof d["date"] !== "string" || !DATE_RE.test(d["date"])) return false;
    if (typeof d["count"] !== "number" || !Number.isInteger(d["count"]) || d["count"] < 0) {
      return false;
    }
    if (
      typeof d["level"] !== "number" ||
      !Number.isInteger(d["level"]) ||
      d["level"] < 0 ||
      d["level"] > 4
    ) {
      return false;
    }
  }

  return true;
}

export function formatRelativeUpdate(iso: string, nowMs: number = Date.now()): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return "Updated recently";
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
  if (diffSec < 60) return "Updated just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `Updated ${diffMin} ${diffMin === 1 ? "minute" : "minutes"} ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `Updated ${diffHr} ${diffHr === 1 ? "hour" : "hours"} ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `Updated ${diffDays} ${diffDays === 1 ? "day" : "days"} ago`;
}

export function formatAccessibleDayLabel(day: GitHubContributionDay): string {
  if (day.count === 0) return `${day.date}: No contributions`;
  if (day.count === 1) return `${day.date}: 1 contribution`;
  return `${day.date}: ${day.count} contributions`;
}

export interface CalendarGrid {
  weeks: Array<Array<GitHubContributionDay | null>>;
  monthLabels: Array<{ label: string; colIndex: number }>;
}

/**
 * Aligns structured daily records into Sunday-to-Saturday week columns
 * without inventing counts for missing days.
 */
export function buildCalendarWeeks(days: GitHubContributionDay[], maxWeeks?: number): CalendarGrid {
  if (days.length === 0) return { weeks: [], monthLabels: [] };

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const firstDate = new Date(`${sorted[0]!.date}T00:00:00Z`);
  const leadPad = firstDate.getUTCDay(); // 0 = Sun ... 6 = Sat

  const flat: Array<GitHubContributionDay | null> = [...Array<null>(leadPad).fill(null), ...sorted];
  const remainder = flat.length % 7;
  if (remainder !== 0) {
    flat.push(...Array<null>(7 - remainder).fill(null));
  }

  let weeks: Array<Array<GitHubContributionDay | null>> = [];
  for (let i = 0; i < flat.length; i += 7) {
    weeks.push(flat.slice(i, i + 7));
  }

  if (maxWeeks && weeks.length > maxWeeks) {
    weeks = weeks.slice(weeks.length - maxWeeks);
  }

  const monthLabels: Array<{ label: string; colIndex: number }> = [];
  let lastMonth = -1;
  let lastLabelCol = -4;

  weeks.forEach((week, colIndex) => {
    const firstValidDay = week.find((cell): cell is GitHubContributionDay => cell !== null);
    if (!firstValidDay) return;

    const firstOfMonth = week.find(
      (cell): cell is GitHubContributionDay => cell !== null && cell.date.endsWith("-01"),
    );
    const refDay = firstOfMonth ?? (colIndex === 0 ? firstValidDay : undefined);
    if (!refDay) return;

    const monthIdx = Number(refDay.date.slice(5, 7)) - 1;
    const label = MONTH_NAMES[monthIdx];
    if (!label) return;

    if (monthIdx !== lastMonth && colIndex - lastLabelCol >= 3) {
      monthLabels.push({ label, colIndex });
      lastMonth = monthIdx;
      lastLabelCol = colIndex;
    }
  });

  return { weeks, monthLabels };
}
