'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { ArrowRight, Check, ShoppingBag, Heart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from '@/components/animation/reveal';
import { useCart } from '@/domains/commerce/provider';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductByID, type ProductID } from '@/domains/products/adapter';
import {
  getProductMedia,
  LOOKBOOK_HOTSPOTS,
  LOOKBOOK_RANGE_IMAGE,
} from '@/domains/products/media';
import { formatPriceMinor } from '@/lib/utils';

export function ShopTheLookSection() {
  const [selectedId, setSelectedId] = useState<ProductID>('P001');
  const [addedId, setAddedId] = useState<string | null>(null);

  const { addToCart, canAddMore } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const { showAddToast } = useCartDrawerCtx();

  const product = getProductByID(selectedId) ?? getProductByID('P001')!;
  const media = getProductMedia(product.id);
  const canAdd = canAddMore(product.id, 1);
  const saved = isSaved(product.id);

  const handleAdd = () => {
    if (!canAdd) return;
    addToCart(product.id, 1);
    setAddedId(product.id);
    showAddToast(`${product.displayName} added to bag`);
    window.setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <section
      id="lookbook"
      className="section border-b border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]/70"
      aria-labelledby="lookbook-heading"
    >
      <div className="container">
        <Reveal trigger="view" className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow !mb-2">
              <span className="eyebrow__index">04</span>
              <span>Interactive Lineup</span>
            </p>
            <h2 id="lookbook-heading" className="title-1">
              Shop the <em>Complete Shelf.</em>
            </h2>
          </div>
          <p className="font-ui text-sm leading-relaxed text-[#5E5661] lg:justify-self-end lg:max-w-[44ch]">
            Explore all five unbranded pack silhouettes standing on the studio bench. Select any marker to inspect
            format, pack size, and availability details.
          </p>
        </Reveal>

        <Reveal trigger="view">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_0.85fr] lg:items-stretch">
            {/* Composited 5-product Studio Shelf with calibrated Hotspots */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[rgba(36,33,38,0.18)] bg-[#EAE1D6]">
              <Image
                src={LOOKBOOK_RANGE_IMAGE}
                alt="Daisy Organic five-product unbranded studio lineup displaying P001 through P004 50 g face tubes and P005 200 ml hair bottle on limestone bench"
                fill
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="object-cover"
              />

              {LOOKBOOK_HOTSPOTS.map((spot, idx) => {
                const isSelected = spot.productId === selectedId;
                const spotProduct = getProductByID(spot.productId);
                return (
                  <button
                    key={spot.productId}
                    type="button"
                    onClick={() => setSelectedId(spot.productId)}
                    aria-pressed={isSelected}
                    aria-label={`Inspect ${spotProduct?.displayName ?? spot.productId} (${spot.note})`}
                    style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                    className={`lookbook-hotspot group -translate-x-1/2 -translate-y-1/2 ${
                      isSelected ? 'is-active' : ''
                    }`}
                  >
                    <span className="lookbook-hotspot__ring" aria-hidden="true" />
                    <span className="lookbook-hotspot__dot">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="lookbook-hotspot__tooltip hidden xl:block">
                      {spot.productId} · {spotProduct?.packSize.value} {spotProduct?.packSize.unit}
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-3 left-3 z-[2] bg-[#FAF8F4]/92 px-3 py-1.5 font-ui text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-[#242126] backdrop-blur-sm">
                Unbranded Form-Factor Map · Packshots Pending
              </div>
            </div>

            {/* Active Hotspot Inspector Panel */}
            <aside
              id="lookbook-card"
              aria-live="polite"
              className="flex flex-col justify-between border border-[rgba(36,33,38,0.18)] bg-[#FAF8F4] p-5 md:p-7"
              style={{ '--accent': media.accentHex, '--accent-soft': media.softHex } as CSSProperties}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0.4, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.4, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[rgba(36,33,38,0.12)] pb-3">
                      <span className="inline-flex items-center gap-1.5 font-ui text-[0.65rem] font-bold uppercase tracking-[0.14em]" style={{ color: media.accentHex }}>
                        <Sparkles size={12} aria-hidden="true" />
                        {product.id} · {product.category === 'face-treatment' ? 'Face Care' : 'Hair Care'}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={saved ? `Remove ${product.displayName} from wishlist` : `Save ${product.displayName} to wishlist`}
                        aria-pressed={saved}
                        className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(36,33,38,0.18)] text-[#242126] hover:border-[#A83978] hover:text-[#A83978]"
                      >
                        <Heart size={14} fill={saved ? '#A83978' : 'none'} className={saved ? 'text-[#A83978]' : ''} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-[5.5rem_1fr] gap-4 items-center">
                      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]">
                        <Image
                          src={media.thumb}
                          alt={media.alt}
                          fill
                          sizes="100px"
                          className="object-cover"
                        />
                        <span className="absolute bottom-1 right-1 h-7 w-5 bg-[#FAF8F4]/92 p-[1px]">
                          <Image src={media.cutout} alt="" fill sizes="24px" className="object-contain" />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-normal leading-tight text-[#242126]">
                          {product.displayName}
                        </h3>
                        <p className="mt-1 font-ui text-xs uppercase tracking-[0.09em] text-[#5E5661]">
                          {product.packSize.value} {product.packSize.unit} · {product.format.listed}
                        </p>
                        {product.format.conflict && (
                          <p className="mt-1.5 font-ui text-[0.6875rem] font-medium text-[#8A5A18]">
                            {product.id === 'P003' ? 'Format note: Cream vs Gel pending' : 'Format note: Shampoo vs Oil pending'}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.concernTags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag tag--accent" style={{ color: media.accentHex }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[rgba(36,33,38,0.12)] pt-4">
                    <div className="mb-3 flex items-baseline justify-between gap-2">
                      <div>
                        <strong className="font-display text-2xl font-normal text-[#242126]">
                          {formatPriceMinor(product.price.amountMinor)}
                        </strong>
                        <span className="ml-1.5 font-ui text-[0.625rem] uppercase tracking-[0.1em] text-[#5E5661]">
                          demo value
                        </span>
                      </div>
                      <span className="font-ui text-[0.625rem] uppercase tracking-[0.1em] text-[#5E5661]">
                        Packshot pending
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        className="button button--primary button--small flex-1"
                        disabled={!canAdd}
                        onClick={handleAdd}
                      >
                        {addedId === product.id ? <Check size={14} aria-hidden="true" /> : <ShoppingBag size={14} aria-hidden="true" />}
                        <span>{addedId === product.id ? 'Added to Bag' : 'Add to Bag'}</span>
                      </button>
                      <Link href={`/product/${product.slug}`} className="button button--outline button--small">
                        Details <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </aside>
          </div>

          {/* Mobile / Quick Selector Pill Strip */}
          <div className="mt-4 grid grid-cols-5 gap-2 lg:hidden" role="group" aria-label="Select lineup item">
            {LOOKBOOK_HOTSPOTS.map((spot, idx) => {
              const isSelected = spot.productId === selectedId;
              const spotMedia = getProductMedia(spot.productId);
              return (
                <button
                  key={spot.productId}
                  type="button"
                  onClick={() => setSelectedId(spot.productId)}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center gap-1 border p-1.5 text-center transition-colors ${
                    isSelected
                      ? 'border-[#59376B] bg-[#FAF8F4]'
                      : 'border-[rgba(36,33,38,0.16)] bg-[#FAF8F4]/60'
                  }`}
                >
                  <span className="relative h-10 w-8">
                    <Image src={spotMedia.cutout} alt="" fill sizes="40px" className="object-contain" />
                  </span>
                  <span className="font-ui text-[0.58rem] font-bold uppercase tracking-[0.08em] text-[#242126]">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
