'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/product-card';
import { Reveal } from '@/components/animation/reveal';
import { DaisyFlowerMark } from '@/components/ui/joyful-botanicals';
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
      className="section overflow-x-clip border-b border-[rgba(36,33,38,0.08)] bg-[#FAF8F4]"
      aria-labelledby="carousel-heading"
    >
      <div className="container">
        <Reveal trigger="view" className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
              <DaisyFlowerMark variant="yellow" className="h-4 w-4 shrink-0" />
              <span>Meet the Collection</span>
            </div>
            <h2 id="carousel-heading" className="title-1">
              Five everyday <em>picks.</em>
            </h2>
          </div>

          <div className="flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-3 lg:w-auto">
            <div
              className="inline-flex items-center gap-1 rounded-full bg-[#F3ECE2] p-1"
              role="group"
              aria-label="Filter collection"
            >
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFilter(opt.key)}
                  aria-pressed={filter === opt.key}
                  className={`rounded-full px-3.5 py-1.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.1em] transition-all ${
                    filter === opt.key
                      ? 'bg-[#59376B] text-[#FAF8F4] shadow-sm'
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4] text-[#242126] transition-all hover:border-[#59376B] hover:bg-[#E8D9F4] disabled:opacity-30"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(1)}
                  disabled={!canNext}
                  aria-label="Next products"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4] text-[#242126] transition-all hover:border-[#59376B] hover:bg-[#E8D9F4] disabled:opacity-30"
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            )}

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#59376B]/25 px-4 py-1.5 font-ui text-xs font-semibold text-[#59376B] transition-colors hover:bg-[#E8D9F4]"
            >
              Shop All
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0.65, y: 6 }}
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
              className="carousel-track relative flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59376B]"
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  data-carousel-item
                  className="w-[78vw] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[27%]"
                >
                  <ProductCard product={product} eagerLoading />
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="h-[2px] w-full max-w-[14rem] rounded-full bg-[rgba(36,33,38,0.1)]" aria-hidden="true">
            <div
              className="h-full rounded-full bg-[#59376B] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-ui text-xs text-[#5E5661]">
            Verified P001–P002 supplier packshots &amp; AI studio studies alongside disclosed AI concepts —{' '}
            <Link href="/about#photography" className="font-semibold text-[#59376B] underline underline-offset-4 hover:text-[#A83978]">
              view full photography records
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
