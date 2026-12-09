'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CurvedBloomBadge, DaisyFlowerMark, FloatingPetalCluster } from '@/components/ui/joyful-botanicals';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const arch = archRef.current;
    const imgWrap = imgWrapRef.current;
    if (!hero || !arch || !imgWrap) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        arch,
        { clipPath: 'inset(6% 4% 6% 4% round 260px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'clipPath',
        },
      );

      gsap.fromTo(
        imgWrap,
        { scale: 1.06 },
        { scale: 1, duration: 1.15, ease: 'power2.out' },
      );

      if (window.innerWidth >= 1024) {
        gsap.to(imgWrap, {
          yPercent: 4,
          scale: 1.03,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });

        if (petalsRef.current) {
          gsap.to(petalsRef.current, {
            y: -26,
            rotate: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.9,
            },
          });
        }
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-v4" id="hero-section" aria-labelledby="hero-title">
      <div className="container hero-v4__grid">
        {/* Mobile Portrait Arch First (art-directed focal balance on small screens) */}
        <div className="relative order-1 lg:order-2">
          <div
            ref={petalsRef}
            className="pointer-events-none absolute -right-4 -top-4 z-0 hidden w-48 opacity-80 sm:block"
            aria-hidden="true"
          >
            <FloatingPetalCluster className="h-auto w-full" />
          </div>

          <div ref={archRef} className="hero-v4__arch relative z-[1]">
            <div ref={imgWrapRef} className="relative h-full w-full">
              <Image
                src="/assets/hero/hero-v4-desktop.webp"
                alt="Smiling beauty model in warm daylight applying a pearl dot of skincare cream on her cheekbone against pastel porcelain and soft lilac tones"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1023px) 92vw, 48vw"
                className="hidden lg:block object-cover object-[70%_25%]"
              />
              <Image
                src="/assets/hero/hero-v4-mobile.webp"
                alt="Smiling skincare model in sunlit studio light with a fresh cream touch on her cheek"
                fill
                preload
                fetchPriority="high"
                sizes="94vw"
                className="lg:hidden object-cover object-[50%_20%]"
              />
            </div>

            {/* Subtle Pastel Depth Veil */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#59376B]/14 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Playful Curved Signature Seal */}
          <div className="pointer-events-none absolute top-4 left-2 z-[3] hidden h-28 w-28 sm:block lg:-left-7 lg:top-8 lg:h-32 lg:w-32">
            <CurvedBloomBadge idSuffix="hero-seal" className="h-full w-full" />
          </div>

          {/* Quick Category Anchor Badges below/floating gracefully */}
          <div className="mt-3 hidden items-center justify-between gap-3 px-1 lg:flex">
            <div className="flex items-center gap-2">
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
            <span className="font-ui text-[0.65rem] text-[#5E5661]">
              Campaign study · Packshots pending
            </span>
          </div>
        </div>

        {/* Left Side (Desktop) / Below Portrait Arch (Mobile) */}
        <div className="order-2 flex flex-col items-start lg:order-1">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#59376B]/15 bg-[#E8D9F4]/60 px-3.5 py-1.5 lg:mb-5">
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

          <p className="mt-3.5 max-w-[38ch] font-ui text-[0.95rem] leading-relaxed text-[#5E5661] lg:mt-5 lg:text-[1.0625rem]">
            Discover your everyday skincare and hair care essentials — five light daily picks presented in a cheerful concept storefront.
          </p>

          <div className="mt-5 flex w-full flex-wrap items-center gap-3.5 sm:w-auto lg:mt-7">
            <Link
              className="button button--primary w-full justify-center sm:w-auto flagship-cta-magnetic"
              href="/shop"
            >
              Shop the Collection
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#E8D9F4]/55 px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.09em] text-[#59376B] transition-colors hover:bg-[#E8D9F4] sm:w-auto"
              href="#product-carousel"
            >
              Meet the 5 essentials
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
