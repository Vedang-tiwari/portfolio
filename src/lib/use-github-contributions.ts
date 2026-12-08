import { useEffect, useState } from "react";
import {
  isValidContributionsPayload,
  resolveGitHubProfile,
  type GitHubContributionsPayload,
  type ResolvedGitHubProfile,
} from "./github";
import { SOCIALS } from "./portfolio";
import { useOwner } from "./use-owner";

const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const CLIENT_BACKOFF_MS = 15 * 60 * 1000; // 15 minutes
const CACHE_PREFIX = "vt-portfolio:gh-contrib:";
const BACKOFF_PREFIX = "vt-portfolio:gh-contrib-backoff:";

export type GitHubContributionsStatus = "loading" | "ready" | "error" | "unconfigured";

export interface UseGitHubContributionsResult {
  profile: ResolvedGitHubProfile | null;
  data: GitHubContributionsPayload | null;
  status: GitHubContributionsStatus;
  isStale: boolean;
  isRefreshing: boolean;
  error: string | null;
}

function readCachedSnapshot(username: string): GitHubContributionsPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${username.toLowerCase()}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    return isValidContributionsPayload(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeCachedSnapshot(username: string, payload: GitHubContributionsPayload) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `${CACHE_PREFIX}${username.toLowerCase()}`,
      JSON.stringify(payload),
    );
    window.localStorage.removeItem(`${BACKOFF_PREFIX}${username.toLowerCase()}`);
  } catch {
    /* ignore storage quota or privacy-mode errors */
  }
}

function readClientBackoff(username: string): { until: number; message: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${BACKOFF_PREFIX}${username.toLowerCase()}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { until?: number; message?: string };
    if (typeof parsed.until === "number" && Date.now() < parsed.until) {
      return {
        until: parsed.until,
        message: parsed.message || "Refresh temporarily paused; retrying later.",
      };
    }
  } catch {
    /* ignore */
  }
  return null;
}

function writeClientBackoff(username: string, message: string, retryAfterAt?: string) {
  if (typeof window === "undefined") return;
  try {
    const parsedRetry = retryAfterAt ? Date.parse(retryAfterAt) : Number.NaN;
    const until =
      !Number.isNaN(parsedRetry) && parsedRetry > Date.now()
        ? parsedRetry
        : Date.now() + CLIENT_BACKOFF_MS;
    window.localStorage.setItem(
      `${BACKOFF_PREFIX}${username.toLowerCase()}`,
      JSON.stringify({ until, message }),
    );
  } catch {
    /* ignore */
  }
}

/**
 * Stale-while-revalidate hook for the GitHub contribution graph.
 * - Resolves username dynamically from Owner Studio / SOCIALS.
 * - Uses 24h localStorage cache; revalidates only when missing or >= 24h old.
 * - Keeps last valid snapshot visible on rate-limit or network failure.
 */
export function useGitHubContributions(): UseGitHubContributionsResult {
  const { hydrated: ownerHydrated, content } = useOwner();
  const profile = resolveGitHubProfile(content.socials ?? SOCIALS);
  const username = profile?.username ?? null;

  const [data, setData] = useState<GitHubContributionsPayload | null>(null);
  const [status, setStatus] = useState<GitHubContributionsStatus>("loading");
  const [isStale, setIsStale] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ownerHydrated) return;

    if (!username) {
      setData(null);
      setStatus("unconfigured");
      setIsStale(false);
      setIsRefreshing(false);
      setError(null);
      return;
    }

    let cancelled = false;
    const cached = readCachedSnapshot(username);
    const cacheAge = cached ? Date.now() - Date.parse(cached.updatedAt) : Infinity;
    const freshEnough = cached !== null && cacheAge < TTL_MS && !cached.stale;

    if (cached) {
      setData(cached);
      setStatus("ready");
      setIsStale(!freshEnough || Boolean(cached.stale));
      setError(cached.warning ?? null);
    } else {
      setData(null);
      setStatus("loading");
      setIsStale(false);
      setError(null);
    }

    if (freshEnough) {
      setIsRefreshing(false);
      return;
    }

    const activeBackoff = readClientBackoff(username);
    if (activeBackoff) {
      setIsRefreshing(false);
      if (cached) {
        setIsStale(true);
        setError(activeBackoff.message);
      } else {
        setStatus("error");
        setError(activeBackoff.message);
      }
      return;
    }

    setIsRefreshing(true);

    fetch(`/api/github/contributions?username=${encodeURIComponent(username)}`)
      .then(async (res) => {
        const json = (await res.json().catch(() => null)) as
          (Record<string, unknown> & { error?: string; retryAfterAt?: string }) | null;

        if (!res.ok || !json || !isValidContributionsPayload(json)) {
          const msg =
            (json && typeof json["error"] === "string" && json["error"]) ||
            "Could not load GitHub contributions right now.";
          const retryAfter =
            json && typeof json["retryAfterAt"] === "string" ? json["retryAfterAt"] : undefined;
          writeClientBackoff(username, msg, retryAfter);
          throw new Error(msg);
        }

        if (cancelled) return;
        writeCachedSnapshot(username, json);
        setData(json);
        setStatus("ready");
        setIsStale(Boolean(json.stale));
        setError(json.warning ?? null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg =
          err instanceof Error ? err.message : "Could not load GitHub contributions right now.";
        writeClientBackoff(username, msg);
        if (cached) {
          setData(cached);
          setStatus("ready");
          setIsStale(true);
          setError(msg);
        } else {
          setStatus("error");
          setError(msg);
        }
      })
      .finally(() => {
        if (!cancelled) setIsRefreshing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [ownerHydrated, username]);

  return { profile, data, status, isStale, isRefreshing, error };
}
