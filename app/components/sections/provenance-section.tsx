'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/animation/reveal';

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    title: 'Seller-listed',
    copy: 'Product identity, pack size and wholesale listing price are recorded from TradeIndia. These are marketplace statements, not audited facts.',
    tag: 'Recorded',
    tagClass: 'tag--research',
  },
  {
    title: 'Awaiting confirmation',
    copy: 'Full INCI, directions, warnings, shelf life, consumer MRP, current stock and authorized pack photography are not available.',
    tag: 'Owner confirmation required',
    tagClass: 'tag--pending',
  },
  {
    title: 'Never invented',
    copy: 'No certification, clinical evidence, dermatologist approval, reviews, manufacturing history or founder story is produced to fill a gap.',
    tag: 'Editorial rule',
    tagClass: 'tag--verified',
  },
] as const;

export function ProvenanceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatMacroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const macro = floatMacroRef.current;
    if (!section || !macro) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        macro,
        { y: 24 },
        {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section provenance" id="provenance" aria-labelledby="provenance-title">
      <div className="container provenance__grid">
        {/* Left: Editorial story, quote & overlapping Beauty Ritual diptych */}
        <div className="provenance__copy">
          <Reveal trigger="view">
            <p className="eyebrow">
              <span className="eyebrow__index">05</span>
              <span>Ritual &amp; provenance</span>
            </p>
            <h2 className="display-2" id="provenance-title">
              The honesty <em>layer.</em>
            </h2>
            <p className="lede">
              Imagined as quiet everyday beauty rituals — never dressed up with invented heritage, clinical proof,
              or unverified brand photography.
            </p>
            <blockquote className="provenance__quote">“Nothing here is dressed up as proof.”</blockquote>
          </Reveal>

          {/* Beauty Ritual Diptych (A05 Lifestyle + A06 Cream Macro overlap) */}
          <Reveal trigger="view" delay={0.08} className="provenance__diptych">
            <figure className="diptych__primary">
              <Image
                src="/assets/lifestyle/ritual-desktop.webp"
                alt="Sunlit morning skincare ritual with hand grazing cool water and floating white daisy petals in sculpted travertine basin"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <figcaption>Ritual Study A05 · Unbranded Morning Light</figcaption>
            </figure>

            <figure ref={floatMacroRef} className="diptych__inset">
              <Image
                src="/assets/textures/cream-swirl.webp"
                alt="Close-up botanical cream swirl in stoneware ceramic bowl"
                fill
                sizes="(max-width: 1024px) 48vw, 20vw"
                className="object-cover"
              />
              <figcaption>Texture Study</figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right: Honesty panels + Overhead Botanical Atelier flat-lay */}
        <div className="provenance__right">
          <Reveal trigger="view" className="provenance__panels">
            {PANELS.map((panel, index) => (
              <article className="provenance-panel" key={panel.title}>
                <span className="provenance-panel__mark" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{panel.title}</h3>
                  <p>{panel.copy}</p>
                  <span className={`tag ${panel.tagClass}`}>{panel.tag}</span>
                </div>
              </article>
            ))}
          </Reveal>

          <Reveal trigger="view" delay={0.12} className="provenance__campaign">
            <Image
              src="/assets/campaigns/storytelling-desktop.webp"
              alt="Overhead botanical atelier flat-lay with daisies, frosted unbranded glass vessels, sage leaves, and lilac silk"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="hidden lg:block object-cover"
            />
            <Image
              src="/assets/campaigns/storytelling-mobile.webp"
              alt="Overhead botanical atelier flat-lay with daisies and frosted glass"
              fill
              sizes="100vw"
              className="lg:hidden object-cover"
            />
            <span className="provenance__caption">
              Atelier Study A07 · Unofficial concept direction · 2026
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
