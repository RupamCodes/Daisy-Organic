'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXTENDED_CONCEPT_STUDIES, STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';
import { FloatingPetalCluster } from '@/components/ui/joyful-botanicals';

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_SLIDES = [
  {
    id: 'STUDIO-LINEUP',
    tabLabel: 'Studio Lineup',
    eyebrow: 'Five-Piece Podium Study',
    title: 'Sunlit vessels, unified bloom.',
    meta: 'Includes P001 & P002 alongside exploratory shampoo, serum & moisturizer packaging studies',
    note: 'Editorial podium (image5.png) featuring P001 & P002 alongside extended AI packaging studies.',
    image: STOREFRONT_CAMPAIGN_MEDIA.editorial.studioPodium,
    alt: STOREFRONT_CAMPAIGN_MEDIA.editorial.studioPodiumAlt,
    accentHex: '#59376B',
    softHex: '#E8D9F4',
    isConceptOnly: false,
  },
  ...EXTENDED_CONCEPT_STUDIES.map((concept) => ({
    id: concept.id,
    tabLabel: concept.title,
    eyebrow: `Future Concept · ${concept.sourceFile}`,
    title: concept.title,
    meta: `${concept.packNote} · Not in active 5-SKU catalogue`,
    note: concept.summary,
    image: concept.image,
    alt: concept.alt,
    accentHex: concept.accentHex,
    softHex: concept.softHex,
    isConceptOnly: true,
  })),
] as const;

export function EditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const activeSlide = SHOWCASE_SLIDES[activeIndex] ?? SHOWCASE_SLIDES[0];

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(6% 3% 6% 3% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        },
      );

      if (window.innerWidth >= 1024 && petalsRef.current) {
        gsap.to(petalsRef.current, {
          y: -30,
          rotate: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bloom-stage" id="practice" aria-labelledby="editorial-title">
      <div className="container relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-14">
        <div className="relative z-[2] flex flex-col items-start">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FAF8F4]/90 px-3.5 py-1.5 shadow-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: activeSlide.accentHex }}
              aria-hidden="true"
            />
            <span className="font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
              {activeSlide.eyebrow}
            </span>
          </div>

          <h2 className="display-2 max-w-[12ch] text-[#242126]" id="editorial-title">
            {activeIndex === 0 ? (
              <>
                Lighter routines, <em>brighter bloom.</em>
              </>
            ) : (
              activeSlide.title
            )}
          </h2>

          <p className="mt-4 max-w-[40ch] font-ui text-[0.95rem] leading-relaxed text-[#4E4752]">
            {activeSlide.note}
          </p>

          {/* Animated Studio Showcase Switcher */}
          <div
            className="mt-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Studio & Extended Concept Showcase"
          >
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-3.5 py-1.5 font-ui text-[0.6875rem] font-semibold tracking-[0.06em] transition-all ${
                    selected
                      ? 'bg-[#59376B] text-[#FAF8F4] shadow-sm'
                      : 'bg-[#FAF8F4]/85 text-[#242126] hover:bg-[#FAF8F4]'
                  }`}
                >
                  {slide.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link className="button button--primary" href="/shop">
              Browse the Active 5 SKUs
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4]/80 px-3.5 py-2 font-ui text-xs font-semibold text-[#59376B] hover:bg-[#FAF8F4]"
              href="/about#photography"
            >
              Concept archive details
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div
            ref={petalsRef}
            className="pointer-events-none absolute -left-6 -top-8 z-[3] hidden w-40 opacity-90 sm:block lg:left-2"
            aria-hidden="true"
          >
            <FloatingPetalCluster className="h-auto w-full" />
          </div>

          <div
            ref={frameRef}
            className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[28px] bg-[#FAF8F4] shadow-[0_24px_60px_rgba(89,55,107,0.16)]"
          >
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 ${
                    prefersReduced ? '' : 'transition-all duration-500 ease-out'
                  } ${isActive ? 'z-[1] scale-100 opacity-100' : 'pointer-events-none z-0 scale-[1.03] opacity-0'}`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 92vw, 440px"
                    className="object-cover"
                  />
                </div>
              );
            })}

            <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[3] flex items-center justify-between gap-2 rounded-full bg-[#FAF8F4]/92 px-3.5 py-1.5 text-[0.65rem] font-semibold text-[#242126] shadow-sm backdrop-blur-sm">
              <span>{activeSlide.isConceptOnly ? 'Extended AI Concept · Non-shoppable' : 'Studio Group Campaign'}</span>
              <span className="text-[#59376B]">{activeSlide.tabLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
