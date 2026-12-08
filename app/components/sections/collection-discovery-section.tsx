'use client';

import { Reveal } from '@/components/animation/reveal';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const COLLECTIONS = [
  {
    id: 'face-care',
    title: 'Face Care',
    description: 'Targeted essentials for blemish, pigmentation, and spot concerns. Three formulations, one consistent standard.',
    accentColor: 'petal-magenta',
    softColor: 'soft-lilac',
    navLabel: 'Explore Face Care',
    navHref: '/shop?category=face',
    desktopImage: '/assets/collections/face-care-desktop.svg',
    mobileImage: '/assets/collections/face-care-mobile.svg',
    desktopAlt: 'Soft pink and porcelain composition with gentle fabric mounds, delicate floral gestures in rose and magenta',
    mobileAlt: 'Vertical pink/porcelain composition with vertical fabric flows, delicate floral stems',
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    description: 'Strength-focused care for hair fall resistance. One formulation, daily use.',
    accentColor: 'deep-sage',
    softColor: 'botanical-sage',
    navLabel: 'Explore Hair Care',
    navHref: '/shop?category=hair',
    desktopImage: '/assets/collections/hair-care-desktop.svg',
    mobileImage: '/assets/collections/hair-care-mobile.svg',
    desktopAlt: 'Botanical sage and porcelain composition with flowing fabric forms, abstract botanical flows in sage tones',
    mobileAlt: 'Vertical sage/porcelain composition with vertical flowing forms, abstract botanical flows',
  },
];

export function CollectionDiscoverySection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-porcelain" id="collection-discovery" aria-labelledby="collection-title">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <Reveal trigger="view" className="text-center mb-12 sm:mb-16">
          <p className="eyebrow mb-4">
            <span className="eyebrow__index">04</span> By Category
          </p>
          <h2 className="font-display font-light text-deep-orchid text-display-2 sm:text-display-3 mb-4" id="collection-title">
            Collection Discovery
          </h2>
          <p className="text-secondary text-body max-w-2xl mx-auto">
            Organized by concern, curated by standard.
          </p>
        </Reveal>

        {/* Collection Cards Grid */}
        <Reveal trigger="view" className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {COLLECTIONS.map((collection, index) => (
              <Reveal key={collection.id} trigger="view" delay={index * 0.1} className="relative">
                <div className="group relative h-[500px] lg:h-[600px] overflow-hidden rounded-none bg-porcelain">
                  {/* Desktop Collection Artwork */}
                  <div className="hidden lg:block relative w-full h-full">
                    <Image
                      src={collection.desktopImage}
                      alt={collection.desktopAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1440px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      quality={100}
                    />
                    {/* Gradient overlay for text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-porcelain/90 via-porcelain/40 to-transparent pointer-events-none" />
                  </div>

                  {/* Mobile Collection Artwork */}
                  <div className="lg:hidden relative w-full h-[400px]">
                    <Image
                      src={collection.mobileImage}
                      alt={collection.mobileAlt}
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-cover"
                      quality={100}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-porcelain/90 via-porcelain/40 to-transparent pointer-events-none" />
                  </div>

                  {/* Collection Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12 z-10">
                    <div className="space-y-4">
                      <span className={`eyebrow text-${collection.accentColor} font-ui uppercase tracking-wider`}>
                        {collection.title}
                      </span>
                      <h3 className="font-display font-light text-deep-orchid text-display-3 sm:text-display-2">
                        {collection.title}
                      </h3>
                      <p className="text-body text-secondary max-w-md">
                        {collection.description}
                      </p>
                      <p className="text-xs text-secondary italic">
                        [CONCEPT] Collection artwork. Product images pending authorization.
                      </p>
                      <a
                        href={collection.navHref}
                        className={`inline-flex items-center gap-2 mt-4 text-${collection.accentColor} font-ui font-medium text-sm hover:text-deep-orchid transition-colors`}
                      >
                        {collection.navLabel}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                          <path d="M2 8h12M8 4l4 4-4 4" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}