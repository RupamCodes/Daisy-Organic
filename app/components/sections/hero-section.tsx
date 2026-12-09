'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const mediaClipRef = useRef<HTMLDivElement>(null);
  const mediaImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const mediaClip = mediaClipRef.current;
    const mediaImg = mediaImgRef.current;
    if (!hero || !mediaClip || !mediaImg) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaClip,
        { clipPath: 'inset(2.5% 1.5% 2.5% 1.5%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'clipPath',
        },
      );

      gsap.fromTo(
        mediaImg,
        { scale: 1.05 },
        {
          scale: 1,
          duration: 1.35,
          ease: 'power2.out',
        },
      );

      if (window.innerWidth >= 1024) {
        gsap.to(mediaImg, {
          yPercent: 5,
          scale: 1.03,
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

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="flagship-hero" id="hero-section" aria-labelledby="hero-title">
      <div className="flagship-hero__stage">
        <div className="flagship-hero__clip" ref={mediaClipRef}>
          <div className="flagship-hero__media" ref={mediaImgRef}>
            <Image
              src="/assets/hero/hero-desktop.webp"
              alt="Sculptural lilac silk drapery, travertine stone plinth, and fresh white daisies in morning studio daylight"
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="hidden lg:block object-cover object-[66%_center]"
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

          <div className="flagship-hero__veil" aria-hidden="true" />
        </div>

        <div className="flagship-hero__container">
          <div className="flagship-hero__copy">
            <p className="eyebrow flagship-hero__eyebrow">
              <span>Botanical Skincare &amp; Hair Care</span>
            </p>

            <h1 className="display-1 flagship-hero__title" id="hero-title">
              <span className="line-mask"><span>Care, in</span></span>
              <span className="line-mask"><span><em>full bloom.</em></span></span>
            </h1>

            <p className="flagship-hero__lede">
              Five targeted daily face treatments and an herbal hair essential, presented in a calm editorial study while official packaging photography awaits authorization.
            </p>

            <div className="flagship-hero__actions">
              <Link className="button button--primary flagship-cta-magnetic" href="/shop">
                Shop the Collection
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/shop?category=face-treatment">
                Explore Face Care
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
