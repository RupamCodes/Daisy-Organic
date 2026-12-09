'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/animation/reveal';

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  {
    id: 'face-care',
    title: 'Face Care',
    meta: '4 essentials · 50 g',
    description:
      'Daily creams and spot-reducing lotions formulated for blemishes, dark spots, and uneven tone.',
    navLabel: 'Discover Face Care',
    navHref: '/shop?category=face-treatment',
    desktopImage: '/assets/collections/face-care-desktop.webp',
    mobileImage: '/assets/collections/face-care-mobile.webp',
    alt: 'Sculpted alabaster dish holding luminous pearl skincare cream swirl with blush petals on honed travertine',
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    meta: '1 essential · 200 ml',
    description:
      'Herbal hair fall resistance treatment framed in botanical sage and cool mineral water.',
    navLabel: 'Explore Hair Care',
    navHref: '/shop?category=hair-care',
    desktopImage: '/assets/collections/hair-care-desktop.webp',
    mobileImage: '/assets/collections/hair-care-mobile.webp',
    alt: 'Smooth river basalt stones and frosted sage glass immersed in rippling sunlit mineral water with eucalyptus and sage stems',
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
        { clipPath: 'inset(8% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.95,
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
    <section className="section collection-discovery bg-[#FAF8F4]" id="collection-discovery" aria-labelledby="collection-title">
      <div className="container">
        <Reveal trigger="view" className="collection-discovery__head">
          <div>
            <p className="eyebrow text-[#5E5661]">Collections</p>
            <h2 className="title-1" id="collection-title">
              Face Care &amp; <em>Hair Care.</em>
            </h2>
          </div>
          <p className="max-w-[36ch] justify-self-start lg:justify-self-end text-sm text-[#5E5661]">
            Two focused rituals crafted around simple, everyday botanical routines.
          </p>
        </Reveal>

        <div ref={gridRef} className="collection-discovery__grid">
          {COLLECTIONS.map((collection, index) => (
            <article
              key={collection.id}
              className={`collection-card group ${index === 0 ? 'collection-card--lead' : 'collection-card--companion'}`}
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

                <div className="collection-card__content">
                  <span className="font-ui text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#5E5661]">
                    {collection.meta}
                  </span>
                  <div className="collection-card__title-row">
                    <h3>{collection.title}</h3>
                    <span className="collection-card__cta">
                      {collection.navLabel}
                      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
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
