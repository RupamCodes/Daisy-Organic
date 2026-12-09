'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/animation/reveal';

gsap.registerPlugin(ScrollTrigger);

export function RitualStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const insetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const inset = insetRef.current;
    if (!section || !inset) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inset,
        { y: 20 },
        {
          y: -22,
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
    <section ref={sectionRef} className="section bg-[#F1EAE1]/70" id="ritual" aria-labelledby="ritual-title">
      <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Left: Calm Beauty Ritual Diptych */}
        <Reveal trigger="view" className="provenance__diptych !mt-0">
          <figure className="diptych__primary !border-0">
            <Image
              src="/assets/lifestyle/ritual-desktop.webp"
              alt="Sunlit morning skincare ritual with hand grazing cool water and floating white daisy petals in sculpted travertine basin"
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </figure>

          <figure ref={insetRef} className="diptych__inset !border-[#F1EAE1]">
            <Image
              src="/assets/textures/cream-swirl.webp"
              alt="Close-up botanical cream swirl in stoneware ceramic bowl"
              fill
              loading="eager"
              sizes="(max-width: 1024px) 48vw, 22vw"
              className="object-cover"
            />
          </figure>
        </Reveal>

        {/* Right: Restrained Brand Story & Transparent Demo Link */}
        <Reveal trigger="view" delay={0.08} className="flex flex-col items-start gap-6">
          <p className="eyebrow text-[#5E5661]">
            <span>Everyday Ritual &amp; Transparency</span>
          </p>

          <h2 className="display-2 max-w-[11ch]" id="ritual-title">
            A quieter kind <em>of care.</em>
          </h2>

          <div className="space-y-4 max-w-[44ch] text-base leading-relaxed text-[#5E5661]">
            <p>
              Inspired by five daily skin and hair essentials originating in Hooghly, West Bengal, this private showcase prioritizes visual stillness over excess claims.
            </p>
            <p className="text-sm">
              Every product entry preserves factual supplier records transparently — pricing is synthetic demonstration data, and genuine brand packshots remain pending owner authorization.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Link href="/about" className="button button--outline">
              About This Demo &amp; Product Info
              <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link href="/about#wholesale" className="text-link">
              Wholesale Enquiry
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
