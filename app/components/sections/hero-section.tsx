'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animation/reveal';
import { Rosette } from '@/components/ui/rosette';
import { useEffect, useRef } from 'react';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const campaignRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const campaign = campaignRef.current;
    if (!hero || !campaign) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reducedMotion.matches || window.innerWidth < 769) {
        campaign.style.removeProperty('--parallax-y');
        return;
      }
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      campaign.style.setProperty('--parallax-y', `${(progress * 38).toFixed(2)}px`);
    };
    const queueUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    reducedMotion.addEventListener('change', queueUpdate);
    return () => {
      window.removeEventListener('scroll', queueUpdate);
      window.removeEventListener('resize', queueUpdate);
      reducedMotion.removeEventListener('change', queueUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <section ref={heroRef} className="home-hero" id="hero-section" aria-labelledby="hero-title">
        <div className="home-hero__grid">
          <Reveal className="home-hero__copy">
            <p className="eyebrow home-hero__eyebrow">
              <span className="eyebrow__index">01</span> A study in everyday care
            </p>
            <h1 className="display-1 home-hero__title" id="hero-title">
              <span className="line-mask"><span>Care, in</span></span>
              <span className="line-mask"><span><em>full bloom.</em></span></span>
            </h1>
            <p className="home-hero__lede">
              A contemporary botanical beauty house, imagined around five seller-listed everyday care products from
              Hooghly, West Bengal. An independent concept study, not an official store.
            </p>
            <div className="home-hero__actions">
              <Link className="button button--primary" href="/shop">
                Explore the five studies <ArrowRight size={16} strokeWidth={1.4} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="#practice">Read our approach</Link>
            </div>
            <p className="home-hero__micro">
              <span>Five researched records</span><span className="dot" aria-hidden="true" />
              <span>One everyday practice</span><span className="dot" aria-hidden="true" />
              <span>Imagery reserved</span>
            </p>
          </Reveal>

          <Reveal delay={0.15} className="home-hero__art">
            <div className="hero-specimen" aria-label="Reserved product image study for P001 Anti Pimple Cream">
              <span className="hero-specimen__bar" aria-hidden="true" />
              <div className="hero-specimen__campaign" ref={campaignRef} aria-hidden="true">
                <Image
                  src="/assets/hero/hero-desktop.svg"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="hidden lg:block object-cover"
                />
                <Image
                  src="/assets/hero/hero-mobile.svg"
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  className="lg:hidden object-cover"
                />
              </div>
              <div className="hero-specimen__meta">
                <span className="label">Study 01 / 05<br />Face · cream</span>
                <span className="label">Hooghly, WB<br />Concept identity</span>
              </div>
              <Rosette className="hero-specimen__rosette" />
              <div className="hero-specimen__frame">
                <span className="frame-id">P001</span>
                <span className="frame-rule" aria-hidden="true" />
                <span className="frame-copy">Authorized packshot<br />reserved</span>
              </div>
              <span className="hero-specimen__vertical">Unofficial concept · no genuine packaging shown</span>
              <div className="hero-specimen__foot">
                <span className="specimen-name">Anti Pimple<br />Cream</span>
                <span className="specimen-meta">50 g<br />Demo pricing only</span>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="home-hero__foot">
          <span>P001—P005</span>
          <span>50 g — 200 ml</span>
          <span className="foot-accent">Concept direction · 2026</span>
        </div>
      </section>

      <div className="name-band" aria-label="Concept summary">
        <div className="name-band__inner">
          <span><strong>Daisy Organic</strong> · a concept study</span>
          <span>Botanical · editorial · everyday</span>
          <span>Hooghly, West Bengal</span>
        </div>
      </div>
    </>
  );
}
