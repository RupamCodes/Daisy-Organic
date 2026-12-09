'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, type CSSProperties } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/domains/commerce/provider';
import { getAllProducts } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import { QuantityControl } from '@/components/ui/quantity-control';
import { BotanicalStem } from '@/components/ui/botanical-ornament';
import { formatPriceMinor } from '@/lib/utils';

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

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', handler);
    document.body.classList.add('is-locked');
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.classList.remove('is-locked');
    };
  }, [open, onOpenChange]);

  return (
    <>
      <div
        className={`drawer-overlay${open ? ' is-open' : ''}`}
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-label="Shopping bag drawer"
        aria-modal={open}
        aria-hidden={!open}
      >
        <div className="cart-drawer__head">
          <div>
            <span className="cart-drawer__title">Shopping Bag</span>
            <span className="ml-2 font-ui text-[0.6875rem] uppercase tracking-[0.14em] text-[#5E5661]">
              ({itemCount})
            </span>
          </div>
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
              <div className="flex items-center gap-3 text-[#59376B]">
                <ShoppingBag size={26} strokeWidth={1.2} />
                <BotanicalStem className="h-14 w-10 opacity-45" />
              </div>
              <h3>Your bag is quiet</h3>
              <p>
                No products added yet. Explore the collection to compose your everyday ritual.
              </p>
              <Link className="button button--primary button--small" href="/shop" onClick={() => onOpenChange(false)}>
                Shop the collection
              </Link>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {items.map((item) => {
                const product = products[item.productId as keyof typeof products];
                if (!product) return null;
                const study = getProductStudy(product.id);
                const media = getProductMedia(product.id);
                return (
                  <motion.div
                    key={item.productId}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="line-item"
                    style={{ '--item-accent': study.accentHex, '--item-soft': study.softHex } as CSSProperties}
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      className="line-item__thumb relative overflow-hidden"
                      onClick={() => onOpenChange(false)}
                    >
                      <Image
                        src={media.thumb}
                        alt={media.alt}
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-0.5 right-0.5 h-6 w-4 bg-[#FAF8F4]/92 p-[1px]">
                        <Image src={media.cutout} alt="" fill sizes="20px" className="object-contain" />
                      </span>
                    </Link>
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
                        <Trash2 size={12} className="inline mr-1" aria-hidden="true" /> Remove
                      </button>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <QuantityControl value={item.quantity} min={1} max={100} onValueChange={(qty) => updateQuantity(item.productId, qty)} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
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
