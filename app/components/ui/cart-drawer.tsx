'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/domains/commerce/provider';
import { getAllProducts } from '@/domains/products/adapter';
import { QuantityControl } from '@/components/ui/quantity-control';
import { formatPriceMinor } from '@/lib/utils';
import type { CSSProperties } from 'react';

const ACCENT_COLORS: Record<string, string> = {
  P001: 'var(--accent-p001)',
  P002: 'var(--accent-p002)',
  P003: 'var(--accent-p003)',
  P004: 'var(--accent-p004)',
  P005: 'var(--accent-p005)',
};

const ACCENT_SOFT: Record<string, string> = {
  P001: 'var(--accent-p001-soft)',
  P002: 'var(--accent-p002-soft)',
  P003: 'var(--accent-p003-soft)',
  P004: 'var(--accent-p004-soft)',
  P005: 'var(--accent-p005-soft)',
};

export function useCartDrawer() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  return { open, setOpen, toast, showToast };
}

export function CartDrawer({ open, onOpenChange, showAddToast }: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  showAddToast?: string | null;
}) {
  const { items, subtotalMinor, itemCount, updateQuantity, removeFromCart } = useCart();
  const products = getAllProducts();

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', handler);
    // Lock scroll
    document.body.classList.add('is-locked');
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.classList.remove('is-locked');
    };
  }, [open, onOpenChange]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`drawer-overlay${open ? ' is-open' : ''}`}
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`cart-drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-label="Shopping bag drawer"
        aria-modal={open}
        aria-hidden={!open}
      >
        <div className="cart-drawer__head">
          <span className="cart-drawer__title">Shopping Bag</span>
          <button
            className="icon-button"
            onClick={() => onOpenChange(false)}
            aria-label="Close bag drawer"
            style={{ color: 'var(--text-primary)' }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <ShoppingBag size={32} strokeWidth={1} style={{ color: 'var(--deep-orchid)', opacity: 0.5 }} />
              <h3>Your bag is quiet</h3>
              <p>
                No products added yet. Explore the collection to find something for your everyday ritual.
              </p>
              <Link className="button button--primary button--small" href="/shop" onClick={() => onOpenChange(false)}>
                Shop the collection
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const product = products[item.productId as keyof typeof products];
              if (!product) return null;
              const accent = ACCENT_COLORS[product.id] ?? 'var(--deep-orchid)';
              const accentSoft = ACCENT_SOFT[product.id] ?? 'var(--surface-editorial)';
              return (
                <div
                  key={item.productId}
                  className="line-item"
                  style={{ '--item-accent': accent, '--item-soft': accentSoft } as CSSProperties}
                >
                  <div className="line-item__thumb" style={{ background: accentSoft, color: accent }}>
                    {product.id}
                  </div>
                  <div className="line-item__body">
                    <span className="line-item__name">
                      <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }} onClick={() => onOpenChange(false)}>
                        {product.displayName}
                      </Link>
                    </span>
                    <span className="line-item__meta">{product.packSize.value} {product.packSize.unit} · {product.format.listed}</span>
                    <span className="line-item__price">{formatPriceMinor(product.price.amountMinor * item.quantity)}</span>
                  </div>
                  <div className="line-item__actions">
                    <button
                      className="line-item__remove"
                      onClick={() => removeFromCart(item.productId)}
                      aria-label={`Remove ${product.displayName}`}
                    >
                      <Trash2 size={12} aria-hidden="true" /> Remove
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <QuantityControl value={item.quantity} min={1} max={100} onValueChange={(qty) => updateQuantity(item.productId, qty)} />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__foot">
            <div className="subtotal-row">
              <span className="label">Subtotal</span>
              <strong>{formatPriceMinor(subtotalMinor)}</strong>
            </div>
            <p className="drawer-note">
              Demonstration only. No genuine order, payment, or customer data is collected.
            </p>
            <Link className="button button--primary" href="/checkout" onClick={() => onOpenChange(false)}>
              <ArrowRight size={14} aria-hidden="true" /> Demo Checkout
            </Link>
            <Link className="drawer-link" href="/cart" onClick={() => onOpenChange(false)}>
              View full bag
            </Link>
          </div>
        )}
      </aside>

      {/* Toast */}
      <div
        className={`toast${showAddToast ? ' is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {showAddToast}
      </div>
    </>
  );
}
