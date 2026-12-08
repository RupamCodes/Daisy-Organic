'use client';

import { Product } from '@/domains/products/types';
import { ProductCard } from '@/components/ui/product-card';
import { getAllProducts } from '@/domains/products/adapter';
import { Reveal } from '@/components/animation/reveal';

export default function ShopPage() {
  const products = Object.values(getAllProducts()) as unknown as Product[];

  return (
    <section className="py-16 sm:py-24" id="shop-section">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <Reveal className="mb-12 sm:mb-16">
          <h1 className="font-display font-light text-deep-orchid text-display-2 sm:text-display-3 mb-4">
            Shop
          </h1>
          <p className="text-secondary text-body max-w-2xl mx-auto">
            Browse our curated collection of organic skincare products.
          </p>
        </Reveal>

        {/* Product Grid — cards are visible by default; reveal is a
            transform-only progressive enhancement. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <Reveal key={product.id} trigger="view" delay={index * 0.05} className="group">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
