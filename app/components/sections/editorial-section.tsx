'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXTENDED_CONCEPT_STUDIES, STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';
import {
  BotanicalLineIllustration,
  CurvedBloomSeal,
  OrganicColorForms,
} from '@/components/ui/bloom-graphics';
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
    backdropCss: 'linear-gradient(135deg, #EDE1F7 0%, #FAF8F4 52%, #F9EDBA 100%)',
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
    backdropCss:
      concept.id === 'CONCEPT-WASH'
        ? 'linear-gradient(135deg, #E8F1DC 0%, #FAF8F4 52%, #FCE7EF 100%)'
        : concept.id === 'CONCEPT-MOISTURIZER'
          ? 'linear-gradient(135deg, #EADCF6 0%, #FAF8F4 52%, #F6DBE7 100%)'
          : 'linear-gradient(135deg, #FBF0C7 0%, #FAF8F4 52%, #FCEAD9 100%)',
    isConceptOnly: true,
  })),
] as const;

export function EditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const bgFormsRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const activeSlide = SHOWCASE_SLIDES[activeIndex] ?? SHOWCASE_SLIDES[0];

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const headlineSpans = section.querySelectorAll('.bloom-line-mask > span');
      const drawPaths = section.querySelectorAll('[data-draw-path]');

      if (headlineSpans.length) {
        gsap.from(headlineSpans, {
          yPercent: 68,
          duration: 0.78,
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
              start: 'top 84%',
              once: true,
            },
          },
        );
      }

      gsap.from(frame, {
        clipPath: 'inset(7% 3% 7% 3% round 32px)',
        y: 22,
        duration: 0.92,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'clipPath,transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true,
        },
      });

      if (window.innerWidth >= 1024) {
        if (petalsRef.current) {
          gsap.to(petalsRef.current, {
            y: -34,
            rotate: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          });
        }
        if (sealRef.current) {
          gsap.to(sealRef.current, {
            y: -26,
            rotate: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        }
        if (bgFormsRef.current) {
          gsap.to(bgFormsRef.current, {
            y: 26,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.95,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bloom-stage transition-all duration-700"
      id="practice"
      aria-labelledby="editorial-title"
      style={{ background: activeSlide.backdropCss }}
    >
      {/* Subtle sculptural organic form behind the right campaign podium */}
      <div
        ref={bgFormsRef}
        className="pointer-events-none absolute -right-16 top-1/2 z-0 hidden w-[36rem] -translate-y-1/2 opacity-55 lg:block"
        aria-hidden="true"
      >
        <OrganicColorForms
          palette={activeSlide.id === 'CONCEPT-SUN' || activeSlide.id === 'CONCEPT-WASH' ? 'sage-butter' : 'lilac-pink'}
          className="h-auto w-full"
        />
      </div>

      <div className="container relative z-[2] grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-14">
        <div className="relative z-[2] flex flex-col items-start">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#59376B]/10 bg-[#FAF8F4]/92 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeSlide.accentHex }}
              aria-hidden="true"
            />
            <span className="font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
              {activeSlide.eyebrow}
            </span>
          </div>

          <h2
            key={`title-${activeSlide.id}`}
            className="display-2 max-w-[12ch] text-[#242126]"
            id="editorial-title"
          >
            <span className="bloom-line-mask block">
              <span>
                {activeIndex === 0 ? (
                  <>
                    Lighter routines, <em>brighter bloom.</em>
                  </>
                ) : (
                  activeSlide.title
                )}
              </span>
            </span>
          </h2>

          <p
            key={`note-${activeSlide.id}`}
            className="mt-4 max-w-[40ch] font-ui text-[0.95rem] leading-relaxed text-[#4E4752] transition-opacity duration-300"
          >
            {activeSlide.note}
          </p>

          {/* Animated Studio Showcase Switcher with smooth Motion layout pill */}
          <div
            className="mt-6 flex flex-wrap gap-1.5 rounded-full bg-[#FAF8F4]/70 p-1.5 shadow-sm backdrop-blur-sm"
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
                  className={`relative z-[1] rounded-full px-3.5 py-1.5 font-ui text-[0.6875rem] font-semibold tracking-[0.06em] transition-colors ${
                    selected ? 'text-[#FAF8F4]' : 'text-[#242126] hover:text-[#59376B]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="editorial-tab-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 410, damping: 32 }
                      }
                      className="absolute inset-0 -z-[1] rounded-full bg-[#59376B] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  {slide.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link className="button button--primary group/edcta" href="/shop">
              <span>Browse the Active 5 SKUs</span>
              <ArrowRight
                size={15}
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover/edcta:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4]/85 px-4 py-2 font-ui text-xs font-semibold text-[#59376B] transition-colors hover:bg-[#FAF8F4]"
              href="/about#photography"
            >
              Concept archive details
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div
            ref={petalsRef}
            className="pointer-events-none absolute -left-8 -top-8 z-[4] hidden w-40 opacity-90 sm:block lg:left-0"
            aria-hidden="true"
          >
            <FloatingPetalCluster className="h-auto w-full" />
          </div>

          <div
            className="pointer-events-none absolute -bottom-8 -right-4 z-[1] hidden w-32 text-[#59376B]/45 sm:block"
            aria-hidden="true"
          >
            <BotanicalLineIllustration className="h-auto w-full" />
          </div>

          <div
            ref={sealRef}
            className="pointer-events-none absolute -right-4 top-6 z-[4] hidden h-20 w-20 sm:block lg:-right-6"
            aria-hidden="true"
          >
            <CurvedBloomSeal
              text="STUDIO CONCEPT · DAISY ARCHIVE · "
              className="h-full w-full"
            />
          </div>

          <div
            ref={frameRef}
            className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[28px] border border-[#59376B]/10 bg-[#FAF8F4] shadow-[0_26px_65px_rgba(89,55,107,0.16)]"
          >
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 ${
                    prefersReduced ? '' : 'transition-all duration-500 ease-out'
                  } ${
                    isActive
                      ? 'z-[1] scale-100 opacity-100'
                      : 'pointer-events-none z-0 scale-[1.035] opacity-0'
                  }`}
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
