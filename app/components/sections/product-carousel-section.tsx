'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/product-card';
import { Reveal } from '@/components/animation/reveal';
import { getAllProducts } from '@/domains/products/adapter';
import type { Product } from '@/domains/products/types';

const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'face-treatment', label: 'Face Care' },
  { key: 'hair-care', label: 'Hair Care' },
] as const;

export function ProductCarouselSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof FILTER_OPTIONS)[number]['key']>('all');
  const [progress, setProgress] = useState(25);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const allProducts = Object.values(getAllProducts()) as unknown as Product[];
  const products = filter === 'all' ? allProducts : allProducts.filter((p) => p.category === filter);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 0);
    setCanPrev(el.scrollLeft > 10);
    setCanNext(el.scrollLeft < maxScroll - 10);
    const pct = maxScroll > 0 ? 25 + (el.scrollLeft / maxScroll) * 75 : 100;
    setProgress(Math.min(100, Math.max(25, pct)));
  };

  useEffect(() => {
    const el = trackRef.current;
    if (el) el.scrollLeft = 0;
    const id = window.requestAnimationFrame(updateScrollState);
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [filter]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>('[data-carousel-item]')?.offsetWidth ?? 340;
    el.scrollBy({
      left: direction * (cardWidth + 28),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="product-carousel"
      className="section overflow-x-clip border-b border-[rgba(36,33,38,0.1)] bg-[#FAF8F4]"
      aria-labelledby="carousel-heading"
    >
      <div className="container">
        <Reveal trigger="view" className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow !mb-2.5 text-[#5E5661]">
              <span>Discover the Collection</span>
            </p>
            <h2 id="carousel-heading" className="title-1">
              Five daily <em>formulations.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 w-full lg:w-auto">
            <div className="flex items-center gap-1 border-b border-[rgba(36,33,38,0.14)] pb-1" role="group" aria-label="Filter collection">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFilter(opt.key)}
                  aria-pressed={filter === opt.key}
                  className={`px-3 py-1 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    filter === opt.key
                      ? 'text-[#59376B] underline underline-offset-4'
                      : 'text-[#5E5661] hover:text-[#242126]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {products.length > 2 && (
              <div className="hidden sm:flex items-center gap-2" role="group" aria-label="Carousel navigation controls">
                <button
                  type="button"
                  onClick={() => scrollByStep(-1)}
                  disabled={!canPrev}
                  aria-label="Previous products"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(36,33,38,0.2)] bg-[#FAF8F4] text-[#242126] transition-colors hover:border-[#59376B] hover:text-[#59376B] disabled:opacity-30"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(1)}
                  disabled={!canNext}
                  aria-label="Next products"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(36,33,38,0.2)] bg-[#FAF8F4] text-[#242126] transition-colors hover:border-[#59376B] hover:text-[#59376B] disabled:opacity-30"
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            )}

            <Link href="/shop" className="text-link">
              View Shop
            </Link>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0.6, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.5 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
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
              className="carousel-track relative flex gap-7 overflow-x-auto pb-4 snap-x snap-mandatory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59376B]"
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  data-carousel-item
                  className="w-[80vw] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[27%]"
                >
                  <ProductCard product={product} eagerLoading />
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="h-[1px] w-full max-w-[14rem] bg-[rgba(36,33,38,0.12)]" aria-hidden="true">
            <div
              className="h-full bg-[#59376B] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-ui text-[0.7rem] text-[#5E5661]">
            Formulation &amp; botanical studies shown while{' '}
            <Link href="/about#photography" className="underline underline-offset-4 hover:text-[#59376B]">
              official packshots await owner authorization
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
