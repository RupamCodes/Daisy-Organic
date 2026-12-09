'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent, type CSSProperties } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/ui/product-card';
import { ProductQuickView } from '@/components/ui/product-quick-view';
import { Reveal } from '@/components/animation/reveal';
import { Rosette } from '@/components/ui/rosette';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductByID } from '@/domains/products/adapter';
import { getProductStudy, PRODUCT_STUDIES, type ProductStudyID } from '@/domains/products/presentation';

const PRODUCT_GROUPS: Record<ProductStudyID, ProductStudyID[]> = {
  P001: ['P001', 'P005', 'P002'],
  P002: ['P002', 'P001', 'P003'],
  P003: ['P003', 'P002', 'P004'],
  P004: ['P004', 'P003', 'P005'],
  P005: ['P005', 'P001', 'P004'],
};

export function ProductDiscoverySection() {
  const [activeProduct, setActiveProduct] = useState<ProductStudyID>('P001');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);
  const { addToCart, canAddMore } = useCart();
  const { showAddToast } = useCartDrawerCtx();

  const study = getProductStudy(activeProduct);
  const product = getProductByID(activeProduct);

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

  const canAdd = canAddMore(product.id, 1);
  const handleAddActive = () => {
    if (!canAdd) return;
    addToCart(product.id, 1);
    setJustAddedId(product.id);
    showAddToast(`${product.displayName} added to bag`);
    window.setTimeout(() => setJustAddedId(null), 1800);
  };

  return (
    <section
      className="section discovery"
      id="product-discovery"
      aria-labelledby="discovery-title"
      data-accent={activeProduct}
      style={{ '--accent': study.accentHex, '--accent-soft': study.softHex } as CSSProperties}
    >
      <div className="container">
        <Reveal trigger="view" className="discovery__head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__index">02</span>
              <span>The collection exhibition</span>
            </p>
            <h2 className="title-1" id="discovery-title">
              Five studies in <em>everyday care.</em>
            </h2>
          </div>
          <div className="discovery__intro">
            <p>
              Select each formulation study to inspect its conceptual visual mood, marketplace details, and unresolved format notes.
            </p>
            <p>
              Visual environments are original concept photography — genuine brand packshots remain pending owner authorization.
            </p>
          </div>
        </Reveal>

        <Reveal trigger="view">
          <div className="discovery__stage" data-discovery data-accent={activeProduct}>
            {/* Left Index Selector (desktop vertical list / mobile tactile switcher) */}
            <div className="discovery__index" role="tablist" aria-label="Choose a product study" aria-orientation="vertical">
              <div className="discovery__index-head">Index / five studies</div>
              {PRODUCT_STUDIES.map((item, index) => {
                const selected = item.id === activeProduct;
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
                    <span className="discovery-tab__thumb" aria-hidden="true">
                      <Image
                        src={item.image}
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

            {/* Center Signature Visual Stage */}
            <div className="discovery__visual" data-accent={activeProduct}>
              <div className="discovery__visual-halo" aria-hidden="true" />
              <Rosette className="rosette" />

              <div className="discovery__photo-frame">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={study.id}
                    initial={reducedMotion ? false : { opacity: 0.4, clipPath: 'inset(6% 0% 6% 0%)', scale: 1.05 }}
                    animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0.3, scale: 0.98 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={study.image}
                      alt={study.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="discovery__visual-pill">
                  <span>{study.id} · Concept Atmosphere</span>
                  <span>Packshot pending</span>
                </span>
              </div>

              <div className="discovery__visual-meta">
                <span>{study.moodLabel}</span>
                <span>{study.pack} · {study.format}</span>
              </div>
            </div>

            {/* Right Editorial Details & Instant Bag Actions */}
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
                  <p className="eyebrow">
                    <span className="eyebrow__index">{study.id}</span>
                    <span>{study.category} study</span>
                  </p>
                  <h3>{study.name}</h3>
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
                    <span className="price-pending__value">₹{(product.price.amountMinor / 100).toFixed(2)}</span>
                    <span className="price-pending__note">
                      Synthetic demonstration value only. Consumer MRP and stock are not established.
                    </span>
                  </div>
                  <div className="detail-actions">
                    <button
                      type="button"
                      className="button button--primary button--small"
                      disabled={!canAdd}
                      onClick={handleAddActive}
                    >
                      <ShoppingBag size={14} aria-hidden="true" />
                      {justAddedId === product.id ? 'Added to bag' : 'Add to bag'}
                    </button>
                    <ProductQuickView product={product} className="button button--outline button--small" />
                  </div>
                  <Link
                    href={`/product/${product.slug}`}
                    className="text-link !min-h-[2rem] text-xs"
                  >
                    Open full product study <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <p className="detail-foot">
                    {study.status}. Ingredients, directions, certification and current packaging remain unverified.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="discovery__foot">
            <p>Research records only · concept photography shown pending official brand packshots</p>
            <div className="discovery__progress" aria-hidden="true">
              {PRODUCT_STUDIES.map((item) => (
                <span className={item.id === activeProduct ? 'is-active' : ''} key={item.id} />
              ))}
            </div>
          </div>
        </Reveal>

        <div className="discovery-shelf" aria-labelledby="discovery-shelf-title">
          <div className="discovery-shelf__head">
            <h3 id="discovery-shelf-title">Curated demonstration shelf</h3>
            <p>Add studies to the local demonstration bag or open a quick view. No genuine order can be placed.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {PRODUCT_GROUPS[activeProduct].map((id, index) => {
              const item = getProductByID(id);
              if (!item) return null;
              return (
                <Reveal key={id} trigger="view" delay={index * 0.05}>
                  <ProductCard product={item} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
