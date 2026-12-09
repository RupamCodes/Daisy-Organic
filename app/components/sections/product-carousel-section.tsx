'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/ui/product-card';
import { Reveal } from '@/components/animation/reveal';
import { getAllProducts } from '@/domains/products/adapter';
import type { Product } from '@/domains/products/types';

export function ProductCarouselSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(20);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const products = Object.values(getAllProducts()) as unknown as Product[];

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 0);
    setCanPrev(el.scrollLeft > 12);
    setCanNext(el.scrollLeft < maxScroll - 12);
    const pct = maxScroll > 0 ? 20 + (el.scrollLeft / maxScroll) * 80 : 100;
    setProgress(Math.min(100, Math.max(20, pct)));
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, []);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>('[data-carousel-item]')?.offsetWidth ?? 340;
    el.scrollBy({
      left: direction * (cardWidth + 24),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="product-carousel"
      className="section overflow-x-clip border-b border-[rgba(36,33,38,0.14)] bg-[#FAF8F4]"
      aria-labelledby="carousel-heading"
    >
      <div className="container">
        <Reveal trigger="view" className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow !mb-2">
              <span className="eyebrow__index">02</span>
              <span>The Complete Line</span>
            </p>
            <h2 id="carousel-heading" className="title-1">
              Shop the <em>Collection.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2" role="group" aria-label="Carousel navigation controls">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={!canPrev}
                aria-label="Previous products"
                className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(36,33,38,0.28)] bg-[#FAF8F4] text-[#242126] transition-colors hover:border-[#59376B] hover:bg-[#E6D9F2]/50 disabled:opacity-35"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={!canNext}
                aria-label="Next products"
                className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(36,33,38,0.28)] bg-[#FAF8F4] text-[#242126] transition-colors hover:border-[#59376B] hover:bg-[#E6D9F2]/50 disabled:opacity-35"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
            <Link href="/shop" className="text-link">
              View All 5 Formulations
            </Link>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Product collection carousel"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollByStep(1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollByStep(-1);
            }
          }}
          className="carousel-track relative flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59376B]"
        >
          {products.map((product) => (
            <div
              key={product.id}
              data-carousel-item
              className="w-[82vw] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[27.5%]"
            >
              <ProductCard product={product} eagerLoading />
            </div>
          ))}
        </div>

        {/* Scroll progress bar + honest visual attribution */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="h-[2px] w-full max-w-xs bg-[rgba(36,33,38,0.12)]" aria-hidden="true">
            <div
              className="h-full bg-[#59376B] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-ui text-[0.6875rem] uppercase tracking-[0.11em] text-[#5E5661]">
            Swipe or use arrows to browse · Packshots pending owner authorization
          </p>
        </div>
      </div>
    </section>
  );
}
