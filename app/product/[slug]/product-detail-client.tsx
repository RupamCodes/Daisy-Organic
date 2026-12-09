'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  ShoppingBag,
  Check,
  Heart,
  GitCompare,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ArrowLeft,
  ArrowRight,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/domains/products/types';
import { useCart } from '@/domains/commerce/provider';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCompare } from '@/domains/commerce/compare-provider';
import { useRecentlyViewed } from '@/domains/commerce/recently-viewed-provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getAllProducts } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy, type ProductGalleryPlate } from '@/domains/products/presentation';
import { Reveal } from '@/components/animation/reveal';
import { RecentlyViewedSection } from '@/components/sections/recently-viewed-section';
import { QuantityControl } from '@/components/ui/quantity-control';
import { Accordion } from '@/components/ui/accordion';
import { Tabs } from '@/components/ui/tabs';
import { formatPriceMinor } from '@/lib/utils';

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, canAddMore } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const { recordView } = useRecentlyViewed();
  const { showAddToast } = useCartDrawerCtx();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const buyBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    recordView(product.id);
  }, [product.id, recordView]);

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
  const media = getProductMedia(product.id);
  const plates: readonly ProductGalleryPlate[] = study.galleryPlates;
  const activePlate = plates[activePlateIndex] ?? plates[0];
  const saved = isSaved(product.id);
  const comparing = isComparing(product.id);

  const stepPlate = (dir: -1 | 1) => {
    setZoomed(false);
    setActivePlateIndex((prev) => (prev + dir + plates.length) % plates.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActivePlateIndex((prev) => (prev + 1) % plates.length);
      } else if (e.key === 'ArrowLeft') {
        setActivePlateIndex((prev) => (prev - 1 + plates.length) % plates.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, plates.length]);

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
      label: 'Overview',
      content: (
        <p className="text-sm leading-relaxed text-[#5E5661]">
          {product.listingTitle}. Sourced from Rupnagar Organics TradeIndia marketplace specifications. Complete formula,
          usage directions, and verified consumer MRP remain pending owner confirmation. No clinical efficacy or
          certification is claimed.
        </p>
      ),
    },
    {
      id: 'ingredients',
      label: 'Ingredients',
      content: (
        <div>
          <ul className="grid gap-1.5 list-none p-0">
            {product.ingredients.sellerReported.length > 0 ? (
              product.ingredients.sellerReported.map((ing, i) => (
                <li key={i} className="relative pl-4 text-sm text-[#5E5661]">
                  <span className="absolute left-0 text-[#59376B]">—</span>
                  {ing}
                </li>
              ))
            ) : (
              <li className="text-sm text-[#5E5661]">
                No ingredient declaration provided in seller listing.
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
      label: 'Key Focus',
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
      title: 'Packaging & format specification',
      content: (
        <div>
          <p>
            Pack size: {product.packSize.value} {product.packSize.unit}. Format: {product.format.listed}.
          </p>
          <p className="mt-1.5 text-xs text-[#5E5661]">
            Prior packaging observation: {media.priorPackObservation}.
          </p>
          {product.format.conflict && (
            <p className="mt-2 text-xs uppercase tracking-[0.06em] text-[#8A5A18]">
              Format conflict noted: {product.format.note}
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'verification',
      title: 'Photography & verification status',
      content: (
        <div className="space-y-1.5">
          <p>
            Image rights: Authentic brand packshots require owner provision and written licence (TradeIndia supplier images fail TLS and are unlicensed).
          </p>
          <p>Source record: {product.provenance.sourceType} ({product.provenance.sourceId}), retrieved {product.provenance.retrieved}.</p>
          <p className="text-xs uppercase tracking-[0.06em] text-[#8A5A18]">
            {product.ownerConfirmationRequired.length} item{product.ownerConfirmationRequired.length !== 1 ? 's' : ''} pending owner confirmation
          </p>
        </div>
      ),
    },
    {
      id: 'disclaimer',
      title: 'Demonstration notice',
      content: (
        <p>
          This storefront is an unofficial private demonstration. Product data comes from public marketplace listings and
          remains unverified. Prices are synthetic demonstration values, not consumer MRP.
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
          {/* Multi-Plate Gallery with Magnification & Fullscreen Lightbox */}
          <div className="pdp-gallery">
            <div
              className="pdp-gallery__main group relative overflow-hidden"
              style={{ background: activePlate.isCutout ? study.softHex : '#F1EAE1' }}
              onMouseMove={(e) => {
                if (!zoomed) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomOrigin({ x, y });
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={{ opacity: 0.45, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activePlate.src}
                    alt={activePlate.alt}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    style={zoomed ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`, transform: 'scale(1.85)' } : undefined}
                    className={`transition-transform duration-300 ${
                      activePlate.isCutout
                        ? 'object-contain p-10 drop-shadow-[0_24px_38px_rgba(36,33,38,0.22)]'
                        : 'object-cover'
                    }`}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top Controls: Position + Zoom + Lightbox */}
              <div className="absolute inset-x-3 top-3 z-[4] flex items-center justify-between gap-2">
                <span className="gallery-label !static">
                  {product.id} · {activePlate.label} ({activePlateIndex + 1}/{plates.length})
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-pressed={zoomed}
                    aria-label={zoomed ? 'Disable image magnification' : 'Magnify product view'}
                    className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(36,33,38,0.22)] bg-[#FAF8F4]/92 text-[#242126] backdrop-blur-sm hover:border-[#59376B]"
                  >
                    {zoomed ? <ZoomOut size={14} aria-hidden="true" /> : <ZoomIn size={14} aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen product gallery"
                    className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(36,33,38,0.22)] bg-[#FAF8F4]/92 text-[#242126] backdrop-blur-sm hover:border-[#59376B]"
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Prev / Next Overlay Buttons */}
              <button
                type="button"
                onClick={() => stepPlate(-1)}
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 z-[4] -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center border border-[rgba(36,33,38,0.2)] bg-[#FAF8F4]/90 text-[#242126] opacity-90 transition hover:border-[#59376B] hover:opacity-100"
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepPlate(1)}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 z-[4] -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center border border-[rgba(36,33,38,0.2)] bg-[#FAF8F4]/90 text-[#242126] opacity-90 transition hover:border-[#59376B] hover:opacity-100"
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <div className="gallery-foot">
                <span>{activePlate.caption}</span>
                <span>{product.packSize.value} {product.packSize.unit}</span>
              </div>
            </div>

            <div className="pdp-gallery__thumbs" role="group" aria-label="Product gallery views">
              {plates.map((plate, index) => (
                <button
                  key={plate.id}
                  type="button"
                  className="gallery-thumb group"
                  aria-pressed={activePlateIndex === index}
                  onClick={() => {
                    setZoomed(false);
                    setActivePlateIndex(index);
                  }}
                >
                  <div
                    className="relative h-full w-full overflow-hidden"
                    style={plate.isCutout ? { backgroundColor: study.softHex } : undefined}
                  >
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      sizes="140px"
                      className={`${plate.isCutout ? 'object-contain p-2' : 'object-cover'} transition-transform duration-300 group-hover:scale-105`}
                    />
                    <span className="gallery-thumb__label">{plate.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Product Details Column */}
          <div className="pdp-details">
            <Reveal>
              <p className="eyebrow" style={{ color: 'var(--text-secondary)' }}>
                <span className="eyebrow__index" style={{ color: study.accentHex }}>{product.id}</span>
                {study.category} · {product.format.listed}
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
                    <span>{added ? 'Added to Bag' : 'Add to Bag'}</span>
                  </button>
                </div>

                {/* Wishlist & Compare Row */}
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const nowSaved = toggleWishlist(product.id);
                      showAddToast(
                        nowSaved
                          ? `${product.displayName} saved to wishlist`
                          : `${product.displayName} removed from wishlist`,
                      );
                    }}
                    aria-pressed={saved}
                    className="button button--outline button--small flex-1"
                  >
                    <Heart size={14} fill={saved ? '#A83978' : 'none'} className={saved ? 'text-[#A83978]' : ''} aria-hidden="true" />
                    <span>{saved ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCompare(product.id)}
                    aria-pressed={comparing}
                    className={`button button--small flex-1 ${
                      comparing ? 'button--primary' : 'button--outline'
                    }`}
                  >
                    <GitCompare size={14} aria-hidden="true" />
                    <span>{comparing ? 'Added to Compare' : 'Compare Spec'}</span>
                  </button>
                </div>

                <span className="sr-only" role="status">
                  {added ? `${product.displayName} added to the shopping bag.` : ''}
                </span>
                <p className="pdp-detail-note" style={{ marginTop: '0.75rem' }}>
                  <strong>Demonstration only.</strong> Unbranded form silhouettes &amp; formulation texture plates shown while official Daisy packshots remain pending owner authorization.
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

        {/* Related Formulations */}
        {relatedProducts.length > 0 && (
          <section className="related" aria-labelledby="related-title">
            <div className="related__head">
              <h2 id="related-title">Complete your routine</h2>
              <Link className="text-link" href="/shop">View the Full Collection</Link>
            </div>
            <div className="related__grid">
              {relatedProducts.map((related) => {
                const relMedia = getProductMedia(related.id);
                return (
                  <Link
                    key={related.id}
                    className="related-card group"
                    href={`/product/${related.slug}`}
                    data-accent={related.id}
                    style={{ '--accent': relMedia.accentHex, '--accent-soft': relMedia.softHex } as CSSProperties}
                  >
                    <div className="relative aspect-[3/3.4] w-full overflow-hidden border border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]">
                      <Image
                        src={relMedia.primary}
                        alt={relMedia.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 bg-[#FAF8F4]/90 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[#242126]">
                        {related.id}
                      </span>
                      <span className="absolute bottom-2.5 left-2.5 h-10 w-8 border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4]/92 p-0.5">
                        <Image src={relMedia.cutout} alt="" fill sizes="36px" className="object-contain" />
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

      <RecentlyViewedSection excludeId={product.id} />

      {/* Fullscreen Lightbox Dialog */}
      <DialogPrimitive.Root open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="dialog-overlay !bg-[#161318]/85" style={{ zIndex: 110 }} />
          <DialogPrimitive.Content
            className="fixed inset-4 md:inset-8 flex flex-col border border-white/20 bg-[#FAF8F4] shadow-2xl"
            style={{ zIndex: 112 }}
            aria-describedby={undefined}
          >
            <div className="flex items-center justify-between border-b border-[rgba(36,33,38,0.14)] px-5 py-3.5">
              <DialogPrimitive.Title className="font-display text-xl font-normal text-[#242126]">
                {product.displayName} — {activePlate.label} ({activePlateIndex + 1}/{plates.length})
              </DialogPrimitive.Title>
              <DialogPrimitive.Close
                className="icon-button !text-[#242126]"
                aria-label="Close fullscreen gallery"
              >
                <X size={20} aria-hidden="true" />
              </DialogPrimitive.Close>
            </div>
            <div
              className="relative flex-1 overflow-hidden"
              style={{ background: activePlate.isCutout ? study.softHex : '#F1EAE1' }}
            >
              <Image
                src={activePlate.src}
                alt={activePlate.alt}
                fill
                sizes="95vw"
                className={activePlate.isCutout ? 'object-contain p-10' : 'object-contain p-4'}
              />
              <button
                type="button"
                onClick={() => stepPlate(-1)}
                aria-label="Previous fullscreen image"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[rgba(36,33,38,0.22)] bg-[#FAF8F4]/92 text-[#242126]"
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepPlate(1)}
                aria-label="Next fullscreen image"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[rgba(36,33,38,0.22)] bg-[#FAF8F4]/92 text-[#242126]"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center justify-between border-t border-[rgba(36,33,38,0.14)] px-5 py-3 text-xs text-[#5E5661]">
              <span>{activePlate.caption}</span>
              <span className="font-semibold uppercase tracking-[0.1em]">{product.packSize.value} {product.packSize.unit}</span>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      {/* Mobile sticky add-to-bag */}
      <div className={`pdp-sticky${showStickyBar ? ' is-visible' : ''}`}>
        <div className="pdp-sticky__meta">
          <span className="pdp-sticky__name">{product.displayName}</span>
          <span className="pdp-sticky__price">
            {formatPriceMinor(product.price.amountMinor)} · {product.packSize.value} {product.packSize.unit}
          </span>
        </div>
        <button
          className="button button--primary"
          onClick={handleAddToCart}
          disabled={!canAddMore(product.id, quantity)}
        >
          {added ? 'Added' : 'Add to Bag'}
        </button>
      </div>
      <div className="pdp-sticky-spacer" aria-hidden="true" />
    </div>
  );
}
