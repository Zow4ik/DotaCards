import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_PREFIX = 'dotacards:bans:';

function readBans(storageKey: string): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + storageKey);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((value): value is string => typeof value === 'string'));
  } catch {
    return new Set();
  }
}

/**
 * Banned card ids for one board, persisted in localStorage.
 * Click a card to ban it, click again to unban it.
 */
export function useBans(storageKey: string, allIds: readonly string[]) {
  const validIds = useMemo(() => new Set(allIds), [allIds]);

  const [banned, setBanned] = useState<Set<string>>(() => {
    const stored = readBans(storageKey);
    return new Set([...stored].filter((id) => validIds.has(id)));
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + storageKey, JSON.stringify([...banned]));
    } catch {
      // Storage unavailable (private mode, quota) — bans still work for this session.
    }
  }, [banned, storageKey]);

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_PREFIX + storageKey) return;
      const next = readBans(storageKey);
      setBanned(new Set([...next].filter((id) => validIds.has(id))));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [storageKey, validIds]);

  const toggleBan = useCallback((id: string) => {
    setBanned((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const unban = useCallback((id: string) => {
    setBanned((previous) => {
      if (!previous.has(id)) return previous;
      const next = new Set(previous);
      next.delete(id);
      return next;
    });
  }, []);

  const clearBans = useCallback(() => setBanned(new Set()), []);

  return { banned, toggleBan, unban, clearBans };
}
