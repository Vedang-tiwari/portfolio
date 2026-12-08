import fs from "fs";
import path from "path";

const TTL_MS = 24 * 60 * 60 * 1000; // 24-hour daily refresh window
const DEFAULT_BACKOFF_MS = 15 * 60 * 1000; // 15-minute backoff after upstream failures
const PORTFOLIO_PATH = path.resolve(process.cwd(), "data", "portfolio.json");
const PUBLIC_PORTFOLIO_PATH = path.resolve(process.cwd(), "public", "data", "portfolio.json");
const CACHE_PATH = path.resolve(process.cwd(), "data", "github-contributions-cache.json");

const USERNAME_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const GRAPHQL_LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

// In-memory store survives across warm serverless invocations & Vite dev middleware
const memoryStore = globalThis._ghContribCache || {
  entries: {},
  failures: {},
};
if (!globalThis._ghContribCache) {
  globalThis._ghContribCache = memoryStore;
}

export function extractGitHubUsernameFromUrl(href, handle) {
  if (typeof href === "string" && href.trim()) {
    try {
      const parsed = new URL(href.trim());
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
      /* fall through to handle check */
    }
  }

  if (typeof handle === "string" && handle.trim()) {
    const clean = handle.trim().replace(/^@+/, "");
    if (USERNAME_RE.test(clean)) {
      return {
        username: clean,
        profileUrl: `https://github.com/${clean}`,
      };
    }
  }

  return null;
}

function readConfiguredGitHubProfile() {
  for (const filePath of [PORTFOLIO_PATH, PUBLIC_PORTFOLIO_PATH]) {
    try {
      if (!fs.existsSync(filePath)) continue;
      const raw = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      const socials = Array.isArray(parsed?.socials) ? parsed.socials : [];
      const gh = socials.find(
        (s) =>
          (typeof s?.label === "string" && /github/i.test(s.label)) ||
          (typeof s?.href === "string" && /github\.com/i.test(s.href)),
      );
      if (gh) {
        const resolved = extractGitHubUsernameFromUrl(gh.href, gh.handle);
        if (resolved) return resolved;
      }
    } catch {
      /* try next file */
    }
  }
  return null;
}

function readDiskCache() {
  try {
    if (!fs.existsSync(CACHE_PATH)) return null;
    const parsed = JSON.parse(fs.readFileSync(CACHE_PATH, "utf-8"));
    if (parsed && typeof parsed === "object") return parsed;
  } catch {
    /* ignore cache read failure */
  }
  return null;
}

function writeDiskCache(store) {
  try {
    const dir = path.dirname(CACHE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CACHE_PATH, JSON.stringify(store, null, 2), "utf-8");
  } catch {
    /* Vercel serverless filesystem may be read-only; in-memory cache still works */
  }
}

function getCachedEntry(key) {
  const mem = memoryStore.entries[key];
  if (mem) return mem;
  const disk = readDiskCache();
  if (disk?.entries?.[key]) {
    memoryStore.entries[key] = disk.entries[key];
    return disk.entries[key];
  }
  return null;
}

function setCachedEntry(key, payload) {
  memoryStore.entries[key] = payload;
  delete memoryStore.failures[key];
  const disk = readDiskCache() || { entries: {}, failures: {} };
  disk.entries = { ...(disk.entries || {}), [key]: payload };
  if (disk.failures) delete disk.failures[key];
  writeDiskCache(disk);
}

function getFailureState(key) {
  const mem = memoryStore.failures[key];
  if (mem) return mem;
  const disk = readDiskCache();
  if (disk?.failures?.[key]) {
    memoryStore.failures[key] = disk.failures[key];
    return disk.failures[key];
  }
  return null;
}

function setFailureState(key, state) {
  memoryStore.failures[key] = state;
  const disk = readDiskCache() || { entries: {}, failures: {} };
  disk.failures = { ...(disk.failures || {}), [key]: state };
  writeDiskCache(disk);
}

