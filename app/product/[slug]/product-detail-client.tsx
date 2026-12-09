'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ShoppingBag, Plus, Minus, X } from 'lucide-react';
import { Product } from '@/domains/products/types';
import { useCart } from '@/domains/commerce/provider';
import { getAllProducts } from '@/domains/products/adapter';
import { Rosette } from '@/components/ui/rosette';
import { Reveal } from '@/components/animation/reveal';
import { QuantityControl } from '@/components/ui/quantity-control';
import { Accordion } from '@/components/ui/accordion';
import { Tabs } from '@/components/ui/tabs';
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

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, canAddMore, itemCount } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const accent = ACCENT_COLORS[product.id] ?? 'var(--accent-p001)';
  const accentSoft = ACCENT_SOFT[product.id] ?? 'var(--accent-p001-soft)';

  const relatedProducts = Object.values(getAllProducts())
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (canAddMore(product.id, quantity)) {
      addToCart(product.id, quantity);
      setAdded(true);
      setQuantity(1);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const tabs = [
    {
      id: 'about',
      label: 'About',
      content: (
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-small)', lineHeight: 1.65 }}>
          {product.listingTitle}. This is a seller-listed research record. The complete formula, directions,
          and consumer pricing remain pending owner confirmation. No clinical evidence or certification is
          asserted here.
        </p>
      ),
    },
    {
      id: 'ingredients',
      label: 'Ingredients',
      content: (
        <div>
          <ul style={{ display: 'grid', gap: '0.4rem', listStyle: 'none', padding: 0 }}>
            {product.ingredients.sellerReported.length > 0 ? product.ingredients.sellerReported.map((ing, i) => (
              <li key={i} style={{ fontSize: 'var(--text-body-small)', color: 'var(--text-secondary)', paddingLeft: '0.9rem', position: 'relative' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--deep-orchid)' }}>—</span>
                {ing}
              </li>
            )) : (
              <li style={{ fontSize: 'var(--text-body-small)', color: 'var(--text-secondary)' }}>
                No ingredients listed in the source record.
              </li>
            )}
          </ul>
          <p style={{ marginTop: '0.6rem', fontSize: 'var(--text-micro)', color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Full INCI: {product.ingredients.fullInci ?? 'Not available'}
          </p>
        </div>
      ),
    },
    {
      id: 'concerns',
      label: 'Concerns',
      content: (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {product.concernTags.map((tag) => (
            <span key={tag} className="tag tag--accent" style={{ color: 'var(--accent, var(--deep-orchid))' }}>
              {tag}
            </span>
          ))}
        </div>
      ),
    },
  ];

  const accordionItems = [
    {
      id: 'packaging',
      title: 'Packaging & format',
      content: (
        <div>
          <p style={{ fontSize: 'var(--text-body-small)', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            Pack size: {product.packSize.value} {product.packSize.unit}. Format: {product.format.listed}.
          </p>
          {product.format.conflict && (
            <p style={{ marginTop: '0.4rem', fontSize: 'var(--text-micro)', color: 'var(--warning)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Format conflict noted: {product.format.note}
            </p>
          )}
          {product.packaging.colorMeaning && (
            <p style={{ marginTop: '0.4rem', fontSize: 'var(--text-body-small)', color: 'var(--text-secondary)' }}>
              {product.packaging.colorMeaning}
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'verification',
      title: 'Verification status',
      content: (
        <div style={{ fontSize: 'var(--text-body-small)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <p>Seller-reported, unverified. Source: {product.provenance.sourceType} ({product.provenance.sourceId}).</p>
          <p style={{ marginTop: '0.35rem' }}>Retrieved: {product.provenance.retrieved}.</p>
          <p style={{ marginTop: '0.35rem', fontSize: 'var(--text-micro)', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--warning)' }}>
            {product.ownerConfirmationRequired.length} item{product.ownerConfirmationRequired.length !== 1 ? 's' : ''} pending owner confirmation
          </p>
        </div>
      ),
    },
    {
      id: 'disclaimer',
      title: 'Important note',
      content: (
        <p style={{ fontSize: 'var(--text-body-small)', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          This is an unofficial private demonstration. Product information is sourced from third-party marketplace
          listings and has not been independently verified. Prices shown are synthetic demonstration values, not
          consumer MRP. No real products or payments are involved.
        </p>
      ),
    },
  ];

  return (
    <div data-accent={product.id} style={{ '--accent': accent, '--accent-soft': accentSoft } as CSSProperties} className="pdp">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.displayName}</span>
        </nav>

        <div className="pdp__grid">
          {/* Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-gallery__main" style={{ background: accentSoft }}>
              <Rosette className="rosette" />
              <div className="pdp-frame">
                <span className="frame-id">{product.id}</span>
                <span className="frame-rule" aria-hidden="true" />
                <span className="frame-copy">Authorized packshot<br />reserved · {product.packSize.value} {product.packSize.unit}</span>
              </div>
              <span className="gallery-label">Concept view · {product.format.listed}</span>
              <div className="gallery-foot">
                <span>{product.packSize.value} {product.packSize.unit} · {product.format.listed}</span>
                <span>Image pending</span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="pdp-details">
            <Reveal>
              <p className="eyebrow" style={{ color: 'var(--text-secondary)' }}>
                <span className="eyebrow__index" style={{ color: accent }}>{product.id}</span>
                {product.category.replace('-', ' ')} · {product.format.listed}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="pdp-title">{product.displayName}</h1>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="pdp-subtitle">
                <span>{product.packSize.value} {product.packSize.unit}</span>
                <span className="dot" aria-hidden="true" />
                <span>{product.format.listed}</span>
                {product.format.conflict && (
                  <>
                    <span className="dot" aria-hidden="true" />
                    <span style={{ color: 'var(--warning)' }}>Format conflict noted</span>
                  </>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="pdp-price-block">
                <div className="price-pending" style={{ border: 'none', padding: 0, background: 'transparent' }}>
                  <span className="price-pending__value">{formatPriceMinor(product.price.amountMinor)}</span>
                  <div className="pdp-availability">
                    <span>Synthetic demonstration value</span>
                    <span className="dot" aria-hidden="true" />
                    <span>Not consumer MRP</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="pdp-buy">
                <QuantityControl
                  value={quantity}
                  min={1}
                  max={100}
                  onValueChange={setQuantity}
                />
                <button
                  className="button button--primary"
                  onClick={handleAddToCart}
                  disabled={!canAddMore(product.id, quantity)}
                  style={{ flex: 1 }}
                >
                  <ShoppingBag size={16} strokeWidth={1.4} aria-hidden="true" />
                  {added ? 'Added to bag' : 'Add to bag'}
                </button>
              </div>
              <span className="sr-only" role="status">
                {added ? `${product.displayName} added to the demonstration bag.` : ''}
              </span>
              <p className="pdp-detail-note" style={{ marginTop: '0.75rem' }}>
                <strong>Demonstration only.</strong> No genuine order or payment can be placed.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <Tabs tabs={tabs} defaultValue="about" />
            </Reveal>

            <Reveal delay={0.3}>
              <div className="pdp-accordions">
                <Accordion items={accordionItems} />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <section className="related" aria-labelledby="related-title">
            <div className="related__head">
              <h2 id="related-title">You may also consider</h2>
              <Link className="text-link" href="/shop">View the full collection</Link>
            </div>
            <div className="related__grid">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  className="related-card"
                  href={`/product/${related.slug}`}
                  data-accent={related.id}
                  style={{ '--accent': ACCENT_COLORS[related.id], '--accent-soft': ACCENT_SOFT[related.id] } as CSSProperties}
                >
                  <div className="product-plate" style={{ minHeight: '15rem' }}>
                    <div className="product-plate__top">
                      <span className="product-plate__index">{related.id.slice(2)}</span>
                      <span className="product-plate__meta">{related.packSize.value} {related.packSize.unit}<br />{related.format.listed}</span>
                    </div>
                    <div className="product-plate__foot">
                      <span className="product-plate__name">{related.displayName.replace('Daisy Organic ', '')}</span>
                    </div>
                  </div>
                  <span className="related-card__name">{related.displayName}</span>
                  <span className="related-card__meta">{related.packSize.value} {related.packSize.unit} · {formatPriceMinor(related.price.amountMinor)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky add-to-bag */}
      <div className="pdp-sticky">
        <div className="pdp-sticky__meta">
          <span className="pdp-sticky__name">{product.displayName}</span>
          <span className="pdp-sticky__price">{formatPriceMinor(product.price.amountMinor)}</span>
        </div>
        <button
          className="button button--primary"
          onClick={handleAddToCart}
          disabled={!canAddMore(product.id, quantity)}
        >
          {added ? 'Added' : 'Add to bag'}
        </button>
      </div>
      <div className="pdp-sticky-spacer" aria-hidden="true" />
    </div>
  );
}
