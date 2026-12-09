'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/animation/reveal';
import { getProductByID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';

gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  {
    id: 'face-care',
    index: 'Collection 01',
    count: '4 products · 50 g',
    title: 'Face Care',
    description:
      'Targeted everyday face creams and spot-reducing lotions for blemish clarity and pigmentation tone — anchored across porcelain, magenta, rose, cyan, and deep orchid.',
    accent: '#A83978',
    surfaceTint: '#F7F1F5',
    navLabel: 'Discover Face Care',
    navHref: '/shop?category=face-treatment',
    desktopImage: '/assets/collections/face-care-desktop.webp',
    mobileImage: '/assets/collections/face-care-mobile.webp',
    alt: 'Sculpted alabaster dish holding luminous pearl skincare cream swirl with blush petals on honed travertine',
    productIds: ['P001', 'P002', 'P003', 'P004'] as const,
  },
  {
    id: 'hair-care',
    index: 'Collection 02',
    count: '1 product · 200 ml',
    title: 'Hair Care',
    description:
      'Strength-focused herbal hair formulation paired with sage glass and sunlit mineral water (listed Shampoo with conflicting Form: Oil note).',
    accent: '#5E7054',
    surfaceTint: '#EDF2EB',
    navLabel: 'Explore Hair Care',
    navHref: '/shop?category=hair-care',
    desktopImage: '/assets/collections/hair-care-desktop.webp',
    mobileImage: '/assets/collections/hair-care-mobile.webp',
    alt: 'Smooth river basalt stones and frosted sage glass immersed in rippling sunlit mineral water with eucalyptus and sage stems',
    productIds: ['P005'] as const,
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
            <p className="eyebrow">By Category</p>
            <h2 className="title-2" id="collection-title">
              Collection <em>discovery</em>
            </h2>
          </div>
          <p>
            Editorial visual territories paired directly with their constituent Face Care and Hair Care products.
          </p>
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

                  {/* Anchored Product Thumbnails Strip inside Collection Canvas */}
                  <div
                    className="absolute bottom-3 left-3 right-3 z-[3] flex items-center gap-2 border border-[rgba(250,248,244,0.28)] bg-[#FAF8F4]/90 p-2 backdrop-blur-md"
                    aria-hidden="true"
                  >
                    <div className="flex items-center gap-1.5">
                      {collection.productIds.map((id) => {
                        const m = getProductMedia(id);
                        return (
                          <span
                            key={id}
                            className="relative h-10 w-8 overflow-hidden border border-[rgba(36,33,38,0.16)] bg-[#F1EAE1]"
                          >
                            <Image src={m.cutout} alt="" fill sizes="40px" className="object-contain p-0.5" />
                          </span>
                        );
                      })}
                    </div>
                    <div className="min-w-0 flex-1 pl-1">
                      <span className="block truncate font-ui text-[0.6rem] font-bold uppercase tracking-[0.11em] text-[#242126]">
                        {collection.productIds
                          .map((id) => getProductByID(id)?.displayName.replace('Daisy Organic ', ''))
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                      <span className="block font-ui text-[0.55rem] uppercase tracking-[0.1em] text-[#5E5661]">
                        Unbranded form references · Packshots pending
                      </span>
                    </div>
                  </div>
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
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
