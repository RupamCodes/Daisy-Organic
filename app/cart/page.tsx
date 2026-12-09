'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ArrowLeft } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useCart } from '@/domains/commerce/provider';
import { getAllProducts } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import { RecentlyViewedSection } from '@/components/sections/recently-viewed-section';
import { BotanicalStem } from '@/components/ui/botanical-ornament';
import { Reveal } from '@/components/animation/reveal';
import { QuantityControl } from '@/components/ui/quantity-control';
import { formatPriceMinor } from '@/lib/utils';

export default function CartPage() {
  const { items, subtotalMinor, updateQuantity, removeFromCart, clearCart, itemCount } = useCart();
  const products = getAllProducts();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty-grid">
            <div className="cart-empty">
              <BotanicalStem className="h-20 w-14 text-[#59376B] opacity-70" />
              <h2>Your bag is quiet</h2>
              <p>No products added yet. Start exploring the collection.</p>
              <Link className="button button--primary" href="/shop">
                <ArrowLeft size={16} strokeWidth={1.4} aria-hidden="true" />
                Shop the collection
              </Link>
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden border border-[rgba(36,33,38,0.14)] md:block">
              <Image
                src="/assets/lifestyle/ritual-desktop.webp"
                alt="Sunlit skincare ritual with floating white daisy petals"
                fill
                sizes="45vw"
                className="object-cover"
              />
            </div>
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
                const study = getProductStudy(product.id);
                const media = getProductMedia(product.id);
                return (
                  <div
                    key={item.productId}
                    className="cart-line"
                    style={{ '--item-accent': study.accentHex, '--item-soft': study.softHex } as CSSProperties}
                  >
                    <Link href={`/product/${product.slug}`} className="cart-line__thumb relative overflow-hidden">
                      <Image
                        src={media.thumb}
                        alt={media.alt}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-1 right-1 h-7 w-5 bg-[#FAF8F4]/92 p-[1px]">
                        <Image src={media.cutout} alt="" fill sizes="24px" className="object-contain" />
                      </span>
                    </Link>
                    <div className="cart-line__body">
                      <span className="cart-line__name">
                        <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                          {product.displayName}
                        </Link>
                      </span>
                      <span className="cart-line__meta">{product.packSize.value} {product.packSize.unit} · {product.format.listed}</span>
                      <span className="cart-line__status">Synthetic demo price · Packshot pending authorization</span>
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
      <div className="mt-12">
        <RecentlyViewedSection />
      </div>
    </div>
  );
}
