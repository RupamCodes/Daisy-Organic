'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';
import { AnimatedDaisyEmblem, BotanicalLineIllustration } from '@/components/ui/bloom-graphics';

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  {
    id: 'face-care',
    title: 'Face Care',
    meta: '4 verified SKUs · 50 g + concept lineup',
    description:
      'Daily face creams, acne gel study, and spot lotion displayed alongside the broader pastel range direction.',
    navLabel: 'Explore Face Care',
    navHref: '/shop?category=face-treatment',
    desktopImage: STOREFRONT_CAMPAIGN_MEDIA.collections.faceCareDesktop,
    mobileImage: STOREFRONT_CAMPAIGN_MEDIA.collections.faceCareMobile,
    alt: STOREFRONT_CAMPAIGN_MEDIA.collections.faceCareAlt,
    bgHex: '#FBF0F4',
    accentHex: '#A83978',
    daisyVariant: 'pink' as const,
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    meta: '1 active SKU · 200 ml + conditioner concept',
    description:
      'Hair Fall Resistance Shampoo reimagined in botanical Fresh Sage tones (AI packaging concept with companion study).',
    navLabel: 'Explore Hair Care',
    navHref: '/shop?category=hair-care',
    desktopImage: STOREFRONT_CAMPAIGN_MEDIA.collections.hairCareDesktop,
    mobileImage: STOREFRONT_CAMPAIGN_MEDIA.collections.hairCareMobile,
    alt: STOREFRONT_CAMPAIGN_MEDIA.collections.hairCareAlt,
    bgHex: '#EEF5E6',
    accentHex: '#435B3A',
    daisyVariant: 'sage' as const,
  },
] as const;

export function CollectionDiscoverySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const headlineSpans = section.querySelectorAll('.bloom-line-mask > span');
      const frames = grid.querySelectorAll<HTMLElement>('.collection-card__media');
      const parallaxTracks = grid.querySelectorAll<HTMLElement>('[data-collection-parallax]');
      const drawPaths = section.querySelectorAll('[data-draw-path]');

      if (headlineSpans.length) {
        gsap.from(headlineSpans, {
          yPercent: 68,
          duration: 0.74,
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
            duration: 1.0,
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

      gsap.from(frames, {
        clipPath: 'inset(7% 3% 4% 3% round 30px)',
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: grid,
          start: 'top 88%',
          once: true,
        },
      });

      if (window.innerWidth >= 1024 && parallaxTracks.length) {
        parallaxTracks.forEach((track, idx) => {
          gsap.fromTo(
            track,
            { yPercent: idx === 0 ? -3.5 : 3.5, scale: 1.08 },
            {
              yPercent: idx === 0 ? 3.5 : -3.5,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: grid,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            },
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section collection-discovery relative overflow-x-clip bg-[#FAF8F4]"
      id="collection-discovery"
      aria-labelledby="collection-title"
    >
      <div
        className="pointer-events-none absolute -left-8 bottom-8 hidden w-28 text-[#59376B]/30 lg:block"
        aria-hidden="true"
      >
        <BotanicalLineIllustration className="h-auto w-full" />
      </div>

      <div className="container relative z-[1]">
        <div className="collection-discovery__head">
          <div>
            <p className="eyebrow text-[#59376B]">Find Your Everyday Care</p>
            <h2 className="title-1" id="collection-title">
              <span className="bloom-line-mask block">
                <span>
                  Face Care &amp; <em>Hair Care.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="max-w-[36ch] justify-self-start text-sm text-[#5E5661] lg:justify-self-end">
            Product-led pastel lineups separating active Rupnagar listings from exploratory concept companions.
          </p>
        </div>

        <div ref={gridRef} className="collection-discovery__grid">
          {COLLECTIONS.map((collection, index) => (
            <article
              key={collection.id}
              className={`collection-card group ${index === 0 ? 'collection-card--lead' : 'collection-card--companion'}`}
              style={
                {
                  '--collection-bg': collection.bgHex,
                  '--collection-accent': collection.accentHex,
                } as CSSProperties
              }
            >
              <Link href={collection.navHref} className="collection-card__link">
                <div className="collection-card__media">
                  <div data-collection-parallax className="relative h-full w-full">
                    <Image
                      src={collection.desktopImage}
                      alt={collection.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="hidden object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] lg:block"
                    />
                    <Image
                      src={collection.mobileImage}
                      alt={collection.alt}
                      fill
                      loading="eager"
                      sizes="100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] lg:hidden"
                    />
                  </div>
                </div>

                <div className="collection-card__content !border-t-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#5E5661]">
                      {collection.meta}
                    </span>
                    <AnimatedDaisyEmblem
                      variant={collection.daisyVariant}
                      showHalo={false}
                      className="h-5 w-5 opacity-85 transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:scale-110"
                    />
                  </div>
                  <div className="collection-card__title-row">
                    <h3>{collection.title}</h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4] px-3.5 py-1.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#242126] shadow-sm transition-colors duration-300 group-hover:bg-[#59376B] group-hover:text-[#FAF8F4]">
                      <span>{collection.navLabel}</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p>{collection.description}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
