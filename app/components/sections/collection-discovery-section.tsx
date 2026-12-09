'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/animation/reveal';

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  {
    id: 'face-care',
    index: 'Collection 01',
    count: '4 formulations · 50 g',
    title: 'Face Care',
    description:
      'Targeted everyday creams and lotions for blemish clarity, pigmentation tone, and spot care — rendered in porcelain, rose, and lilac warmth.',
    accent: '#A83978',
    surfaceTint: '#F7F1F5',
    navLabel: 'Explore Face Care',
    navHref: '/shop?category=face-treatment',
    desktopImage: '/assets/collections/face-care-desktop.webp',
    mobileImage: '/assets/collections/face-care-mobile.webp',
    alt: 'Sculpted alabaster dish holding luminous pearl skincare cream swirl with blush petals on honed travertine',
  },
  {
    id: 'hair-care',
    index: 'Collection 02',
    count: '1 formulation · 200 ml',
    title: 'Hair Care',
    description:
      'Strength-focused botanical care framed in sunlit sage glass, mineral water ripples, and basalt poise.',
    accent: '#5E7054',
    surfaceTint: '#EDF2EB',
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
        { clipPath: 'inset(10% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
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
    <section className="collection-discovery" id="collection-discovery" aria-labelledby="collection-title">
      <div className="container">
        <Reveal trigger="view" className="collection-discovery__head">
          <div>
            <p className="eyebrow">By category</p>
            <h2 className="title-2" id="collection-title">
              Collection <em>discovery</em>
            </h2>
          </div>
          <p>Distinct visual territories for Face Care and Hair Care — each linking directly into the catalogue.</p>
        </Reveal>

        <div ref={gridRef} className="collection-discovery__grid">
          {COLLECTIONS.map((collection, index) => (
            <article
              key={collection.id}
              className={`collection-card group ${index === 0 ? 'collection-card--lead' : 'collection-card--companion'}`}
              style={{
                '--collection-accent': collection.accent,
                '--collection-surface': collection.surfaceTint,
              } as CSSProperties}
            >
              <Link href={collection.navHref} className="collection-card__link">
                <div className="collection-card__media">
                  <Image
                    src={collection.desktopImage}
                    alt={collection.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="hidden lg:block object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <Image
                    src={collection.mobileImage}
                    alt={collection.alt}
                    fill
                    sizes="100vw"
                    className="lg:hidden object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="collection-card__pill">
                    <span>{collection.index}</span>
                    <span>·</span>
                    <span>{collection.count}</span>
                  </span>
                </div>

                <div className="collection-card__content">
                  <div className="collection-card__title-row">
                    <h3>{collection.title}</h3>
                    <span className="collection-card__cta">
                      {collection.navLabel}
                      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                  <p>{collection.description}</p>
                  <span className="collection-card__note">Concept atmosphere · authorized product imagery pending</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
