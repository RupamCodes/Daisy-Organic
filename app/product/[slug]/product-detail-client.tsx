'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/domains/products/types';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getAllProducts } from '@/domains/products/adapter';
import { getProductStudy } from '@/domains/products/presentation';
import { Reveal } from '@/components/animation/reveal';
import { QuantityControl } from '@/components/ui/quantity-control';
import { Accordion } from '@/components/ui/accordion';
import { Tabs } from '@/components/ui/tabs';
import { formatPriceMinor } from '@/lib/utils';

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, canAddMore } = useCart();
  const { showAddToast } = useCartDrawerCtx();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const buyBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = buyBlockRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const study = getProductStudy(product.id);
  const plates = study.galleryPlates;
  const activePlate = plates[activePlateIndex] ?? plates[0];

  const relatedProducts = Object.values(getAllProducts())
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (canAddMore(product.id, quantity)) {
      addToCart(product.id, quantity);
      setAdded(true);
      showAddToast(`${product.displayName} added to bag`);
      setQuantity(1);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const tabs = [
    {
      id: 'about',
      label: 'About',
      content: (
        <p className="text-sm leading-relaxed text-[#5E5661]">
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
          <ul className="grid gap-1.5 list-none p-0">
            {product.ingredients.sellerReported.length > 0 ? product.ingredients.sellerReported.map((ing, i) => (
              <li key={i} className="relative pl-4 text-sm text-[#5E5661]">
                <span className="absolute left-0 text-[#59376B]">—</span>
                {ing}
              </li>
            )) : (
              <li className="text-sm text-[#5E5661]">
                No ingredients listed in the source record.
              </li>
            )}
          </ul>
          {product.ingredients.conflictNote && (
            <p className="mt-2.5 text-xs text-[#8A5A18]">{product.ingredients.conflictNote}</p>
          )}
          <p className="mt-2.5 text-[0.6875rem] uppercase tracking-[0.08em] text-[#5E5661]">
            Full INCI: {product.ingredients.fullInci ?? 'Not available'}
          </p>
        </div>
      ),
    },
    {
      id: 'concerns',
      label: 'Concerns',
      content: (
        <div className="flex flex-wrap gap-2">
          {product.concernTags.map((tag) => (
            <span key={tag} className="tag tag--accent" style={{ color: study.accentHex }}>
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
          <p>
            Pack size: {product.packSize.value} {product.packSize.unit}. Format: {product.format.listed}.
          </p>
          {product.format.conflict && (
            <p className="mt-2 text-xs uppercase tracking-[0.06em] text-[#8A5A18]">
              Format conflict noted: {product.format.note}
            </p>
          )}
          {product.packaging.colorMeaning && (
            <p className="mt-2">{product.packaging.colorMeaning}</p>
          )}
        </div>
      ),
    },
    {
      id: 'verification',
      title: 'Verification status',
      content: (
        <div className="space-y-1.5">
          <p>Seller-reported, unverified. Source: {product.provenance.sourceType} ({product.provenance.sourceId}).</p>
          <p>Retrieved: {product.provenance.retrieved}.</p>
          <p className="text-xs uppercase tracking-[0.06em] text-[#8A5A18]">
            {product.ownerConfirmationRequired.length} item{product.ownerConfirmationRequired.length !== 1 ? 's' : ''} pending owner confirmation
          </p>
        </div>
      ),
    },
    {
      id: 'disclaimer',
      title: 'Important note',
      content: (
        <p>
          This is an unofficial private demonstration. Product information is sourced from third-party marketplace
          listings and has not been independently verified. Prices shown are synthetic demonstration values, not
          consumer MRP. No real products or payments are involved.
        </p>
      ),
    },
  ];

  return (
    <div data-accent={product.id} style={{ '--accent': study.accentHex, '--accent-soft': study.softHex } as CSSProperties} className="pdp">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.displayName}</span>
        </nav>

        <div className="pdp__grid">
          {/* Interactive Multi-Plate Concept Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-gallery__main" style={{ background: study.softHex }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={{ opacity: 0.45, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activePlate.src}
                    alt={activePlate.alt}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <span className="gallery-label">
                {product.id} · {activePlate.label}
              </span>

              <div className="gallery-foot">
                <span>{activePlate.caption}</span>
                <span>{product.packSize.value} {product.packSize.unit}</span>
              </div>
            </div>

            <div className="pdp-gallery__thumbs" role="group" aria-label="Concept gallery views">
              {plates.map((plate, index) => (
                <button
                  key={plate.id}
                  type="button"
                  className="gallery-thumb group"
                  aria-pressed={activePlateIndex === index}
                  onClick={() => setActivePlateIndex(index)}
                >
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      sizes="140px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="gallery-thumb__label">{plate.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="pdp-details">
            <Reveal>
              <p className="eyebrow" style={{ color: 'var(--text-secondary)' }}>
                <span className="eyebrow__index" style={{ color: study.accentHex }}>{product.id}</span>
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

            <Reveal delay={0.15} className="w-full">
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

            <div ref={buyBlockRef} className="w-full">
              <Reveal delay={0.2} className="w-full">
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
                  {added ? <Check size={16} aria-hidden="true" /> : <ShoppingBag size={16} strokeWidth={1.4} aria-hidden="true" />}
                  {added ? 'Added to bag' : 'Add to bag'}
                </button>
              </div>
              <span className="sr-only" role="status">
                {added ? `${product.displayName} added to the demonstration bag.` : ''}
              </span>
              <p className="pdp-detail-note" style={{ marginTop: '0.75rem' }}>
                <strong>Demonstration only.</strong> Concept visual plates shown while official packshots remain pending authorization.
              </p>
            </Reveal>
            </div>

            <Reveal delay={0.25} className="w-full">
              <Tabs tabs={tabs} defaultValue="about" />
            </Reveal>

            <Reveal delay={0.3} className="w-full">
              <div className="pdp-accordions">
                <Accordion items={accordionItems} />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Related Studies */}
        {relatedProducts.length > 0 && (
          <section className="related" aria-labelledby="related-title">
            <div className="related__head">
              <h2 id="related-title">You may also consider</h2>
              <Link className="text-link" href="/shop">View the full collection</Link>
            </div>
            <div className="related__grid">
              {relatedProducts.map((related) => {
                const relatedStudy = getProductStudy(related.id);
                return (
                  <Link
                    key={related.id}
                    className="related-card group"
                    href={`/product/${related.slug}`}
                    data-accent={related.id}
                    style={{ '--accent': relatedStudy.accentHex, '--accent-soft': relatedStudy.softHex } as CSSProperties}
                  >
                    <div className="relative aspect-[3/3.4] w-full overflow-hidden border border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]">
                      <Image
                        src={relatedStudy.image}
                        alt={relatedStudy.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 bg-[#FAF8F4]/90 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[#242126]">
                        {related.id}
                      </span>
                    </div>
                    <span className="related-card__name">{related.displayName}</span>
                    <span className="related-card__meta">
                      {related.packSize.value} {related.packSize.unit} · {formatPriceMinor(related.price.amountMinor)}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky add-to-bag (appears when main buy block scrolls above viewport) */}
      <div className={`pdp-sticky${showStickyBar ? ' is-visible' : ''}`}>
        <div className="pdp-sticky__meta">
          <span className="pdp-sticky__name">{product.displayName}</span>
          <span className="pdp-sticky__price">{formatPriceMinor(product.price.amountMinor)} · {product.packSize.value} {product.packSize.unit}</span>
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
