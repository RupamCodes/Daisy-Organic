'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { getProductByID, type ProductID } from '@/domains/products/adapter';

const MAX_COMPARE = 3;

interface CompareContextValue {
  compareIds: ProductID[];
  isDrawerOpen: boolean;
  isComparing: (id: string) => boolean;
  toggleCompare: (id: string) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  openCompare: () => void;
  closeCompare: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

function isValidProductId(id: string): id is ProductID {
  return Boolean(getProductByID(id as ProductID));
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareIds, setCompareIds] = useState<ProductID[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const isComparing = useCallback((id: string) => compareIds.includes(id as ProductID), [compareIds]);

  const toggleCompare = useCallback((id: string) => {
    if (!isValidProductId(id)) return;
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= MAX_COMPARE) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }, []);

  const removeCompare = useCallback((id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);
  const openCompare = useCallback(() => setIsDrawerOpen(true), []);
  const closeCompare = useCallback(() => setIsDrawerOpen(false), []);

  return (
    <CompareContext.Provider
      value={{
        compareIds,
        isDrawerOpen,
        isComparing,
        toggleCompare,
        removeCompare,
        clearCompare,
        openCompare,
        closeCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
