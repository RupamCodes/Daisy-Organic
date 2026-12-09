'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';
import { DaisyFlowerMark } from '@/components/ui/joyful-botanicals';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const desktopImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const desktopImg = desktopImgRef.current;
    if (!hero || !stage) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { clipPath: 'inset(3% 2% 3% 2% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'clipPath',
        },
      );

      if (desktopImg && window.innerWidth >= 1024) {
        gsap.fromTo(desktopImg, { scale: 1.045 }, { scale: 1, duration: 1.1, ease: 'power2.out' });
        gsap.to(desktopImg, {
          yPercent: 3.5,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-v5" id="hero-section" aria-labelledby="hero-title">
      <div className="container py-3 sm:py-5 lg:py-6">
        <div
          ref={stageRef}
          className="relative overflow-hidden rounded-[26px] border border-[#242126]/8 bg-[#FAF8F4] shadow-[0_24px_60px_rgba(89,55,107,0.10)] lg:min-h-[540px] lg:rounded-[32px]"
        >
          {/* Desktop Wide Sunlit Studio Composition (left cream wall + right product podium) */}
          <div ref={desktopImgRef} className="pointer-events-none absolute inset-0 hidden lg:block">
            <Image
              src={STOREFRONT_CAMPAIGN_MEDIA.hero.desktop}
              alt={STOREFRONT_CAMPAIGN_MEDIA.hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 1440px) 96vw, 1340px"
              className="object-cover object-right"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.88) 32%, rgba(250,248,244,0.28) 50%, rgba(250,248,244,0) 64%)',
              }}
              aria-hidden="true"
            />
          </div>

          <div className="relative z-[2] grid grid-cols-1 lg:min-h-[540px] lg:grid-cols-[minmax(0,30rem)_1fr] lg:items-center">
            {/* Mobile Product Hero Group First (all tubes & bottles visible immediately above fold) */}
            <div className="relative aspect-[960/860] max-h-[22rem] w-full overflow-hidden bg-[#F5C9DA]/25 lg:hidden">
              <Image
                src={STOREFRONT_CAMPAIGN_MEDIA.hero.mobile}
                alt={STOREFRONT_CAMPAIGN_MEDIA.hero.alt}
                fill
                preload
                fetchPriority="high"
                sizes="96vw"
                className="object-cover object-center"
              />
            </div>

            {/* Editorial Copy Block (positioned cleanly in sunlit left negative space on desktop) */}
            <div className="flex flex-col items-start px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7 lg:px-12 lg:py-12">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#59376B]/15 bg-[#E8D9F4]/75 px-3.5 py-1.5 backdrop-blur-sm lg:mb-4">
                <DaisyFlowerMark variant="pink" className="h-4 w-4 shrink-0" />
                <span className="font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
                  Everyday Care · Face &amp; Hair
                </span>
              </div>

              <h1 className="display-1 max-w-[11ch] text-[#242126]" id="hero-title">
                <span className="line-mask block">
                  <span>Care, in</span>
                </span>
                <span className="line-mask block text-[#59376B]">
                  <span>
                    <em>full bloom.</em>
                  </span>
                </span>
              </h1>

              <p className="mt-3 max-w-[36ch] font-ui text-[0.9375rem] leading-relaxed text-[#4E4752] lg:mt-4 lg:text-[1.025rem]">
                Daily skincare creams, spot lotion, and hair wash — pairing verified P001 &amp; P002 packshots with fresh botanical studio studies.
              </p>

              <div className="mt-5 flex w-full flex-wrap items-center gap-3 sm:w-auto lg:mt-6">
                <Link
                  className="button button--primary w-full justify-center sm:w-auto flagship-cta-magnetic"
                  href="/shop"
                >
                  Shop the Collection
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FAF8F4]/90 px-4 py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.09em] text-[#59376B] border border-[#59376B]/18 transition-colors hover:bg-[#E8D9F4] sm:w-auto"
                  href="#product-carousel"
                >
                  Meet the 5 essentials
                </Link>
              </div>

              {/* Compact Category Pills + Honest Disclosure Note */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#242126]/8 pt-4 w-full">
                <Link
                  href="/shop?category=face-treatment"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5C9DA]/75 px-3 py-1 font-ui text-[0.6875rem] font-semibold text-[#242126] transition-transform hover:-translate-y-0.5"
                >
                  <span className="h-2 w-2 rounded-full bg-[#A83978]" aria-hidden="true" />
                  Face Care · 4 essentials
                </Link>
                <Link
                  href="/shop?category=hair-care"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D5E5C3]/80 px-3 py-1 font-ui text-[0.6875rem] font-semibold text-[#242126] transition-transform hover:-translate-y-0.5"
                >
                  <span className="h-2 w-2 rounded-full bg-[#435B3A]" aria-hidden="true" />
                  Hair Care · 1 essential
                </Link>
              </div>
              <p className="mt-2 font-ui text-[0.6875rem] text-[#5E5661]">
                {STOREFRONT_CAMPAIGN_MEDIA.hero.note}
              </p>
            </div>

            {/* Open sunlit studio right column — zero overlapping badges on product labels */}
            <div className="pointer-events-none relative hidden h-full lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
