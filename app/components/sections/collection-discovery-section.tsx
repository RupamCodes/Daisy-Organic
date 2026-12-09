import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Reveal } from '@/components/animation/reveal';

const COLLECTIONS = [
  {
    id: 'face-care',
    title: 'Face Care',
    description: 'Targeted essentials for blemish, pigmentation, and spot concerns. Four formulations, one consistent standard.',
    accent: 'var(--accent-p001)',
    navLabel: 'Explore Face Care',
    navHref: '/shop?category=face',
    desktopImage: '/assets/collections/face-care-desktop.svg',
    mobileImage: '/assets/collections/face-care-mobile.svg',
    alt: 'Soft pink and porcelain botanical campaign composition',
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    description: 'Strength-focused care for hair fall resistance. One formulation, daily use.',
    accent: 'var(--accent-p005)',
    navLabel: 'Explore Hair Care',
    navHref: '/shop?category=hair',
    desktopImage: '/assets/collections/hair-care-desktop.svg',
    mobileImage: '/assets/collections/hair-care-mobile.svg',
    alt: 'Botanical sage and porcelain campaign composition',
  },
] as const;

export function CollectionDiscoverySection() {
  return (
    <section className="collection-discovery" id="collection-discovery" aria-labelledby="collection-title">
      <div className="container">
        <Reveal trigger="view" className="collection-discovery__head">
          <div>
            <p className="eyebrow">By category</p>
            <h2 className="title-2" id="collection-title">Collection discovery</h2>
          </div>
          <p>Organized by concern, curated by standard.</p>
        </Reveal>

        <div className="collection-discovery__grid">
          {COLLECTIONS.map((collection, index) => (
            <Reveal
              key={collection.id}
              trigger="view"
              delay={index * 0.1}
              className="collection-card"
            >
              <div
                className="collection-card__art"
                style={{ '--collection-accent': collection.accent } as CSSProperties}
              >
                <Image
                  src={collection.desktopImage}
                  alt={collection.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="hidden object-cover transition-transform duration-700 group-hover:scale-105 lg:block"
                />
                <Image
                  src={collection.mobileImage}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover lg:hidden"
                />
                <div className="collection-card__content">
                  <span className="label">{collection.title}</span>
                  <h3>{collection.title}</h3>
                  <p>{collection.description}</p>
                  <p className="collection-card__note">Concept artwork · authorized product imagery pending</p>
                  <Link href={collection.navHref} className="text-link">
                    {collection.navLabel}<ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
