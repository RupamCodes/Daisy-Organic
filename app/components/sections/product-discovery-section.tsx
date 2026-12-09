'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ProductCard } from '@/components/ui/product-card';
import { ProductQuickView } from '@/components/ui/product-quick-view';
import { Reveal } from '@/components/animation/reveal';
import { Rosette } from '@/components/ui/rosette';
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
  const detailRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const study = getProductStudy(activeProduct);
  const product = getProductByID(activeProduct);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const detail = detailRef.current;
    const visual = visualRef.current;
    if (!detail || !visual) return;
    detail.dataset.transitioning = 'true';
    const animations = [
      detail.animate(
        [{ opacity: 0.25, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' },
      ),
      visual.animate(
        [{ opacity: 0.55, transform: 'scale(.985)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)' },
      ),
    ];
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      delete detail.dataset.transitioning;
    });
    return () => animations.forEach((animation) => animation.cancel());
  }, [activeProduct]);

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

  return (
    <section className="section discovery" id="product-discovery" aria-labelledby="discovery-title">
      <div className="container">
        <Reveal trigger="view" className="discovery__head">
          <div>
            <p className="eyebrow"><span className="eyebrow__index">02</span> The collection</p>
            <h2 className="title-1" id="discovery-title">Five studies in <em>everyday care.</em></h2>
          </div>
          <div className="discovery__intro">
            <p>Select a study to explore what the marketplace lists, what the owner still needs to confirm, and what this concept deliberately does not claim.</p>
            <p>Formats, ingredients and pack photography remain research records — not final product facts.</p>
          </div>
        </Reveal>

        <Reveal trigger="view">
          <div className="discovery__stage" data-discovery data-accent={activeProduct}>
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
                    <span className="discovery-tab__num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="discovery-tab__name"><strong>{item.name}</strong><span>{item.category} · {item.pack}</span></span>
                  </button>
                );
              })}
            </div>

            <div className="discovery__visual" data-accent={activeProduct} ref={visualRef}>
              <Rosette className="rosette" />
              <div className="discovery-frame">
                <span className="frame-id">{study.id}</span>
                <span className="frame-copy">Authorized packshot<br />reserved · {study.pack}</span>
              </div>
              <div className="discovery__visual-meta">
                <span>{study.name}</span>
                <span>Plate {study.id.slice(2)} / image pending</span>
              </div>
            </div>

            <div
              className="discovery__detail"
              id="discovery-panel"
              role="tabpanel"
              aria-labelledby={`discovery-tab-${activeProduct}`}
              aria-live="polite"
              data-accent={activeProduct}
              ref={detailRef}
            >
              <p className="eyebrow"><span className="eyebrow__index">{study.id}</span> {study.category} study</p>
              <h3>{study.name}</h3>
              <p className="detail-copy">{study.description}</p>
              <div className="product-meta-line"><span>{study.pack}</span><span className="dot" /><span>{study.format}</span></div>
              <div className="detail-tags">{study.concerns.slice(0, 3).map((concern) => <span className="tag tag--accent" key={concern}>{concern}</span>)}</div>
              <div className="price-pending">
                <span className="price-pending__value">₹{(product.price.amountMinor / 100).toFixed(2)}</span>
                <span className="price-pending__note">Synthetic demonstration value only. Consumer price and availability are not established.</span>
              </div>
              <div className="detail-actions">
                <Link className="button button--primary button--small" href={`/product/${product.slug}`}>View the study</Link>
                <ProductQuickView product={product} className="button button--outline button--small" />
              </div>
              <p className="detail-foot">{study.status}. Ingredients, directions, certification and current packaging remain unverified.</p>
            </div>
          </div>
          <div className="discovery__foot">
            <p>Research records only · not a consumer product feed</p>
            <div className="discovery__progress" aria-hidden="true">
              {PRODUCT_STUDIES.map((item) => <span className={item.id === activeProduct ? 'is-active' : ''} key={item.id} />)}
            </div>
          </div>
        </Reveal>

        <div className="discovery-shelf" aria-labelledby="discovery-shelf-title">
          <div className="discovery-shelf__head">
            <h3 id="discovery-shelf-title">On the demonstration shelf</h3>
            <p>Add items to the local demonstration bag or open a quick view. No order can be placed.</p>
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