export function normalizeAndValidatePayload(raw) {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid contribution payload structure.");
  }
  if (typeof raw.username !== "string" || !USERNAME_RE.test(raw.username)) {
    throw new Error("Invalid GitHub username in contribution payload.");
  }
  if (!Array.isArray(raw.days)) {
    throw new Error("Contribution days array missing.");
  }

  const normalizedDays = [];
  for (const day of raw.days) {
    if (!day || typeof day !== "object") continue;
    if (typeof day.date !== "string" || !DATE_RE.test(day.date)) continue;
    const count = Number(day.count);
    const level = Number(day.level);
    if (!Number.isInteger(count) || count < 0) continue;
    if (!Number.isInteger(level) || level < 0 || level > 4) continue;
    normalizedDays.push({ date: day.date, count, level });
  }

  if (normalizedDays.length === 0) {
    throw new Error("No valid daily contribution records returned.");
  }

  normalizedDays.sort((a, b) => a.date.localeCompare(b.date));

  const total = Number(raw.totalContributions);
  const sumDays = normalizedDays.reduce((acc, d) => acc + d.count, 0);
  const totalContributions = Number.isInteger(total) && total >= 0 ? total : sumDays;

  const from =
    typeof raw.from === "string" && DATE_RE.test(raw.from) ? raw.from : normalizedDays[0].date;
  const to =
    typeof raw.to === "string" && DATE_RE.test(raw.to)
      ? raw.to
      : normalizedDays[normalizedDays.length - 1].date;

  return {
    username: raw.username,
    profileUrl: `https://github.com/${raw.username}`,
    totalContributions,
    from,
    to,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString(),
    source: raw.source === "github-graphql" ? "github-graphql" : "public-contributions-api",
    days: normalizedDays,
  };
}

function getRollingWindow() {
  const now = new Date();
  const to = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999),
  );
  const from = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 364, 0, 0, 0, 0),
  );
  return {
    fromIso: from.toISOString(),
    toIso: to.toISOString(),
    fromDate: from.toISOString().slice(0, 10),
    toDate: to.toISOString().slice(0, 10),
  };
}

function parseRateLimitBackoff(headers) {
  if (!headers) return DEFAULT_BACKOFF_MS;
  const retryAfter = headers.get?.("retry-after");
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (!Number.isNaN(seconds) && seconds > 0) {
      return Math.min(Math.max(seconds * 1000, DEFAULT_BACKOFF_MS), TTL_MS);
    }
  }
  const reset = headers.get?.("x-ratelimit-reset");
  const remaining = headers.get?.("x-ratelimit-remaining");
  if (remaining === "0" && reset) {
    const resetMs = Number(reset) * 1000 - Date.now();
    if (resetMs > 0) {
      return Math.min(Math.max(resetMs, DEFAULT_BACKOFF_MS), TTL_MS);
    }
  }
  return DEFAULT_BACKOFF_MS;
}

async function fetchViaGraphQL(username, token) {
  const { fromIso, toIso, fromDate, toDate } = getRollingWindow();
  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        login
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "User-Agent": "VedangTiwari-Portfolio",
    },
    body: JSON.stringify({
      query,
      variables: { login: username, from: fromIso, to: toIso },
    }),
  });

  if (!response.ok) {
    const err = new Error(`GitHub GraphQL error (${response.status})`);
    err.statusCode = response.status;
    err.backoffMs = parseRateLimitBackoff(response.headers);
    throw err;
  }

  const json = await response.json();
  if (Array.isArray(json.errors) && json.errors.length > 0) {
    const first = json.errors[0];
    const err = new Error(first?.message || "GitHub GraphQL query error");
    err.statusCode = first?.type === "RATE_LIMITED" ? 429 : 502;
    err.backoffMs = parseRateLimitBackoff(response.headers);
    throw err;
  }

  const user = json?.data?.user;
  const cal = user?.contributionsCollection?.contributionCalendar;
  if (!user || !cal || !Array.isArray(cal.weeks)) {
    throw new Error(`GitHub user "${username}" not found or calendar unavailable.`);
  }

  const days = [];
  for (const week of cal.weeks) {
    if (!Array.isArray(week?.contributionDays)) continue;
    for (const day of week.contributionDays) {
      days.push({
        date: day.date,
        count: Number(day.contributionCount ?? 0),
        level: GRAPHQL_LEVEL_MAP[day.contributionLevel] ?? 0,
      });
    }
  }

  return normalizeAndValidatePayload({
    username: user.login || username,
    totalContributions: cal.totalContributions,
    from: fromDate,
    to: toDate,
    updatedAt: new Date().toISOString(),
    source: "github-graphql",
    days,
  });
}

