'use client';

import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/animation/reveal';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';

const PRODUCT_ACCENT_COLORS = {
  P001: 'bg-petal-magenta',
  P002: 'bg-rose',
  P003: 'bg-mineral-cyan',
  P004: 'bg-deep-orchid',
  P005: 'bg-deep-sage',
} as const;

const PRODUCTS = [
  { id: 'P001', displayName: 'Anti Pimple Cream', packSize: 'Face · 50 g' },
  { id: 'P002', displayName: 'De Pigmentation Cream', packSize: 'Face · 50 g' },
  { id: 'P003', displayName: 'Anti Acne Cream / Gel', packSize: 'Face · 50 g' },
  { id: 'P004', displayName: 'Spot Reducer Face Lotion', packSize: 'Face · 50 g' },
  { id: 'P005', displayName: 'Hair Fall Resistance Shampoo', packSize: 'Hair · 200 ml' },
];

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const specimenRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const specimen = specimenRef.current;
    if (!hero || !specimen) return;

    let lastScrollY = window.scrollY;
    let animationFrameId: number;

    const handleScroll = () => {
      lastScrollY = window.scrollY;
    };

    const updateParallax = () => {
      if (!specimen) return;
      const parallax = lastScrollY * 0.035;
      specimen.style.transform = `translateY(${parallax}px)`;
      animationFrameId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animationFrameId = requestAnimationFrame(updateParallax);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const currentProduct = PRODUCTS[0]; // P001
  const accentColor = PRODUCT_ACCENT_COLORS[currentProduct.id as keyof typeof PRODUCT_ACCENT_COLORS] || 'bg-deep-orchid';

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-porcelain"
      id="hero-section"
    >
      <div className="container mx-auto px-4 pt-8 sm:pt-12 lg:pt-16 relative z-10">
        <div className="home-hero__grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-center">
          {/* Hero Copy */}
          <Reveal className="home-hero__copy text-center lg:text-left">
            <p className="eyebrow mb-4 sm:mb-6">
              <span className="eyebrow__index">01</span> A study in everyday care
            </p>
            <h1 className="display-1 home-hero__title mb-6 sm:mb-8" id="hero-title">
              <span className="line-mask"><span>Care, in</span></span>
              <span className="line-mask"><span><em>full bloom.</em></span></span>
            </h1>
            <p className="home-hero__lede text-body-large mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
              The Art of Everyday Care — five essentials, one quiet standard.
            </p>
            <div className="home-hero__actions mb-6">
              <Button variant="primary" size="lg">
                <a href="/shop">Explore the collection</a>
              </Button>
            </div>
            <p className="home-hero__micro text-xs text-secondary">
              <span>[CONCEPT] Unofficial demonstration. Product images pending authorization.</span>
            </p>
          </Reveal>

          {/* Hero Art / Campaign Image */}
          <Reveal delay={0.15} className="home-hero__art">
            <div
              ref={specimenRef}
              className="hero-specimen w-full relative"
              aria-label="Cinematic hero campaign artwork"
            >
              {/* Campaign Image - Desktop */}
              <div className="hidden lg:block relative aspect-[12/7] overflow-hidden">
                <Image
                  src="/assets/hero/hero-desktop.svg"
                  alt="Luxurious botanical beauty composition with sculptural fabric forms in porcelain and soft lilac"
                  fill
                  priority
                  sizes="(max-width: 1440px) 100vw, 50vw"
                  className="object-cover"
                  quality={100}
                />
                {/* Product cutout zone - reserved transparent area for future authentic product PNG */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  aria-hidden="true"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, transparent 100%)',
                  }}
                />
              </div>

              {/* Campaign Image - Mobile */}
              <div className="lg:hidden relative aspect-[9/16] overflow-hidden">
                <Image
                  src="/assets/hero/hero-mobile.svg"
                  alt="Vertical botanical composition with flowing fabric forms, single elegant stem gesture"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                  quality={100}
                />
                {/* Product cutout zone */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  aria-hidden="true"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, transparent 100%)',
                  }}
                />
              </div>

              {/* Product Specimen Frame (fallback when no campaign image) */}
              <div className="lg:hidden relative">
                <div
                  className="hero-specimen__frame border-2 rounded-none relative bg-porcelain flex items-center justify-center overflow-hidden mx-auto max-w-sm"
                  style={{ borderColor: 'rgba(36, 33, 38, 0.16)' }}
                >
                  <div className="absolute top-2 left-2 text-xs text-secondary z-10">P001</div>
                  <div className="absolute bottom-2 left-2 text-xs text-secondary z-10">50 g Cream</div>
                  <div className="absolute top-2 right-2 text-xs text-secondary z-10">Concept identity</div>

                  <div
                    className="flex flex-col items-center justify-center p-4 text-center"
                    style={{ borderColor: 'var(--color-petal-magenta)' }}
                  >
                    <div className="w-24 h-24 rounded-full bg-petal-magenta/10 flex items-center justify-center mb-2">
                      <div className="w-16 h-16 rounded-full bg-petal-magenta"></div>
                    </div>
                    <span className="text-xs text-editorial-ink font-ui font-medium">
                      Anti Pimple<br />
                      Cream
                    </span>
                    <span className="text-xs text-secondary mt-1">Study 01 / 05</span>
                  </div>
                </div>

                {/* Rosette Overlay */}
                <div
                  className="hero-specimen__rosette absolute -top-4 -right-4 w-20 h-20 border-2 border-dashed border-petal-magenta/30 rounded-full pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Vertical Metadata */}
              <div className="mt-4 text-center text-xs text-secondary">
                <span>Unofficial concept · no genuine packaging shown</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Product Index Bar */}
      <div className="mt-16 sm:mt-24 text-center">
        <span className="inline-flex items-center gap-6 text-xs text-secondary">
          <span>P001—P005</span>
          <span className="dot" aria-hidden="true"></span>
          <span>50 g — 200 ml</span>
          <span className="dot" aria-hidden="true"></span>
          <span>Concept direction · 2026</span>
        </span>
      </div>
    </section>
  );
}