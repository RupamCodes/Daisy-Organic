'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { getProductByID, type ProductID } from '@/domains/products/adapter';

const STORAGE_KEY = 'daisy-organic-wishlist-v1';

interface WishlistContextValue {
  items: ProductID[];
  count: number;
  isDrawerOpen: boolean;
  isSaved: (id: string) => boolean;
  toggleWishlist: (id: string) => boolean;
  removeWishlist: (id: string) => void;
  clearWishlist: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

function isValidProductId(id: string): id is ProductID {
  return Boolean(getProductByID(id as ProductID));
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ProductID[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((v): v is ProductID => typeof v === 'string' && isValidProductId(v)));
        }
      }
    } catch {
      // Ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const isSaved = useCallback((id: string) => items.includes(id as ProductID), [items]);

  const toggleWishlist = useCallback((id: string): boolean => {
    if (!isValidProductId(id)) return false;
    let addedNow = false;
    setItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      addedNow = true;
      return [...prev, id];
    });
    return addedNow;
  }, []);

  const removeWishlist = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearWishlist = useCallback(() => setItems([]), []);
  const openWishlist = useCallback(() => setIsDrawerOpen(true), []);
  const closeWishlist = useCallback(() => setIsDrawerOpen(false), []);

  return (
    <WishlistContext.Provider
      value={{
        items,
        count: items.length,
        isDrawerOpen,
        isSaved,
        toggleWishlist,
        removeWishlist,
        clearWishlist,
        openWishlist,
        closeWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
