'use client';

import Link from 'next/link';
import { ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import { useCart } from '@/domains/commerce/provider';
import { getAllProducts } from '@/domains/products/adapter';
import { Rosette } from '@/components/ui/rosette';
import { Reveal } from '@/components/animation/reveal';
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

export default function CartPage() {
  const { items, subtotalMinor, updateQuantity, removeFromCart, clearCart, itemCount } = useCart();
  const products = getAllProducts();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty">
            <Rosette className="rosette" style={{ width: '4rem', height: '4rem', color: 'var(--deep-orchid)', opacity: 0.4 }} />
            <h2>Your bag is quiet</h2>
            <p>No products added yet. Start exploring the collection.</p>
            <Link className="button button--primary" href="/shop">
              <ArrowLeft size={16} strokeWidth={1.4} aria-hidden="true" />
              Shop the collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <Reveal>
          <div className="cart-page__head">
            <h1>Shopping Bag</h1>
            <p>{itemCount} item{itemCount !== 1 ? 's' : ''} · demonstration only</p>
          </div>
        </Reveal>

        <div className="cart-layout">
          <Reveal delay={0.05}>
            <div className="cart-table">
              {items.map((item) => {
                const product = products[item.productId as keyof typeof products];
                if (!product) return null;
                const accent = ACCENT_COLORS[product.id] ?? 'var(--deep-orchid)';
                const accentSoft = ACCENT_SOFT[product.id] ?? 'var(--surface-editorial)';
                return (
                  <div
                    key={item.productId}
                    className="cart-line"
                    style={{ '--item-accent': accent, '--item-soft': accentSoft } as CSSProperties}
                  >
                    <div className="cart-line__thumb" style={{ background: accentSoft, color: accent }}>
                      {product.id}
                    </div>
                    <div className="cart-line__body">
                      <span className="cart-line__name">
                        <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                          {product.displayName}
                        </Link>
                      </span>
                      <span className="cart-line__meta">{product.packSize.value} {product.packSize.unit} · {product.format.listed}</span>
                      <span className="cart-line__status">Synthetic demo price · not consumer MRP</span>
                    </div>
                    <div className="cart-line__controls">
                      <span className="cart-line__price">{formatPriceMinor(product.price.amountMinor * item.quantity)}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <QuantityControl value={item.quantity} min={1} max={100} onValueChange={(qty) => updateQuantity(item.productId, qty)} />
                        <button
                          className="line-item__remove"
                          onClick={() => removeFromCart(item.productId)}
                          aria-label={`Remove ${product.displayName} from bag`}
                        >
                          <Trash2 size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="cart-summary">
              <h2>Summary</h2>
              <div className="summary-row">
                <span>Items</span>
                <strong>{items.length}</strong>
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatPriceMinor(subtotalMinor)}</strong>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <strong>Simulated</strong>
              </div>
              <div className="summary-total">
                <span>Total (demo)</span>
                <strong>{formatPriceMinor(subtotalMinor)}</strong>
              </div>

              <Link className="button button--primary" href="/checkout">
                Demo Checkout
              </Link>
              <Link className="button button--outline" href="/shop">
                <ArrowLeft size={16} strokeWidth={1.4} aria-hidden="true" />
                Continue Shopping
              </Link>

              <button className="drawer-link" onClick={clearCart} style={{ justifySelf: 'center' }}>
                Clear bag
              </button>
              <p className="cart-summary__note">
                This is an unofficial private demonstration. No real payments or orders are processed.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
