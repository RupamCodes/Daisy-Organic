'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { Rosette } from '@/components/ui/rosette';
import type { Product } from '@/domains/products/types';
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

interface ProductQuickViewProps {
  product: Product;
  className?: string;
  label?: string;
}

export function ProductQuickView({ product, className = '', label = 'Quick view' }: ProductQuickViewProps) {
  const [open, setOpen] = useState(false);
  const { addToCart, canAddMore } = useCart();
  const { showAddToast, openCart } = useCartDrawerCtx();
  const canAdd = canAddMore(product.id, 1);
  const accent = ACCENT_COLORS[product.id] ?? 'var(--accent-p001)';
  const accentSoft = ACCENT_SOFT[product.id] ?? 'var(--accent-p001-soft)';

  const handleAdd = () => {
    if (!canAdd) return;
    addToCart(product.id, 1);
    showAddToast(`${product.displayName} added to bag`);
    setOpen(false);
    openCart();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className={className} aria-label={`Quick view ${product.displayName}`}>
          {label}
        </button>
      </DialogTrigger>
      <DialogContent
        title={product.displayName}
        description={`${product.packSize.value} ${product.packSize.unit} · ${product.format.listed}`}
        footer={
          <>
            <Link
              className="button button--outline button--small"
              href={`/product/${product.slug}`}
              onClick={() => setOpen(false)}
            >
              View the study
            </Link>
            <button
              className="button button--primary button--small"
              disabled={!canAdd}
              onClick={handleAdd}
            >
              <ShoppingBag size={14} aria-hidden="true" />
              {canAdd ? 'Add to bag' : 'Bag limit reached'}
            </button>
          </>
        }
        className="quickview"
      >
        <div style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', minHeight: '28rem' }} data-accent={product.id}>
          {/* Visual */}
          <div style={{ background: accentSoft, position: 'relative', minHeight: '24rem' }}>
            <div className="product-plate" style={{ height: '100%', minHeight: '100%', background: 'transparent' }}>
              <div className="product-plate__top">
                <span className="product-plate__index">{product.id.slice(2)}</span>
                <span className="product-plate__meta">
                  {product.packSize.value} {product.packSize.unit}<br />{product.format.listed}
                </span>
              </div>
              <Rosette className="rosette" style={{ position: 'absolute', width: '110%', left: '-15%', top: '50%', transform: 'translateY(-50%)', color: accent, opacity: 0.75 }} />
              <div className="product-plate__foot">
                <span className="product-plate__name">{product.displayName.replace('Daisy Organic ', '')}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: 'clamp(1.5rem, 3vw, 2.75rem)', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              lineHeight: 0.95,
              fontWeight: 300,
              letterSpacing: '-0.02em',
              margin: 0,
            }}>
              {product.displayName.replace('Daisy Organic ', '')}
            </h2>

            <p style={{ fontSize: 'var(--text-body-small)', lineHeight: 1.55, color: 'var(--text-secondary)', margin: 0 }}>
              {product.packSize.value} {product.packSize.unit} · {product.format.listed}
              {product.format.conflict && ' · Format conflict noted'}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {product.concernTags.slice(0, 4).map((concern) => (
                <span className="tag tag--accent" key={concern} style={{ color: accent }}>{concern}</span>
              ))}
            </div>

            <div style={{ display: 'grid', gap: '0.25rem' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', lineHeight: 1 }}>
                ₹{(product.price.amountMinor / 100).toFixed(2)}
              </strong>
              <span style={{ fontSize: 'var(--text-micro)', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
                Synthetic demonstration value · not consumer MRP
              </span>
            </div>

            <p style={{ fontSize: 'var(--text-micro)', lineHeight: 1.5, color: 'var(--text-secondary)', margin: 0, marginTop: 'auto' }}>
              Seller-listed research record. No genuine order or payment can be placed.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
