'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';
import { useBloomExperience } from '@/components/providers/bloom-experience-context';
import {
  AnimatedDaisyEmblem,
  BotanicalLineIllustration,
  CurvedBloomSeal,
  OrganicColorForms,
} from '@/components/ui/bloom-graphics';
import { FloatingPetalCluster } from '@/components/ui/joyful-botanicals';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backdropFormsRef = useRef<HTMLDivElement>(null);
  const desktopImgRef = useRef<HTMLDivElement>(null);
  const mobileArchRef = useRef<HTMLDivElement>(null);
  const botanicalRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const hasPlayedEntranceRef = useRef(false);

  const { isIntroActive, registerHeroEntrance } = useBloomExperience();

  // Coordinated Sequence C & D entrance (synced with OpeningChoreography or runs cleanly on repeat visits)
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lineSpans = hero.querySelectorAll('.bloom-line-mask > span');
    const staggerItems = hero.querySelectorAll('[data-hero-stagger]');
    const drawPaths = hero.querySelectorAll('[data-draw-path]');

    const ctx = gsap.context(() => {
      // Prepare crisp entrance offsets only when not yet settled
      if (isIntroActive && !hasPlayedEntranceRef.current) {
        gsap.set(lineSpans, { yPercent: 104 });
        gsap.set(staggerItems, { y: 16, opacity: 0.01 });
        if (desktopImgRef.current && window.innerWidth >= 1024) {
          gsap.set(desktopImgRef.current, { scale: 1.055 });
        }
        if (mobileArchRef.current && window.innerWidth < 1024) {
          gsap.set(mobileArchRef.current, { scale: 0.96, y: 14 });
        }
        if (sealRef.current) gsap.set(sealRef.current, { scale: 0.72, rotate: -26, opacity: 0 });
        if (petalsRef.current) gsap.set(petalsRef.current, { y: 18, opacity: 0 });
        if (drawPaths.length) {
          gsap.set(drawPaths, { strokeDasharray: 1, strokeDashoffset: 1 });
        }
      }

      const runEntrance = () => {
        if (hasPlayedEntranceRef.current) return;
        hasPlayedEntranceRef.current = true;

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (backdropFormsRef.current) {
          tl.fromTo(
            backdropFormsRef.current,
            { scale: 0.95, opacity: 0.65 },
            { scale: 1, opacity: 1, duration: 0.9, clearProps: 'transform' },
            0,
          );
        }

        if (desktopImgRef.current && window.innerWidth >= 1024) {
          tl.to(
            desktopImgRef.current,
            { scale: 1, duration: 0.95, ease: 'power2.out', clearProps: 'transform' },
            0,
          );
        }

        if (mobileArchRef.current && window.innerWidth < 1024) {
          tl.to(
            mobileArchRef.current,
            { scale: 1, y: 0, duration: 0.72, clearProps: 'transform' },
            0,
          );
        }

        if (drawPaths.length) {
          tl.to(
            drawPaths,
            { strokeDashoffset: 0, duration: 0.85, stagger: 0.06, ease: 'power2.out' },
            0.08,
          );
        }

        if (petalsRef.current) {
          tl.to(
            petalsRef.current,
            { y: 0, opacity: 0.95, duration: 0.72, clearProps: 'transform' },
            0.12,
          );
        }

        if (sealRef.current) {
          tl.to(
            sealRef.current,
            { scale: 1, rotate: 0, opacity: 1, duration: 0.72, ease: 'back.out(1.4)', clearProps: 'transform' },
            0.16,
          );
        }

        tl.to(
          lineSpans,
          {
            yPercent: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.14,
        ).to(
          staggerItems,
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.075,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.26,
        );
      };

      registerHeroEntrance(runEntrance);

      // If no opening curtain is playing (repeat navigation / skipped), settle immediately
      if (!isIntroActive && !hasPlayedEntranceRef.current) {
        gsap.set(lineSpans, { yPercent: 60 });
        gsap.set(staggerItems, { y: 12 });
        runEntrance();
      }

      // Scroll-out depth handoff into "From petals to products" on desktop
      if (window.innerWidth >= 1024) {
        if (desktopImgRef.current) {
          gsap.to(desktopImgRef.current, {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.75,
            },
          });
        }
        if (sealRef.current) {
          gsap.to(sealRef.current, {
            y: -26,
            rotate: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        }
        if (petalsRef.current) {
          gsap.to(petalsRef.current, {
            y: -36,
            x: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }
        if (botanicalRef.current) {
          gsap.to(botanicalRef.current, {
            y: -22,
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

    // Failsafe: never leave hero lines or CTAs partially hidden
    const failsafe = window.setTimeout(() => {
      gsap.set([...lineSpans, ...staggerItems], { clearProps: 'transform,opacity' });
    }, 1850);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [isIntroActive, registerHeroEntrance]);

  // Subtle fine-pointer depth parallax (desktop only, disabled on touch & reduced motion)
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches || window.innerWidth < 1024) return;

    const xImg = desktopImgRef.current
      ? gsap.quickTo(desktopImgRef.current, 'x', { duration: 0.75, ease: 'power3.out' })
      : null;
    const xPetals = petalsRef.current
      ? gsap.quickTo(petalsRef.current, 'x', { duration: 0.55, ease: 'power3.out' })
      : null;
    const yPetals = petalsRef.current
      ? gsap.quickTo(petalsRef.current, 'y', { duration: 0.55, ease: 'power3.out' })
      : null;
    const xSeal = sealRef.current
      ? gsap.quickTo(sealRef.current, 'x', { duration: 0.65, ease: 'power3.out' })
      : null;
    const xBotanical = botanicalRef.current
      ? gsap.quickTo(botanicalRef.current, 'x', { duration: 0.85, ease: 'power3.out' })
      : null;

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;

      xImg?.(-nx * 8);
      xPetals?.(nx * 18);
      yPetals?.(ny * 12);
      xSeal?.(nx * 10);
      xBotanical?.(-nx * 12);
    };

    const onLeave = () => {
      xImg?.(0);
      xPetals?.(0);
      yPetals?.(0);
      xSeal?.(0);
      xBotanical?.(0);
    };

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero-v6 relative overflow-x-clip bg-[#FAF8F4]"
      id="hero-section"
      aria-labelledby="hero-title"
    >
      {/* Back-plane sculptural pastel color forms */}
      <div
        ref={backdropFormsRef}
        className="pointer-events-none absolute -right-24 -top-16 z-0 hidden w-[44rem] opacity-65 lg:block"
        aria-hidden="true"
      >
        <OrganicColorForms palette="lilac-pink" className="h-auto w-full" />
      </div>
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 z-0 hidden w-[28rem] rotate-180 opacity-45 lg:block"
        aria-hidden="true"
      >
        <OrganicColorForms palette="warm-porcelain" className="h-auto w-full" />
      </div>

      <div className="container relative z-[1] py-3 sm:py-5 lg:py-6">
        <div
          ref={stageRef}
          className="relative overflow-hidden rounded-[28px] border border-[#59376B]/10 bg-[#FAF8F4] shadow-[0_26px_70px_rgba(89,55,107,0.11)] lg:min-h-[565px] lg:rounded-[34px]"
        >
          {/* Desktop Wide Sunlit Studio Composition (right podium + sunlit cream negative space) */}
          <div ref={desktopImgRef} className="pointer-events-none absolute -inset-x-2 inset-y-0 hidden lg:block">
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
                  'linear-gradient(92deg, rgba(250,248,244,0.97) 0%, rgba(250,248,244,0.92) 33%, rgba(250,248,244,0.34) 49%, rgba(250,248,244,0) 63%)',
              }}
              aria-hidden="true"
            />
          </div>

          {/* Delicate Botanical Line Illustration framed cleanly in right sunlit corner */}
          <div
            ref={botanicalRef}
            className="pointer-events-none absolute -right-4 -top-4 z-[2] hidden w-32 rotate-[12deg] text-[#59376B]/45 lg:block"
            aria-hidden="true"
          >
            <BotanicalLineIllustration className="h-auto w-full" />
          </div>

          {/* Floating Pastel Petals in upper studio daylight space (clear of all product labels) */}
          <div
            ref={petalsRef}
            className="pointer-events-none absolute left-[41%] top-6 z-[2] hidden w-44 opacity-85 lg:block"
            aria-hidden="true"
          >
            <FloatingPetalCluster className="h-auto w-full" />
          </div>

          {/* Signature Curved Campaign Seal tucked cleanly beside the ceramic podium */}
          <div
            ref={sealRef}
            className="pointer-events-none absolute bottom-6 left-[39%] z-[3] hidden h-[5.25rem] w-[5.25rem] lg:block"
            aria-hidden="true"
          >
            <CurvedBloomSeal className="h-full w-full" />
          </div>

          {/* Main Grid: Desktop Asymmetric 2-Col vs Independently Art-Directed Mobile Stack */}
          <div className="relative z-[3] grid grid-cols-1 lg:min-h-[565px] lg:grid-cols-[minmax(0,34.5rem)_1fr] lg:items-center">
            {/* Editorial Copy Column (on mobile `contents` interleaves heading above arch and CTA below arch) */}
            <div
              ref={copyRef}
              className="contents lg:flex lg:flex-col lg:items-start lg:px-11 lg:py-11"
            >
              {/* Heading Block (Top on mobile, top of left col on desktop) */}
              <div className="order-1 flex flex-col items-center px-5 pb-2 pt-3.5 text-center sm:px-8 lg:order-none lg:items-start lg:p-0 lg:text-left">
                <div
                  data-hero-stagger
                  className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#59376B]/14 bg-[#E8D9F4]/72 px-3 py-1 backdrop-blur-sm lg:mb-4 lg:gap-2.5 lg:px-3.5 lg:py-1.5"
                >
                  <AnimatedDaisyEmblem variant="pink" showHalo={false} className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4" />
                  <span className="font-ui text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-[#59376B] lg:text-[0.6875rem]">
                    The Bloom Experience · Everyday Care
                  </span>
                </div>

                <h1
                  className="max-w-[14ch] font-ui text-[clamp(2.2rem,9.2vw,3.1rem)] font-medium leading-[0.94] tracking-[-0.028em] text-[#242126] lg:max-w-[11ch] lg:text-[clamp(3.15rem,5.2vw,4.85rem)]"
                  id="hero-title"
                >
                  <span className="bloom-line-mask block">
                    <span>Care, in </span>
                  </span>
                  <span className="bloom-line-mask block text-[#59376B]">
                    <span>
                      <em className="font-display text-[1.14em] font-normal italic tracking-[-0.015em]">
                        full bloom.
                      </em>
                    </span>
                  </span>
                </h1>
              </div>

              {/* Supporting Copy & Primary CTA (Below arch on mobile, directly below heading on desktop) */}
              <div className="order-3 flex flex-col items-center px-5 pb-5 pt-3 text-center sm:px-8 sm:pb-6 lg:order-none lg:w-full lg:items-start lg:p-0 lg:text-left">
                <p
                  data-hero-stagger
                  className="max-w-[35ch] font-ui text-[0.86rem] leading-snug text-[#4E4752] lg:mt-4 lg:max-w-[37ch] lg:text-[1.01rem] lg:leading-relaxed"
                >
                  Daily skincare creams, spot lotion, and hair wash — pairing verified P001 &amp; P002 packshots with fresh botanical studio studies.
                </p>

                <div
                  data-hero-stagger
                  className="mt-3.5 flex w-full flex-col items-center gap-2.5 sm:w-auto sm:flex-row sm:gap-4 lg:mt-6 lg:items-center"
                >
                  <Link
                    className="button button--primary group/cta w-full justify-center whitespace-nowrap shadow-[0_12px_28px_rgba(89,55,107,0.22)] sm:w-auto"
                    href="/shop"
                  >
                    <span>Shop the Collection</span>
                    <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden" aria-hidden="true">
                      <ArrowRight
                        size={15}
                        strokeWidth={1.85}
                        className="transition-transform duration-300 ease-out group-hover/cta:translate-x-5"
                      />
                      <ArrowRight
                        size={15}
                        strokeWidth={1.85}
                        className="absolute -translate-x-5 transition-transform duration-300 ease-out group-hover/cta:translate-x-0"
                      />
                    </span>
                  </Link>

                  <Link
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 font-ui text-xs font-semibold uppercase tracking-[0.1em] text-[#59376B] transition-colors hover:text-[#A83978]"
                    href="#from-petals-to-products"
                  >
                    <span>Explore 5 essentials</span>
                    <ArrowDown size={13} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>

                <div
                  data-hero-stagger
                  className="mt-3 w-full border-t border-[#242126]/8 pt-2.5 lg:mt-6 lg:pt-4"
                >
                  <p className="font-ui text-[0.65rem] leading-snug text-[#5E5661] lg:text-[0.6875rem]">
                    {STOREFRONT_CAMPAIGN_MEDIA.hero.note}
                  </p>
                </div>
              </div>
            </div>

            {/* MOBILE-ONLY: Sculpted Botanical Arch Showcase positioned between H1 and CTA */}
            <div className="order-2 px-5 sm:px-8 lg:hidden">
              <div ref={mobileArchRef} className="relative mx-auto max-w-[20.5rem]">
                <div
                  className="pointer-events-none absolute -inset-1.5 rounded-t-[155px] rounded-b-[26px] bg-gradient-to-b from-[#E8D9F4]/65 via-[#F5C9DA]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative aspect-[960/730] max-h-[14.25rem] w-full overflow-hidden rounded-t-[145px] rounded-b-[22px] border border-[#59376B]/12 bg-[#FAF8F4] shadow-[0_16px_36px_rgba(89,55,107,0.13)]">
                  <Image
                    src={STOREFRONT_CAMPAIGN_MEDIA.hero.mobile}
                    alt={STOREFRONT_CAMPAIGN_MEDIA.hero.alt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="92vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="pointer-events-none absolute right-0 top-0 z-[4] h-14 w-14" aria-hidden="true">
                  <CurvedBloomSeal className="h-full w-full" />
                </div>
              </div>
            </div>

            {/* Open sunlit studio right column — preserves unobstructed product packaging */}
            <div className="pointer-events-none relative hidden h-full lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
