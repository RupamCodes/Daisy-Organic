'use client';

import { ProductCard } from '@/components/ui/product-card';
import { getAllProducts } from '@/domains/products/adapter';
import { Product } from '@/domains/products/types';
import { Reveal } from '@/components/animation/reveal';
import { useState, useEffect, useRef } from 'react';

const PRODUCTS = [
  { id: 'P001', displayName: 'Anti Pimple Cream', packSize: 'Face · 50 g' },
  { id: 'P002', displayName: 'De Pigmentation Cream', packSize: 'Face · 50 g' },
  { id: 'P003', displayName: 'Anti Acne Cream / Gel', packSize: 'Face · 50 g' },
  { id: 'P004', displayName: 'Spot Reducer Face Lotion', packSize: 'Face · 50 g' },
  { id: 'P005', displayName: 'Hair Fall Resistance Shampoo', packSize: 'Hair · 200 ml' },
];

const PRODUCT_ACCENT_COLORS = {
  P001: 'bg-petal-magenta',
  P002: 'bg-rose',
  P003: 'bg-mineral-cyan',
  P004: 'bg-deep-orchid',
  P005: 'bg-deep-sage',
} as const;

const PRODUCT_CONCERNS = {
  P001: { primary: 'Breakouts', secondary: 'clarity' },
  P002: { primary: 'Tone', secondary: 'dark spots' },
  P003: { primary: 'Cream vs gel', secondary: 'clarification pending' },
  P004: { primary: 'Spots', secondary: 'blemishes' },
  P005: { primary: 'Hair', secondary: 'shampoo vs oil' },
} as const;

export function ProductDiscoverySection() {
  const [activeProduct, setActiveProduct] = useState('P001');
  const [displayedProducts, setDisplayedProducts] = useState<string[]>(['P001', 'P002', 'P003', 'P004', 'P005']);
  const products = Object.values(getAllProducts()) as unknown as Product[];

  const productsByActive = {
    P001: ['P001', 'P005', 'P002'],
    P002: ['P002', 'P001', 'P003'],
    P003: ['P003', 'P002', 'P004'],
    P004: ['P004', 'P003', 'P005'],
    P005: ['P005', 'P001', 'P004'],
  };

  const activeProducts = productsByActive[activeProduct as keyof typeof productsByActive] || ['P001'];

  return (
    <section className="py-16 sm:py-24 bg-porcelain" id="product-discovery">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <Reveal trigger="view" className="text-center mb-12 sm:mb-16">
          <h2 className="font-display font-light text-deep-orchid text-display-2 sm:text-display-3 mb-4">
            Product Discovery
          </h2>
          <p className="text-secondary text-body max-w-2xl mx-auto">
            Carefully curated formulations for everyday beauty care.
          </p>
        </Reveal>

        {/* Interactive Product Tabs */}
        <Reveal trigger="view" className="mb-12">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8" role="tablist" aria-label="Choose a product study">
            {PRODUCTS.map((product, index) => {
              const isActive = activeProduct === product.id;
              const accentClass = PRODUCT_ACCENT_COLORS[product.id as keyof typeof PRODUCT_ACCENT_COLORS];
              const concerns = PRODUCT_CONCERNS[product.id as keyof typeof PRODUCT_CONCERNS];

              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  id={`discovery-tab-${product.id}`}
                  aria-selected={isActive}
                  aria-controls="discovery-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveProduct(product.id)}
                  className={`
                    discovery-tab flex items-center gap-3 px-4 py-2 rounded-none
                    transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring
                    ${isActive ? `bg-${accentClass} text-porcelain` : 'bg-white text-editorial-ink hover:bg-border-subtle'}
                  `}
                >
                  <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-porcelain' : 'bg-editorial-ink'}`} aria-hidden="true" />
                  <div className="flex flex-col text-left">
                    <span className="font-ui font-medium text-sm">{product.displayName}</span>
                    <span className="text-xs opacity-70">{product.packSize}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Product Concern Tags */}
          {(() => {
            const concerns = PRODUCT_CONCERNS[activeProduct as keyof typeof PRODUCT_CONCERNS];
            if (!concerns) return null;
            return (
              <div className="flex gap-2 mb-6">
                <span className="text-xs font-ui text-secondary">{concerns.primary}</span>
                <span className="text-xs text-secondary opacity-50">·</span>
                <span className="text-xs text-secondary">{concerns.secondary}</span>
              </div>
            );
          })()}
        </Reveal>

        {/* Product Cards Grid */}
        <Reveal trigger="view" className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {activeProducts.map((productId, index) => {
              const product = products.find((p) => p.id === productId);
              if (!product) return null;

              return (
                <Reveal key={productId} trigger="view" delay={index * 0.05} className="group">
                  <ProductCard product={product} />
                </Reveal>
              );
            })}
          </div>
        </Reveal>

        {/* Product Index */}
        <Reveal trigger="view">
          <div className="border-t border-border-subtle pt-12">
            <h3 className="font-display font-light text-deep-orchid text-display-3 mb-8">
              The collection, considered.
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {PRODUCTS.map((product, index) => {
                const accentClass = PRODUCT_ACCENT_COLORS[product.id as keyof typeof PRODUCT_ACCENT_COLORS];

                return (
                  <a
                    key={product.id}
                    href={`/product/${product.id.toLowerCase()}`}
                    className={`index-row group flex items-center gap-4 p-3 rounded-none transition-all
                      ${product.id === activeProduct ? `bg-${accentClass}/10` : 'hover:bg-border-subtle/50'}`}
                    style={{ '--row-accent': `var(--color-${product.id.toLowerCase().slice(1)})`, '--row-soft': 'rgba(168, 57, 120, 0.05)' } as React.CSSProperties}
                  >
                    <span className={`text-xs font-ui font-medium w-6 ${product.id === activeProduct ? 'text-' + accentClass.split('-')[1] : 'text-secondary'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-light text-deep-orchid text-base group-hover:text-petal-magenta transition-colors">
                      {product.displayName}
                    </span>
                    <span className="hidden sm:inline text-xs text-secondary gap-2">
                      {(PRODUCT_CONCERNS as Record<string, { primary: string; secondary: string }>)[product.id]?.primary || 'Product'} ·
                      {product.packSize}
                    </span>
                    <span className="ml-auto hidden sm:inline text-xs text-secondary">
                      ₹{(getAllProducts()[product.id as keyof ReturnType<typeof getAllProducts>].price.amountMinor / 100).toFixed(2)}
                    </span>
                    <span className="hidden sm:block text-secondary opacity-60" aria-hidden="true">
                      →
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}