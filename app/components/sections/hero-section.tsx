'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShoppingBag, Check } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Rosette } from '@/components/ui/rosette';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductByID, type ProductID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import { formatPriceMinor } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const HERO_FEATURED_IDS: readonly ProductID[] = ['P001', 'P002', 'P005'];

export function HeroSection() {
  const [featuredId, setFeaturedId] = useState<ProductID>('P001');
  const [quickAdded, setQuickAdded] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const mediaClipRef = useRef<HTMLDivElement>(null);
  const mediaImgRef = useRef<HTMLDivElement>(null);
  const rosetteRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cutoutFloatRef = useRef<HTMLDivElement>(null);

  const { addToCart, canAddMore } = useCart();
  const { showAddToast } = useCartDrawerCtx();

  const featuredProduct = getProductByID(featuredId) ?? getProductByID('P001')!;
  const featuredMedia = getProductMedia(featuredId);
  const featuredStudy = getProductStudy(featuredId);

  useEffect(() => {
    const hero = heroRef.current;
    const mediaClip = mediaClipRef.current;
    const mediaImg = mediaImgRef.current;
    if (!hero || !mediaClip || !mediaImg) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaClip,
        { clipPath: 'inset(3% 2% 3% 2%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.0,
          ease: 'power3.out',
          clearProps: 'clipPath',
        },
      );

      gsap.fromTo(
        mediaImg,
        { scale: 1.06 },
        {
          scale: 1,
          duration: 1.3,
          ease: 'power2.out',
        },
      );

      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { y: 18 },
          {
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      }

      if (window.innerWidth >= 1024) {
        gsap.to(mediaImg, {
          yPercent: 6,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, heroRef);

    // Subtle pointer-responsive depth on fine-pointer desktop devices
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let onMove: ((e: PointerEvent) => void) | null = null;
    if (finePointer.matches && window.innerWidth >= 1024) {
      const moveRosetteX = rosetteRef.current ? gsap.quickTo(rosetteRef.current, 'x', { duration: 0.8, ease: 'power2.out' }) : null;
      const moveRosetteY = rosetteRef.current ? gsap.quickTo(rosetteRef.current, 'y', { duration: 0.8, ease: 'power2.out' }) : null;
      const moveCutoutX = cutoutFloatRef.current ? gsap.quickTo(cutoutFloatRef.current, 'x', { duration: 0.55, ease: 'power2.out' }) : null;
      const moveCutoutY = cutoutFloatRef.current ? gsap.quickTo(cutoutFloatRef.current, 'y', { duration: 0.55, ease: 'power2.out' }) : null;

      onMove = (e: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        moveRosetteX?.(nx * -18);
        moveRosetteY?.(ny * -14);
        moveCutoutX?.(nx * 14);
        moveCutoutY?.(ny * 10);
      };
      hero.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      if (onMove) hero.removeEventListener('pointermove', onMove);
      ctx.revert();
    };
  }, []);

  const canAdd = canAddMore(featuredProduct.id, 1);
  const handleHeroAdd = () => {
    if (!canAdd) return;
    addToCart(featuredProduct.id, 1);
    setQuickAdded(true);
    showAddToast(`${featuredProduct.displayName} added to bag`);
    window.setTimeout(() => setQuickAdded(false), 1800);
  };

  return (
    <>
      <section ref={heroRef} className="flagship-hero" id="hero-section" aria-labelledby="hero-title">
        <div className="flagship-hero__stage">
          <div className="flagship-hero__clip" ref={mediaClipRef}>
            <div className="flagship-hero__media" ref={mediaImgRef}>
              <Image
                src="/assets/hero/hero-desktop.webp"
                alt="Sculptural lilac silk drapery, travertine stone plinth, and fresh white daisies in morning studio daylight"
                fill
                preload
                fetchPriority="high"
                sizes="100vw"
                className="hidden lg:block object-cover object-[64%_center]"
              />
              <Image
                src="/assets/hero/hero-mobile.webp"
                alt="Fresh white daisies beside fluted glass and soft lilac silk on honed travertine"
                fill
                preload
                fetchPriority="high"
                sizes="100vw"
                className="lg:hidden object-cover object-center"
              />
            </div>

            <div className="flagship-hero__veil" aria-hidden="true" />

            <div className="flagship-hero__rosette" ref={rosetteRef} aria-hidden="true">
              <Rosette className="h-full w-full" />
            </div>
          </div>

          <div className="flagship-hero__container">
            {/* Left Column: Campaign Copy & Magnetic Shopping CTAs */}
            <div className="flagship-hero__copy">
              <p className="eyebrow flagship-hero__eyebrow">
                <span className="eyebrow__index">01</span>
                <span>Everyday Botanical Skincare &amp; Hair Care</span>
              </p>

              <h1 className="display-1 flagship-hero__title" id="hero-title">
                <span className="line-mask"><span>Care, in</span></span>
                <span className="line-mask"><span><em>full bloom.</em></span></span>
              </h1>

              <p className="flagship-hero__lede">
                Five targeted daily face creams, spot lotions, and herbal hair essentials originating in Hooghly,
                West Bengal — presented with transparent specification and honest pack-form visual studies.
              </p>

              <div className="flagship-hero__actions">
                <Link className="button button--primary flagship-cta-magnetic" href="/shop">
                  Shop the Collection
                  <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link className="text-link" href="/shop?category=face-treatment">
                  Discover Face Care
                </Link>
              </div>

              <p className="flagship-hero__micro">
                <span>5 curated essentials</span>
                <span className="dot" aria-hidden="true" />
                <span>Packshots pending authorization</span>
                <span className="dot" aria-hidden="true" />
                <span>Unofficial demo</span>
              </p>
            </div>

            {/* Right Column: Prominent Product-First Showcase Stage (Desktop & Adapted Mobile Card) */}
            <div
              ref={stageRef}
              className="w-full justify-self-end lg:max-w-[27.5rem]"
              style={{ '--pv-accent': featuredMedia.accentHex } as CSSProperties}
            >
              <div className="border border-[rgba(36,33,38,0.18)] bg-[#FAF8F4]/92 p-4 shadow-[0_28px_72px_rgba(36,33,38,0.14)] backdrop-blur-md md:p-5">
                {/* Product Switcher Pills */}
                <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[rgba(36,33,38,0.12)] pb-3">
                  <span className="font-ui text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#59376B]">
                    Featured Formulation
                  </span>
                  <div className="flex gap-1.5" role="group" aria-label="Preview featured products">
                    {HERO_FEATURED_IDS.map((id) => {
                      const active = id === featuredId;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setFeaturedId(id)}
                          aria-pressed={active}
                          className={`px-2.5 py-1 font-ui text-[0.6rem] font-bold uppercase tracking-[0.12em] transition-colors border ${
                            active
                              ? 'border-[#59376B] bg-[#59376B] text-[#FAF8F4]'
                              : 'border-[rgba(36,33,38,0.2)] bg-[#FAF8F4] text-[#242126] hover:border-[#59376B]'
                          }`}
                        >
                          {id}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Main Product Frame: Texture Plinth + Unbranded Form Silhouette Cutout */}
                <div className="relative grid grid-cols-[1.15fr_0.85fr] gap-3 items-stretch">
                  <Link
                    href={`/product/${featuredProduct.slug}`}
                    className="group relative aspect-[4/4.6] overflow-hidden border border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]"
                    aria-label={`Inspect ${featuredProduct.displayName}`}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={featuredId}
                        initial={{ opacity: 0.45, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={featuredMedia.primary}
                          alt={featuredMedia.alt}
                          fill
                          preload
                          sizes="(max-width: 1024px) 50vw, 240px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <span className="absolute bottom-2 left-2 bg-[#242126]/78 px-2 py-1 font-ui text-[0.55rem] font-semibold uppercase tracking-[0.11em] text-[#FAF8F4]">
                      Texture · {featuredProduct.packSize.value} {featuredProduct.packSize.unit}
                    </span>
                  </Link>

                  {/* Architectural Cutout Pedestal */}
                  <div
                    className="relative flex flex-col items-center justify-center border border-[rgba(36,33,38,0.14)] p-2.5 overflow-hidden"
                    style={{ backgroundColor: featuredMedia.softHex }}
                  >
                    <div ref={cutoutFloatRef} className="relative h-36 sm:h-44 w-full">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${featuredId}-cutout`}
                          initial={{ opacity: 0.5, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0.4 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="relative h-full w-full"
                        >
                          <Image
                            src={featuredMedia.cutout}
                            alt={featuredMedia.cutoutAlt}
                            fill
                            preload
                            sizes="180px"
                            className="object-contain drop-shadow-[0_14px_22px_rgba(36,33,38,0.22)]"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <span className="mt-1.5 text-center font-ui text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-[#5E5661]">
                      Unbranded Form Ref
                    </span>
                  </div>
                </div>

                {/* Product Metadata & Instant Shopping Actions */}
                <div className="mt-4 grid gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="block font-ui text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#5E5661]">
                        {featuredStudy.category} · {featuredProduct.packSize.value} {featuredProduct.packSize.unit} · {featuredProduct.format.listed}
                      </span>
                      <Link
                        href={`/product/${featuredProduct.slug}`}
                        className="mt-0.5 block font-display text-2xl font-normal leading-tight text-[#242126] hover:text-[#59376B]"
                      >
                        {featuredProduct.displayName}
                      </Link>
                    </div>
                    <div className="text-right shrink-0">
                      <strong className="block font-display text-xl font-normal text-[#242126]">
                        {formatPriceMinor(featuredProduct.price.amountMinor)}
                      </strong>
                      <span className="block font-ui text-[0.5625rem] uppercase tracking-[0.1em] text-[#5E5661]">
                        Demo value
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      className="button button--primary button--small flex-1"
                      disabled={!canAdd}
                      onClick={handleHeroAdd}
                    >
                      {quickAdded ? <Check size={14} aria-hidden="true" /> : <ShoppingBag size={14} aria-hidden="true" />}
                      <span>{quickAdded ? 'Added to Bag' : 'Add to Bag'}</span>
                    </button>
                    <Link
                      href={`/product/${featuredProduct.slug}`}
                      className="button button--outline button--small"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="home-hero__foot">
          <span>P001 — P005</span>
          <span>Face 50 g · Hair 200 ml</span>
          <span className="foot-accent">Packshots pending owner authorization</span>
        </div>
      </section>

      <div className="name-band" aria-label="Storefront highlights">
        <div className="name-band__inner">
          <span><strong>Daisy Organic</strong> · The Art of Everyday Care</span>
          <span>Face Care (50 g) · Hair Care (200 ml)</span>
          <span>Hooghly, West Bengal · Concept Showcase</span>
        </div>
      </div>
    </>
  );
}