async function fetchViaPublicJsonApi(username) {
  const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    headers: {
      Accept: "application/json",
      "User-Agent": "VedangTiwari-Portfolio",
    },
  });

  if (!response.ok) {
    const err = new Error(`Public GitHub contributions provider error (${response.status})`);
    err.statusCode = response.status;
    err.backoffMs = DEFAULT_BACKOFF_MS;
    throw err;
  }

  const json = await response.json();
  if (!Array.isArray(json?.contributions)) {
    throw new Error("Invalid response from public GitHub contributions provider.");
  }

  const days = json.contributions.map((d) => ({
    date: d.date,
    count: Number(d.count ?? 0),
    level: Math.max(0, Math.min(4, Number(d.level ?? 0))),
  }));

  const sortedDates = days
    .map((d) => d.date)
    .filter((d) => DATE_RE.test(d))
    .sort();

  return normalizeAndValidatePayload({
    username,
    totalContributions: Number(json?.total?.lastYear ?? days.reduce((a, d) => a + d.count, 0)),
    from: sortedDates[0],
    to: sortedDates[sortedDates.length - 1],
    updatedAt: new Date().toISOString(),
    source: "public-contributions-api",
    days,
  });
}

export async function fetchGitHubContributionsLive(username) {
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    try {
      return await fetchViaGraphQL(username, token);
    } catch (graphqlErr) {
      // If GraphQL fails due to missing scope or transient issue, allow public JSON fallback
      // unless explicitly rate-limited on an otherwise valid token? Fallback is also separate origin.
      try {
        return await fetchViaPublicJsonApi(username);
      } catch {
        throw graphqlErr;
      }
    }
  }

  return fetchViaPublicJsonApi(username);
}

function parseQueryParams(req) {
  if (req.query && typeof req.query === "object") {
    return req.query;
  }
  try {
    const url = new URL(req.url || "", "http://localhost");
    return Object.fromEntries(url.searchParams.entries());
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const query = parseQueryParams(req);
  const requestedUsername =
    typeof query.username === "string" && query.username.trim() ? query.username.trim() : null;

  let targetProfile = null;
  if (requestedUsername) {
    if (!USERNAME_RE.test(requestedUsername)) {
      return res.status(400).json({ error: "Invalid GitHub username format." });
    }
    targetProfile = {
      username: requestedUsername,
      profileUrl: `https://github.com/${requestedUsername}`,
    };
  } else {
    targetProfile = readConfiguredGitHubProfile();
  }

  if (!targetProfile) {
    return res.status(404).json({ error: "No GitHub profile configured in portfolio data." });
  }

  const cacheKey = targetProfile.username.toLowerCase();
  const cached = getCachedEntry(cacheKey);
  const now = Date.now();
  const forceRefresh = query.refresh === "1" || query.refresh === "true";

  const isFresh =
    cached && typeof cached.updatedAt === "string" && now - Date.parse(cached.updatedAt) < TTL_MS;

  if (isFresh && !forceRefresh) {
    return res.status(200).json({
      ...cached,
      stale: false,
      cached: true,
    });
  }

  // Respect failure backoff window so rate limits/outages aren't hammered repeatedly
  const failure = getFailureState(cacheKey);
  if (failure && now < failure.backoffUntil && !forceRefresh) {
    if (cached) {
      return res.status(200).json({
        ...cached,
        stale: true,
        cached: true,
        warning: failure.message,
        retryAfterAt: new Date(failure.backoffUntil).toISOString(),
      });
    }
    return res.status(failure.statusCode || 503).json({
      error: failure.message,
      retryAfterAt: new Date(failure.backoffUntil).toISOString(),
    });
  }

  try {
    const fresh = await fetchGitHubContributionsLive(targetProfile.username);
    setCachedEntry(cacheKey, fresh);
    return res.status(200).json({
      ...fresh,
      stale: false,
      cached: false,
    });
  } catch (err) {
    const statusCode = err?.statusCode === 429 ? 429 : 503;
    const backoffMs = Number(err?.backoffMs) || DEFAULT_BACKOFF_MS;
    const safeMessage =
      statusCode === 429
        ? "GitHub API rate limit reached; showing last cached snapshot if available."
        : "Unable to refresh GitHub contributions right now.";

    const backoffUntil = Date.now() + backoffMs;
    setFailureState(cacheKey, {
      statusCode,
      backoffUntil,
      message: safeMessage,
      failedAt: new Date().toISOString(),
    });

    if (cached) {
      return res.status(200).json({
        ...cached,
        stale: true,
        cached: true,
        warning: safeMessage,
        retryAfterAt: new Date(backoffUntil).toISOString(),
      });
    }

    return res.status(statusCode).json({
      error: safeMessage,
      retryAfterAt: new Date(backoffUntil).toISOString(),
    });
  }
}
