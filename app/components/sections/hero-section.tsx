'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rosette } from '@/components/ui/rosette';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const mediaClipRef = useRef<HTMLDivElement>(null);
  const mediaImgRef = useRef<HTMLDivElement>(null);
  const rosetteRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const mediaClip = mediaClipRef.current;
    const mediaImg = mediaImgRef.current;
    if (!hero || !mediaClip || !mediaImg) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const ctx = gsap.context(() => {
      // Non-blocking entrance choreography (never traps content at opacity 0)
      gsap.fromTo(
        mediaClip,
        { clipPath: 'inset(3.5% 2.5% 3.5% 2.5%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'clipPath',
        },
      );

      gsap.fromTo(
        mediaImg,
        { scale: 1.07 },
        {
          scale: 1,
          duration: 1.35,
          ease: 'power2.out',
        },
      );

      // Scroll-linked subtle parallax on desktop
      if (window.innerWidth >= 1024) {
        gsap.to(mediaImg, {
          yPercent: 7,
          scale: 1.05,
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
      const moveBadgeX = badgeRef.current ? gsap.quickTo(badgeRef.current, 'x', { duration: 0.65, ease: 'power2.out' }) : null;
      const moveBadgeY = badgeRef.current ? gsap.quickTo(badgeRef.current, 'y', { duration: 0.65, ease: 'power2.out' }) : null;

      onMove = (e: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        moveRosetteX?.(nx * -18);
        moveRosetteY?.(ny * -14);
        moveBadgeX?.(nx * 12);
        moveBadgeY?.(ny * 8);
      };
      hero.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      if (onMove) hero.removeEventListener('pointermove', onMove);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <section ref={heroRef} className="flagship-hero" id="hero-section" aria-labelledby="hero-title">
        {/* Full-bleed desktop photographic canvas + mobile art-directed portrait */}
        <div className="flagship-hero__stage">
          <div className="flagship-hero__clip" ref={mediaClipRef}>
            <div className="flagship-hero__media" ref={mediaImgRef}>
              <Image
                src="/assets/hero/hero-desktop.webp"
                alt="Sculptural lilac silk drapery, fluted crystal caustics, travertine stone, and fresh white daisies in morning studio daylight"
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

            {/* Directional atmospheric veil ensuring effortless typography contrast */}
            <div className="flagship-hero__veil" aria-hidden="true" />

            {/* Subtle rotating botanical filigree watermark */}
            <div className="flagship-hero__rosette" ref={rosetteRef} aria-hidden="true">
              <Rosette className="h-full w-full" />
            </div>
          </div>

          {/* Foreground asymmetrical editorial magazine composition */}
          <div className="flagship-hero__container">
            <div className="flagship-hero__copy">
              <p className="eyebrow flagship-hero__eyebrow">
                <span className="eyebrow__index">01</span>
                <span>Flagship Concept · Everyday Botanical Care</span>
              </p>

              <h1 className="display-1 flagship-hero__title" id="hero-title">
                <span className="line-mask"><span>Care, in</span></span>
                <span className="line-mask"><span><em>full bloom.</em></span></span>
              </h1>

              <p className="flagship-hero__lede">
                A quiet luxury study inspired by five everyday face and hair essentials from Hooghly, West Bengal.
                Sculptural calm, honest provenance — independent concept showcase.
              </p>

              <div className="flagship-hero__actions">
                <Link className="button button--primary flagship-cta-magnetic" href="/shop">
                  Shop the Collection
                  <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link className="text-link" href="/shop?category=face-treatment">
                  Explore Face Care
                </Link>
              </div>

              <p className="flagship-hero__micro">
                <span>Five studied essentials</span>
                <span className="dot" aria-hidden="true" />
                <span>Unofficial demonstration</span>
                <span className="dot" aria-hidden="true" />
                <span>Packshots pending</span>
              </p>
            </div>

            {/* Subtle editorial still-life badge anchored in bottom-right corner on desktop */}
            <aside
              ref={badgeRef}
              className="flagship-hero__plate-tag"
              aria-label="Campaign photography note"
            >
              <span className="plate-tag__index">Campaign 01 · A01</span>
              <strong className="plate-tag__title">Porcelain, Lilac &amp; Daisy Study</strong>
              <span className="plate-tag__note">Conceptual atmosphere · authorized packshots pending</span>
              <Link href="#product-discovery" className="plate-tag__scroll">
                <span>Scroll to inspect collection</span>
                <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>

        <div className="home-hero__foot">
          <span>P001 — P005</span>
          <span>Face 50 g · Hair 200 ml</span>
          <span className="foot-accent">Concept direction · 2026</span>
        </div>
      </section>

      <div className="name-band" aria-label="Concept summary">
        <div className="name-band__inner">
          <span><strong>Daisy Organic</strong> · The Art of Everyday Care</span>
          <span>Porcelain · Deep Orchid · Botanical Sage</span>
          <span>Hooghly, West Bengal · Demo</span>
        </div>
      </div>
    </>
  );
}
