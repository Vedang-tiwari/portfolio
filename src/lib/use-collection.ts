import { useCallback, useEffect, useState } from "react";
import {
  COLLECTION_CHANGE_EVENT,
  DEFAULT_ITEMS,
  clearPortfolioSyncScope,
  fetchPortfolioData,
  savePortfolioData,
  shouldAcceptRemoteScope,
  type SavePortfolioResult,
  newId,
  readCollection,
  storageKey,
  type PortfolioItem,
  type ProjectCategoryKey,
  type SectionKey,
} from "./portfolio";

/**
 * Section content backed by data/portfolio.json (API sync across devices) + localStorage fallback.
 */
export function useCollection(section: SectionKey) {
  const [items, setItems] = useState<PortfolioItem[]>(() => readCollection(section));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // 1. Immediate load from local storage / memory
    try {
      const local = readCollection(section);
      if (local && local.length > 0) {
        setItems(local);
      }
    } catch {
      /* ignore */
    }

    // 2. Async fetch from /api/portfolio or data/portfolio.json for cross-device sync
    fetchPortfolioData().then((remoteData) => {
      if (cancelled) return;
      if (remoteData && Array.isArray(remoteData[section])) {
        const key = storageKey(section);
        const hasLocal = typeof window !== "undefined" && window.localStorage.getItem(key) !== null;
        const currentLocal = readCollection(section);
        if (shouldAcceptRemoteScope(section, remoteData[section], currentLocal, hasLocal)) {
          setItems(remoteData[section]);
          try {
            window.localStorage.setItem(key, JSON.stringify(remoteData[section]));
            window.dispatchEvent(new Event(COLLECTION_CHANGE_EVENT));
          } catch {
            /* ignore */
          }
        } else {
          setItems(currentLocal);
        }
      }
      setHydrated(true);
    });

    // Stay in sync across tabs or in-tab events
    const sync = () => setItems(readCollection(section));
    window.addEventListener(COLLECTION_CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      cancelled = true;
      window.removeEventListener(COLLECTION_CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [section]);

  const persist = useCallback(
    (next: PortfolioItem[]): Promise<SavePortfolioResult> => {
      setItems(next);
      try {
        window.localStorage.setItem(storageKey(section), JSON.stringify(next));
      } catch {
        /* storage full or blocked — keep in-memory state */
      }
      // Save remotely to data/portfolio.json via API and update sync tracking
      const saveResult = savePortfolioData({ [section]: next });

      // Notify derived views in this tab
      window.dispatchEvent(new Event(COLLECTION_CHANGE_EVENT));
      return saveResult;
    },
    [section],
  );

  const addItem = useCallback(
    (item: Omit<PortfolioItem, "id">) => persist([{ ...item, id: newId() }, ...items]),
    [items, persist],
  );

  const updateItem = useCallback(
    (id: string, patch: Omit<PortfolioItem, "id">) =>
      persist(items.map((item) => (item.id === id ? { ...patch, id } : item))),
    [items, persist],
  );

  const removeItem = useCallback(
    (id: string) => persist(items.filter((i) => i.id !== id)),
    [items, persist],
  );

  const togglePin = useCallback(
    (id: string) =>
      persist(
        items.map((item) => {
          if (item.id !== id) return item;
          if (item.pinned) {
            const copy = { ...item };
            delete copy.pinned;
            return copy;
          }
          return { ...item, pinned: true };
        }),
      ),
    [items, persist],
  );

  const updateCategory = useCallback(
    (id: string, category: ProjectCategoryKey) =>
      persist(items.map((item) => (item.id === id ? { ...item, category } : item))),
    [items, persist],
  );

  const reset = useCallback(async (): Promise<SavePortfolioResult> => {
    clearPortfolioSyncScope(section);
    try {
      window.localStorage.removeItem(storageKey(section));
    } catch {
      /* ignore */
    }
    const remoteData = await fetchPortfolioData();
    const defaults =
      remoteData && Array.isArray(remoteData[section])
        ? remoteData[section]
        : DEFAULT_ITEMS[section];

    return persist(defaults);
  }, [persist, section]);

  return { items, hydrated, addItem, updateItem, removeItem, togglePin, updateCategory, reset };
}
