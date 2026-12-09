'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent, type CSSProperties } from 'react';
import { ShoppingBag, ArrowRight, Heart, GitCompare, Check, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductQuickView } from '@/components/ui/product-quick-view';
import { Reveal } from '@/components/animation/reveal';
import { Rosette } from '@/components/ui/rosette';
import { useCart } from '@/domains/commerce/provider';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCompare } from '@/domains/commerce/compare-provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductByID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy, PRODUCT_STUDIES, type ProductStudyID } from '@/domains/products/presentation';
import { formatPriceMinor } from '@/lib/utils';

export function ProductDiscoverySection() {
  const [activeProduct, setActiveProduct] = useState<ProductStudyID>('P001');
  const [stageMode, setStageMode] = useState<'studio' | 'cutout'>('studio');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);

  const { addToCart, canAddMore } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const { showAddToast } = useCartDrawerCtx();

  const study = getProductStudy(activeProduct);
  const product = getProductByID(activeProduct);
  const media = getProductMedia(activeProduct);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const selectWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % PRODUCT_STUDIES.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + PRODUCT_STUDIES.length) % PRODUCT_STUDIES.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = PRODUCT_STUDIES.length - 1;
    const nextID = PRODUCT_STUDIES[next].id;
    setActiveProduct(nextID);
    document.getElementById(`discovery-tab-${nextID}`)?.focus();
  };

  if (!product) return null;

  const activeIndex = PRODUCT_STUDIES.findIndex((s) => s.id === activeProduct) + 1;
  const canAdd = canAddMore(product.id, 1);
  const saved = isSaved(product.id);
  const comparing = isComparing(product.id);

  const handleAddActive = () => {
    if (!canAdd) return;
    addToCart(product.id, 1);
    setJustAddedId(product.id);
    showAddToast(`${product.displayName} added to bag`);
    window.setTimeout(() => setJustAddedId(null), 1800);
  };

  return (
    <section
      className="section discovery transition-colors duration-500"
      id="product-discovery"
      aria-labelledby="discovery-title"
      data-accent={activeProduct}
      style={{ '--accent': study.accentHex, '--accent-soft': study.softHex } as CSSProperties}
    >
      <div className="container">
        <Reveal trigger="view" className="discovery__head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__index">03</span>
              <span>Signature Exhibition</span>
            </p>
            <h2 className="title-1" id="discovery-title">
              Five formulations in <em>focus.</em>
            </h2>
          </div>
          <div className="discovery__intro">
            <p>
              Select each product below to inspect its colour territory, texture environment, unbranded pack-form cutout,
              and verified listing details.
            </p>
            <p>
              Authentic brand packshots remain pending owner authorization; unverified format notes are clearly flagged.
            </p>
          </div>
        </Reveal>

        <Reveal trigger="view">
          <div className="discovery__stage" data-discovery data-accent={activeProduct}>
            {/* Left Index Selector */}
            <div className="discovery__index" role="tablist" aria-label="Choose a product formulation" aria-orientation="vertical">
              <div className="discovery__index-head">
                Collection Showcase · {String(activeIndex).padStart(2, '0')} / 05
              </div>
              {PRODUCT_STUDIES.map((item, index) => {
                const selected = item.id === activeProduct;
                const itemMedia = getProductMedia(item.id);
                return (
                  <button
                    className="discovery-tab"
                    type="button"
                    role="tab"
                    id={`discovery-tab-${item.id}`}
                    data-accent={item.id}
                    aria-selected={selected}
                    aria-controls="discovery-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveProduct(item.id)}
                    onKeyDown={(event) => selectWithKeyboard(event, index)}
                    key={item.id}
                  >
                    <span className="discovery-tab__thumb relative" aria-hidden="true">
                      <Image
                        src={itemMedia.thumb}
                        alt=""
                        width={44}
                        height={56}
                        loading="eager"
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span className="discovery-tab__name">
                      <span className="discovery-tab__num">{String(index + 1).padStart(2, '0')}</span>
                      <strong>{item.name}</strong>
                      <span>{item.category} · {item.pack}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Center Exhibition Visual Stage: Studio Environment + Interactive Pack-Form Silhouette Switcher */}
            <div className="discovery__visual transition-colors duration-500" data-accent={activeProduct}>
              <div className="discovery__visual-halo" aria-hidden="true" />
              <Rosette className="rosette" />

              {/* Stage View Toggle */}
              <div className="relative z-[4] mb-3 inline-flex border border-[rgba(36,33,38,0.18)] bg-[#FAF8F4]/92 p-0.5 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setStageMode('studio')}
                  className={`px-3 py-1 font-ui text-[0.6rem] font-bold uppercase tracking-[0.12em] transition-colors ${
                    stageMode === 'studio' ? 'bg-[#242126] text-[#FAF8F4]' : 'text-[#242126] hover:text-[#59376B]'
                  }`}
                >
                  Texture &amp; Vessel
                </button>
                <button
                  type="button"
                  onClick={() => setStageMode('cutout')}
                  className={`inline-flex items-center gap-1 px-3 py-1 font-ui text-[0.6rem] font-bold uppercase tracking-[0.12em] transition-colors ${
                    stageMode === 'cutout' ? 'bg-[#242126] text-[#FAF8F4]' : 'text-[#242126] hover:text-[#59376B]'
                  }`}
                >
                  <Layers size={11} aria-hidden="true" /> Pack Cutout Ref
                </button>
              </div>

              <div className="discovery__photo-frame">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${study.id}-${stageMode}`}
                    initial={reducedMotion ? false : { opacity: 0.35, clipPath: 'inset(5% 0% 5% 0%)', scale: 1.04 }}
                    animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0.25, scale: 0.98 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.44, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                    style={stageMode === 'cutout' ? { backgroundColor: media.softHex } : undefined}
                  >
                    <Image
                      src={stageMode === 'cutout' ? media.cutout : media.primary}
                      alt={stageMode === 'cutout' ? media.cutoutAlt : media.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={
                        stageMode === 'cutout'
                          ? 'object-contain p-7 drop-shadow-[0_22px_36px_rgba(36,33,38,0.24)]'
                          : 'object-cover'
                      }
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Crisp floating cutout thumbnail badge in studio mode */}
                {stageMode === 'studio' && (
                  <button
                    type="button"
                    onClick={() => setStageMode('cutout')}
                    title="Inspect unbranded pack-form cutout silhouette"
                    className="absolute bottom-11 right-3 z-[4] flex flex-col items-center gap-1 border border-[rgba(36,33,38,0.2)] bg-[#FAF8F4]/92 p-1.5 backdrop-blur-md transition-transform hover:scale-105"
                  >
                    <span className="relative h-14 w-11">
                      <Image src={media.cutout} alt="" fill sizes="52px" className="object-contain" />
                    </span>
                    <span className="font-ui text-[0.52rem] font-bold uppercase tracking-[0.1em] text-[#242126]">
                      {study.pack} ref
                    </span>
                  </button>
                )}

                <span className="discovery__visual-pill">
                  <span>{study.id} · {stageMode === 'cutout' ? 'Unbranded Form Cutout' : 'Formulation Plate'}</span>
                  <span>Packshot pending</span>
                </span>
              </div>

              <div className="discovery__visual-meta">
                <span>{study.moodLabel}</span>
                <span>{study.pack} · {study.format}</span>
              </div>
            </div>

            {/* Right Editorial Details & Commerce Controls */}
            <div
              className="discovery__detail"
              id="discovery-panel"
              role="tabpanel"
              aria-labelledby={`discovery-tab-${activeProduct}`}
              aria-live="polite"
              data-accent={activeProduct}
              ref={detailRef}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={study.id}
                  initial={reducedMotion ? false : { opacity: 0.4, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0.3, y: -6 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full w-full flex-col items-start gap-4"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <p className="eyebrow">
                      <span className="eyebrow__index">{study.id}</span>
                      <span>{study.category}</span>
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-pressed={saved}
                        aria-label={saved ? `Remove ${product.displayName} from wishlist` : `Save ${product.displayName} to wishlist`}
                        className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(36,33,38,0.18)] text-[#242126] transition-colors hover:border-[#A83978] hover:text-[#A83978]"
                      >
                        <Heart size={14} fill={saved ? '#A83978' : 'none'} className={saved ? 'text-[#A83978]' : ''} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        aria-pressed={comparing}
                        aria-label={comparing ? `Remove ${product.displayName} from compare` : `Add ${product.displayName} to compare`}
                        className={`inline-flex h-8 items-center gap-1 border px-2 font-ui text-[0.58rem] font-bold uppercase tracking-[0.1em] transition-colors ${
                          comparing
                            ? 'border-[#59376B] bg-[#59376B] text-[#FAF8F4]'
                            : 'border-[rgba(36,33,38,0.18)] text-[#242126] hover:border-[#59376B]'
                        }`}
                      >
                        <GitCompare size={12} aria-hidden="true" />
                        <span>{comparing ? 'Comparing' : 'Compare'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Text-masked title reveal */}
                  <div className="overflow-hidden">
                    <motion.h3
                      initial={reducedMotion ? false : { y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: reducedMotion ? 0.01 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {study.name}
                    </motion.h3>
                  </div>

                  <p className="detail-copy">{study.description}</p>

                  <div className="product-meta-line">
                    <span>{study.pack}</span>
                    <span className="dot" />
                    <span>{study.format}</span>
                    {product.format.conflict && (
                      <>
                        <span className="dot" />
                        <span className="text-[#8A5A18]">Format unconfirmed</span>
                      </>
                    )}
                  </div>

                  <div className="detail-tags">
                    {study.concerns.slice(0, 3).map((concern) => (
                      <span className="tag tag--accent" key={concern}>{concern}</span>
                    ))}
                  </div>

                  <div className="price-pending">
                    <span className="price-pending__value">{formatPriceMinor(product.price.amountMinor)}</span>
                    <span className="price-pending__note">
                      Synthetic demonstration value · Consumer MRP and stock are not established.
                    </span>
                  </div>

                  <div className="detail-actions">
                    <button
                      type="button"
                      className="button button--primary button--small"
                      disabled={!canAdd}
                      onClick={handleAddActive}
                    >
                      {justAddedId === product.id ? <Check size={14} aria-hidden="true" /> : <ShoppingBag size={14} aria-hidden="true" />}
                      <span>{justAddedId === product.id ? 'Added to Bag' : 'Add to Bag'}</span>
                    </button>
                    <ProductQuickView product={product} className="button button--outline button--small" />
                  </div>

                  <Link
                    href={`/product/${product.slug}`}
                    className="text-link !min-h-[2rem] text-xs"
                  >
                    Explore Product Details <ArrowRight size={13} aria-hidden="true" />
                  </Link>

                  <p className="detail-foot">
                    {study.status}. Ingredients, directions, and official packaging remain unverified.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="discovery__foot">
            <p>Unbranded form references &amp; formulation plates shown pending authorized brand packshots</p>
            <div className="discovery__progress" aria-hidden="true">
              {PRODUCT_STUDIES.map((item) => (
                <span className={item.id === activeProduct ? 'is-active' : ''} key={item.id} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
