'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { getProductByID, type ProductID } from '@/domains/products/adapter';

const STORAGE_KEY = 'daisy-organic-recent-v1';
const MAX_RECENT = 5;

interface RecentlyViewedContextValue {
  recentIds: ProductID[];
  recordView: (id: string) => void;
  clearRecent: () => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextValue | null>(null);

function isValidProductId(id: string): id is ProductID {
  return Boolean(getProductByID(id as ProductID));
}

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [recentIds, setRecentIds] = useState<ProductID[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRecentIds(parsed.filter((v): v is ProductID => typeof v === 'string' && isValidProductId(v)).slice(0, MAX_RECENT));
        }
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage errors
    }
  }, [recentIds, hydrated]);

  const recordView = useCallback((id: string) => {
    if (!isValidProductId(id)) return;
    setRecentIds((prev) => {
      let base = prev;
      if (base.length === 0) {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              base = parsed.filter((v): v is ProductID => typeof v === 'string' && isValidProductId(v));
            }
          }
        } catch {
          // Ignore storage read error
        }
      }
      if (base[0] === id) return base;
      const next = [id, ...base.filter((item) => item !== id)].slice(0, MAX_RECENT);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write error
      }
      return next;
    });
  }, []);

  const clearRecent = useCallback(() => setRecentIds([]), []);

  return (
    <RecentlyViewedContext.Provider value={{ recentIds, recordView, clearRecent }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) throw new Error('useRecentlyViewed must be used within RecentlyViewedProvider');
  return ctx;
}
