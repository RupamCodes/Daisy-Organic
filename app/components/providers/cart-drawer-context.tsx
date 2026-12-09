'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CartDrawer } from '@/components/ui/cart-drawer';

interface CartDrawerContextValue {
  openCart: () => void;
  closeCart: () => void;
  isCartOpen: boolean;
  showAddToast: (msg: string) => void;
}

const CartDrawerContext = createContext<CartDrawerContextValue | null>(null);

export function CartDrawerProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);
  const showAddToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);

  return (
    <CartDrawerContext.Provider value={{ openCart, closeCart, isCartOpen: open, showAddToast }}>
      {children}
      <CartDrawer open={open} onOpenChange={setOpen} showAddToast={toast} />
    </CartDrawerContext.Provider>
  );
}

export function useCartDrawerCtx() {
  const ctx = useContext(CartDrawerContext);
  if (!ctx) throw new Error('useCartDrawerCtx must be used within CartDrawerProvider');
  return ctx;
}
