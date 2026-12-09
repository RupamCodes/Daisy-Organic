'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductCard } from '@/components/ui/product-card';
import { AnimatedDaisyEmblem } from '@/components/ui/bloom-graphics';
import { getAllProducts } from '@/domains/products/adapter';
import type { Product } from '@/domains/products/types';

gsap.registerPlugin(ScrollTrigger);

const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'face-treatment', label: 'Face Care' },
  { key: 'hair-care', label: 'Hair Care' },
] as const;

export function ProductCarouselSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTER_OPTIONS)[number]['key']>('all');
  const [progress, setProgress] = useState(25);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const prefersReduced = useReducedMotion();

  const allProducts = Object.values(getAllProducts()) as unknown as Product[];
  const products = filter === 'all' ? allProducts : allProducts.filter((p) => p.category === filter);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 0);
    setCanPrev(el.scrollLeft > 10);
    setCanNext(el.scrollLeft < maxScroll - 10);
    const pct = maxScroll > 0 ? 22 + (el.scrollLeft / maxScroll) * 78 : 100;
    setProgress(Math.min(100, Math.max(22, pct)));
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

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const headlineSpans = section.querySelectorAll('.bloom-line-mask > span');
      const cards = section.querySelectorAll('[data-carousel-item]');

      if (headlineSpans.length) {
        gsap.from(headlineSpans, {
          yPercent: 68,
          duration: 0.72,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      }

      if (cards.length) {
        gsap.from(cards, {
          y: 22,
          duration: 0.64,
          stagger: 0.065,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>('[data-carousel-item]')?.offsetWidth ?? 340;
    el.scrollBy({
      left: direction * (cardWidth + 28),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  // Smooth desktop pointer drag interaction (preserves normal click & touch swipe)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    const el = trackRef.current;
    if (!state.active || !el) return;
    const delta = e.clientX - state.startX;
    if (Math.abs(delta) > 6 && !state.moved) {
      state.moved = true;
      setDragging(true);
    }
    if (state.moved) {
      el.scrollLeft = state.scrollLeft - delta * 1.15;
    }
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 40);
  };

  return (
    <section
      ref={sectionRef}
      id="product-carousel"
      className="section overflow-x-clip border-b border-[rgba(36,33,38,0.08)] bg-[#FAF8F4]"
      aria-labelledby="carousel-heading"
    >
      <div className="container">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
              <AnimatedDaisyEmblem variant="butter" showHalo={false} className="h-4 w-4 shrink-0" />
              <span>Meet the Collection</span>
            </div>
            <h2 id="carousel-heading" className="title-1">
              <span className="bloom-line-mask block">
                <span>
                  Five everyday <em>picks.</em>
                </span>
              </span>
            </h2>
          </div>

          <div className="flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-3 lg:w-auto">
            <div
              className="relative inline-flex items-center gap-1 rounded-full bg-[#F3ECE2] p-1"
              role="group"
              aria-label="Filter collection"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isSelected = filter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setFilter(opt.key)}
                    aria-pressed={isSelected}
                    className={`relative z-[1] rounded-full px-3.5 py-1.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.1em] transition-colors ${
                      isSelected ? 'text-[#FAF8F4]' : 'text-[#5E5661] hover:text-[#242126]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="carousel-filter-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 -z-[1] rounded-full bg-[#59376B] shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {products.length > 2 && (
              <div className="hidden items-center gap-2 sm:flex" role="group" aria-label="Carousel navigation controls">
                <button
                  type="button"
                  onClick={() => scrollByStep(-1)}
                  disabled={!canPrev}
                  aria-label="Previous products"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4] text-[#242126] transition-all hover:border-[#59376B] hover:bg-[#E8D9F4] active:scale-95 disabled:opacity-30"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(1)}
                  disabled={!canNext}
                  aria-label="Next products"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4] text-[#242126] transition-all hover:border-[#59376B] hover:bg-[#E8D9F4] active:scale-95 disabled:opacity-30"
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            )}

            <Link
              href="/shop"
              className="group/shop inline-flex items-center gap-1.5 rounded-full border border-[#59376B]/25 px-4 py-1.5 font-ui text-xs font-semibold text-[#59376B] transition-colors hover:bg-[#E8D9F4]"
            >
              <span>Shop All</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover/shop:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={prefersReduced ? false : { opacity: 0.55, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0.45 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={endDrag}
              onClickCapture={(e) => {
                if (dragStateRef.current.moved) {
                  e.preventDefault();
                  e.stopPropagation();
                }
              }}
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
              className={`carousel-track relative flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59376B] ${
                dragging ? 'cursor-grabbing select-none' : 'lg:cursor-grab'
              }`}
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
          <div className="flex items-center gap-3">
            <div className="h-[2.5px] w-44 overflow-hidden rounded-full bg-[rgba(36,33,38,0.1)] sm:w-56" aria-hidden="true">
              <div
                className="h-full rounded-full bg-[#59376B] transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#5E5661] tabular-nums">
              {products.length} {products.length === 1 ? 'essential' : 'essentials'}
            </span>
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
