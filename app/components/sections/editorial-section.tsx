'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rosette } from '@/components/ui/rosette';

gsap.registerPlugin(ScrollTrigger);

export function EditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mainPhotoRef = useRef<HTMLDivElement>(null);
  const insetCardRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mainPhoto = mainPhotoRef.current;
    const insetCard = insetCardRef.current;
    if (!section || !mainPhoto) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Mask reveal for main chiaroscuro orchid campaign photograph
      gsap.fromTo(
        mainPhoto,
        { clipPath: 'inset(6% 0% 6% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.0,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        },
      );

      // Scroll-linked parallax layers (desktop only)
      if (window.innerWidth >= 1024) {
        gsap.fromTo(
          mainPhoto.querySelector('img'),
          { scale: 1.08, yPercent: -4 },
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

        if (insetCard) {
          gsap.fromTo(
            insetCard,
            { y: 36 },
            {
              y: -36,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            },
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="editorial" id="practice" aria-labelledby="editorial-title">
      {/* Background atmospheric dark orchid photograph */}
      <div className="editorial__backdrop" ref={mainPhotoRef}>
        <Image
          src="/assets/campaigns/editorial-desktop.webp"
          alt="Deep orchid chiaroscuro botanical macro of dewy lilac daisy petals against dark pleated silk"
          fill
          sizes="100vw"
          className="hidden lg:block object-cover object-[72%_center]"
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
        <div ref={copyRef} className="editorial__copy">
          <p className="eyebrow">
            <span className="eyebrow__index">03</span>
            <span>Deep orchid editorial</span>
          </p>

          <h2 className="display-2" id="editorial-title">
            Care is a practice, <em>not a promise.</em>
          </h2>

          <p className="lede">
            Five botanical gestures, composed without noise. Cleanse gently, soften daily, protect the barrier —
            imagined around the vocabulary already present in the range without inventing clinical authority.
          </p>

          <div className="editorial__gestures" aria-label="Three daily gestures">
            <div>
              <span>01</span>
              <strong>Cleanse</strong>
            </div>
            <div>
              <span>02</span>
              <strong>Soothe</strong>
            </div>
            <div>
              <span>03</span>
              <strong>Protect</strong>
            </div>
          </div>

          <Link className="button button--outline editorial__cta" href="/shop">
            Enter the collection
            <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="editorial__visual-col">
          <Rosette className="petal-field" />

          {/* Floating macro dew card creating parallax depth */}
          <figure ref={insetCardRef} className="editorial__macro-card">
            <div className="editorial__macro-media">
              <Image
                src="/assets/textures/dew-petal.webp"
                alt="Macro morning dew droplets clinging to white petals and soft lilac silk"
                fill
                sizes="(max-width: 1024px) 75vw, 24vw"
                className="object-cover"
              />
            </div>
            <figcaption>
              <span>Macro Study 02 · Petal Dew</span>
              <span>Concept Atmosphere Only</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
