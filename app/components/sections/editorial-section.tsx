'use client';

import { Reveal } from '@/components/animation/reveal';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export function EditorialSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-porcelain" id="practice" aria-labelledby="editorial-title">
      <div className="container mx-auto px-4">
        <div className="editorial__grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <Reveal className="editorial__copy">
            <p className="eyebrow mb-4 sm:mb-6">
              <span className="eyebrow__index">03</span> Editorial study
            </p>
            <h2 className="display-2 text-deep-orchid mb-6" id="editorial-title">
              Five gestures. One ritual.
            </h2>
            <p className="text-body-large mb-6 text-secondary">
              Each formula observes a single concern — no noise, no compromise.
            </p>
            <p className="text-xs text-secondary mb-6 italic">
              [CONCEPT] Editorial atmosphere only. No product claims implied.
            </p>
            <a
              href="/shop"
              className="inline-flex items-center gap-2 px-4 py-2 border border-editorial-ink text-editorial-ink font-ui font-medium text-sm rounded-none hover:bg-editorial-ink hover:text-porcelain transition-colors"
            >
              Enter the collection
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                <path d="M2 8h12M8 4l4 4-4 4" />
              </svg>
            </a>
          </Reveal>

          {/* Campaign Art - Deep Orchid Editorial */}
          <Reveal delay={0.15} className="editorial__art">
            <div className="relative w-full">
              {/* Desktop Campaign Image */}
              <div className="hidden lg:block relative aspect-[12/7] overflow-hidden">
                <Image
                  src="/assets/campaigns/editorial-desktop.svg"
                  alt="Immersive deep orchid and plum composition with architectural dark forms, delicate flower details in lilac"
                  fill
                  priority={false}
                  sizes="(max-width: 1440px) 100vw, 50vw"
                  className="object-cover"
                  quality={100}
                />
              </div>

              {/* Mobile Campaign Image */}
              <div className="lg:hidden relative aspect-[6/7] overflow-hidden">
                <Image
                  src="/assets/campaigns/editorial-mobile.svg"
                  alt="Vertical deep orchid composition with vertical architectural forms, centered floral detail"
                  fill
                  priority={false}
                  sizes="100vw"
                  className="object-cover"
                  quality={100}
                />
              </div>

              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-secondary font-ui">
                A study in everyday care · 2026
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}