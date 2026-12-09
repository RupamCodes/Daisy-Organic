'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function EditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mainPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mainPhoto = mainPhotoRef.current;
    if (!section || !mainPhoto) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainPhoto,
        { clipPath: 'inset(5% 0% 5% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        },
      );

      if (window.innerWidth >= 1024) {
        gsap.fromTo(
          mainPhoto.querySelector('img'),
          { scale: 1.07, yPercent: -3 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="editorial" id="practice" aria-labelledby="editorial-title">
      <div className="editorial__backdrop" ref={mainPhotoRef}>
        <Image
          src="/assets/campaigns/editorial-desktop.webp"
          alt="Deep orchid chiaroscuro botanical macro of dewy lilac daisy petals against dark pleated silk"
          fill
          sizes="100vw"
          className="hidden lg:block object-cover object-[74%_center]"
        />
        <Image
          src="/assets/campaigns/editorial-mobile.webp"
          alt="Dew-kissed lilac daisy petals over dark pleated orchid silk"
          fill
          sizes="100vw"
          className="lg:hidden object-cover object-center"
        />
        <div className="editorial__scrim" aria-hidden="true" />
      </div>

      <div className="container editorial__grid">
        <div className="editorial__copy">
          <p className="eyebrow">
            <span>Deep Orchid Editorial</span>
          </p>

          <h2 className="display-2" id="editorial-title">
            Care is a practice, <em>not a promise.</em>
          </h2>

          <p className="lede">
            Five botanical gestures, composed without noise — gentle daily cleansing, barrier soothing, and quiet clarity.
          </p>

          <Link className="button button--outline editorial__cta" href="/shop">
            Explore the Collection
            <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
