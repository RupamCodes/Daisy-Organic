'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/animation/reveal';
import { DaisyFlowerMark } from '@/components/ui/joyful-botanicals';

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  {
    id: 'face-care',
    title: 'Face Care',
    meta: '4 essentials · 50 g',
    description:
      'Daily face creams and spot lotion shaped around soft textures and bright routines.',
    navLabel: 'Explore Face Care',
    navHref: '/shop?category=face-treatment',
    desktopImage: '/assets/collections/face-care-v4-desktop.webp',
    mobileImage: '/assets/collections/face-care-v4-mobile.webp',
    alt: 'Luminous pearl cream ribbon and rose quartz on warm blush stone',
    bgHex: '#FBF0F4',
    accentHex: '#A83978',
    daisyVariant: 'pink' as const,
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    meta: '1 essential · 200 ml',
    description:
      'Daily hair cleansing care framed in airy micro-bubbles and sunny Fresh Sage tones.',
    navLabel: 'Explore Hair Care',
    navHref: '/shop?category=hair-care',
    desktopImage: '/assets/collections/hair-care-v4-desktop.webp',
    mobileImage: '/assets/collections/hair-care-v4-mobile.webp',
    alt: 'Sunlight catching glossy silky dark hair with airy water and lather bubbles on Fresh Sage backdrop',
    bgHex: '#EEF5E6',
    accentHex: '#435B3A',
    daisyVariant: 'sage' as const,
  },
] as const;

export function CollectionDiscoverySection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const frames = grid.querySelectorAll('.collection-card__media');
      gsap.fromTo(
        frames,
        { clipPath: 'inset(6% 0% 0% 0% round 22px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: grid,
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="section collection-discovery bg-[#FAF8F4]"
      id="collection-discovery"
      aria-labelledby="collection-title"
    >
      <div className="container">
        <Reveal trigger="view" className="collection-discovery__head">
          <div>
            <p className="eyebrow text-[#59376B]">Find Your Everyday Care</p>
            <h2 className="title-1" id="collection-title">
              Face Care &amp; <em>Hair Care.</em>
            </h2>
          </div>
          <p className="max-w-[36ch] justify-self-start lg:justify-self-end text-sm text-[#5E5661]">
            Two focused routines organized cleanly by how you use them each day.
          </p>
        </Reveal>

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
                  <Image
                    src={collection.desktopImage}
                    alt={collection.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 54vw"
                    className="hidden lg:block object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <Image
                    src={collection.mobileImage}
                    alt={collection.alt}
                    fill
                    sizes="100vw"
                    className="lg:hidden object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="collection-card__content !border-t-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#5E5661]">
                      {collection.meta}
                    </span>
                    <DaisyFlowerMark
                      variant={collection.daisyVariant}
                      className="h-5 w-5 opacity-80 transition-transform duration-300 group-hover:rotate-12"
                    />
                  </div>
                  <div className="collection-card__title-row">
                    <h3>{collection.title}</h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4] px-3.5 py-1.5 font-ui text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-[#242126] shadow-sm transition-colors group-hover:bg-[#59376B] group-hover:text-[#FAF8F4]">
                      {collection.navLabel}
                      <ArrowRight size={13} aria-hidden="true" />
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
