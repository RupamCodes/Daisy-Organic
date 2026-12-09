'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getAllProducts } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import {
  AnimatedDaisyEmblem,
  BotanicalLineIllustration,
  OrganicColorForms,
  OrganicSectionWave,
} from '@/components/ui/bloom-graphics';
import { FloatingPetalCluster } from '@/components/ui/joyful-botanicals';

gsap.registerPlugin(ScrollTrigger);

const STAGE_OFFSETS = [
  { yStart: 42, tilt: -4.5, pedestalTone: '#F5C9DA' },
  { yStart: 64, tilt: 3.2, pedestalTone: '#E8D9F4' },
  { yStart: 32, tilt: -2.5, pedestalTone: '#DCF0F4' },
  { yStart: 58, tilt: 3.8, pedestalTone: '#F8E9AC' },
  { yStart: 38, tilt: -3, pedestalTone: '#D5E5C3' },
] as const;

/**
 * Signature scroll-driven transition ("From petals to products"):
 * Separates background pastel color forms and foreground botanicals while lifting
 * the 5 extracted transparent product cutouts into a grounded studio lineup.
 */
export function BloomScrollStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgFormsRef = useRef<HTMLDivElement>(null);
  const fgPetalsLeftRef = useRef<HTMLDivElement>(null);
  const fgPetalsRightRef = useRef<HTMLDivElement>(null);
  const stemRef = useRef<HTMLDivElement>(null);

  const products = Object.values(getAllProducts());

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const headlineSpans = section.querySelectorAll('.bloom-line-mask > span');
      const vessels = section.querySelectorAll<HTMLElement>('[data-stage-vessel]');
      const shadows = section.querySelectorAll<HTMLElement>('[data-stage-shadow]');
      const drawPaths = section.querySelectorAll('[data-draw-path]');

      // Masked heading entrance (never gates visibility before scroll via immediateRender: false)
      if (headlineSpans.length) {
        gsap.from(headlineSpans, {
          yPercent: 70,
          duration: 0.76,
          stagger: 0.1,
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

      // Line-art botanical ink drawing on scroll
      if (drawPaths.length) {
        gsap.fromTo(
          drawPaths,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.05,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          },
        );
      }

      if (window.innerWidth >= 1024) {
        // Layer separation: background color forms glide gently downward/scale
        if (bgFormsRef.current) {
          gsap.fromTo(
            bgFormsRef.current,
            { y: -26, scale: 0.94 },
            {
              y: 22,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            },
          );
        }

        // Foreground floating petals separate outward faster
        if (fgPetalsLeftRef.current) {
          gsap.fromTo(
            fgPetalsLeftRef.current,
            { y: 28, x: 16, rotate: -10 },
            {
              y: -44,
              x: -18,
              rotate: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            },
          );
        }

        if (fgPetalsRightRef.current) {
          gsap.fromTo(
            fgPetalsRightRef.current,
            { y: 36, x: -12, rotate: 10 },
            {
              y: -48,
              x: 18,
              rotate: -14,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            },
          );
        }

        if (stemRef.current) {
          gsap.fromTo(
            stemRef.current,
            { y: 20 },
            {
              y: -26,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            },
          );
        }

        // Products emerge cleanly from staggered scroll offsets into grounded equilibrium
        vessels.forEach((vessel, idx) => {
          const cfg = STAGE_OFFSETS[idx] ?? STAGE_OFFSETS[0];
          gsap.fromTo(
            vessel,
            { y: cfg.yStart, rotate: cfg.tilt, scale: 0.92 },
            {
              y: 0,
              rotate: 0,
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                end: 'center 54%',
                scrub: 0.7,
              },
            },
          );
        });

        shadows.forEach((shadow) => {
          gsap.fromTo(
            shadow,
            { scaleX: 0.62, opacity: 0.32 },
            {
              scaleX: 1,
              opacity: 0.85,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                end: 'center 54%',
                scrub: 0.7,
              },
            },
          );
        });
      } else {
        // Mobile: crisp non-scrubbed entrance without excessive parallax
        gsap.fromTo(
          vessels,
          { y: 18, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="from-petals-to-products"
      aria-labelledby="petals-to-products-title"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FAF8F4] via-[#F6EFFB]/75 to-[#FAF8F4] pb-6 pt-8 sm:pb-10 sm:pt-12"
    >
      {/* Background sculptural color forms */}
      <div
        ref={bgFormsRef}
        className="pointer-events-none absolute left-1/2 top-4 z-0 w-[56rem] -translate-x-1/2 opacity-50"
        aria-hidden="true"
      >
        <OrganicColorForms palette="lilac-pink" className="h-auto w-full" />
      </div>

      {/* Foreground left & right botanical layers */}
      <div
        ref={fgPetalsLeftRef}
        className="pointer-events-none absolute -left-8 top-12 z-[4] hidden w-44 opacity-80 lg:block"
        aria-hidden="true"
      >
        <FloatingPetalCluster className="h-auto w-full" />
      </div>
      <div
        ref={fgPetalsRightRef}
        className="pointer-events-none absolute -right-8 bottom-8 z-[4] hidden w-44 opacity-80 lg:block"
        aria-hidden="true"
      >
        <FloatingPetalCluster className="h-auto w-full rotate-180" />
      </div>
      <div
        ref={stemRef}
        className="pointer-events-none absolute right-6 top-6 z-[1] hidden w-28 text-[#59376B]/35 lg:block"
        aria-hidden="true"
      >
        <BotanicalLineIllustration className="h-auto w-full" />
      </div>

      <div className="container relative z-[2]">
        <div className="mx-auto mb-6 flex max-w-[44rem] flex-col items-center text-center sm:mb-8">
          <div className="mb-2 inline-flex items-center gap-2 font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#59376B]">
            <AnimatedDaisyEmblem variant="lilac" showHalo={false} className="h-4 w-4" />
            <span>From Petals to Products</span>
          </div>
          <h2 id="petals-to-products-title" className="title-2 text-[#242126]">
            <span className="bloom-line-mask block">
              <span>
                Five quiet formulations, <em>unfolded in depth.</em>
              </span>
            </span>
          </h2>
          <p className="mt-2 max-w-[46ch] font-ui text-sm text-[#5E5661]">
            Select any vessel to inspect verified supplier records, AI studio plates, or concept packaging details.
          </p>
        </div>

        {/* 5 Isolated Transparent Cutouts on Sculptural Contact-Shadow Pedestals */}
        <div className="no-scrollbar flex items-end gap-4 overflow-x-auto px-1 pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-5 sm:gap-5 sm:overflow-visible sm:px-0 lg:mx-auto lg:max-w-[68rem] lg:gap-8">
          {products.map((product, idx) => {
            const media = getProductMedia(product.id);
            const cfg = STAGE_OFFSETS[idx] ?? STAGE_OFFSETS[0];
            const isTallBottle = product.id === 'P005';

            return (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group relative flex w-[31vw] min-w-[6.25rem] shrink-0 snap-start flex-col items-center focus-visible:outline-none sm:w-auto sm:min-w-0 sm:shrink"
                aria-label={`${product.displayName} — ${media.visualOriginBadge}`}
              >
                {/* Soft pastel arch halo behind individual vessel */}
                <div
                  className="pointer-events-none absolute bottom-10 left-1/2 h-[62%] w-[82%] -translate-x-1/2 rounded-t-full opacity-50 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-85"
                  style={{ backgroundColor: cfg.pedestalTone }}
                  aria-hidden="true"
                />

                {/* Isolated transparent cutout */}
                <div
                  data-stage-vessel
                  className={`relative z-[2] w-full transition-transform duration-500 ease-out group-hover:-translate-y-2.5 ${
                    isTallBottle ? 'aspect-[4/5.2]' : 'aspect-[4/4.8]'
                  }`}
                >
                  <Image
                    src={media.cutoutTransparent}
                    alt={media.cutoutAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 20vw, 180px"
                    className="object-contain object-bottom drop-shadow-[0_10px_18px_rgba(36,33,38,0.10)]"
                  />
                  {/* Grounded studio contact shadow directly under bottle base */}
                  <span
                    data-stage-shadow
                    className="pointer-events-none absolute bottom-[3.8%] left-1/2 -z-[1] h-2 w-[48%] -translate-x-1/2 rounded-full bg-[#59376B]/14 blur-[6px] transition-all duration-500 group-hover:w-[40%] group-hover:opacity-50"
                    aria-hidden="true"
                  />
                </div>

                {/* Clean minimal name caption below pedestal */}
                <div className="mt-1.5 text-center">
                  <span className="block font-ui text-[0.6rem] font-semibold leading-tight text-[#242126] transition-colors group-hover:text-[#59376B] sm:text-xs">
                    {product.displayName.replace('Daisy Organic ', '')}
                  </span>
                  <span className="mt-0.5 hidden font-ui text-[0.58rem] uppercase tracking-[0.08em] text-[#5E5661] md:block">
                    {product.packSize.value} {product.packSize.unit}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <OrganicSectionWave fill="#FAF8F4" className="mt-6" />
    </section>
  );
}
