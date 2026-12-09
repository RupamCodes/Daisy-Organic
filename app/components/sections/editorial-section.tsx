'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CurvedBloomBadge, FloatingPetalCluster } from '@/components/ui/joyful-botanicals';

gsap.registerPlugin(ScrollTrigger);

export function EditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(8% 4% 8% 4% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 32px)',
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        },
      );

      if (window.innerWidth >= 1024 && petalsRef.current) {
        gsap.to(petalsRef.current, {
          y: -34,
          rotate: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bloom-stage" id="practice" aria-labelledby="editorial-title">
      <div className="container relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div className="relative z-[2] flex flex-col items-start">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FAF8F4]/85 px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#A83978]" aria-hidden="true" />
            <span className="font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
              Signature Studio Study
            </span>
          </div>

          <h2 className="display-2 max-w-[10ch] text-[#242126]" id="editorial-title">
            Lighter routines, <em>brighter bloom.</em>
          </h2>

          <p className="mt-4 max-w-[34ch] font-ui text-base leading-relaxed text-[#5E5661]">
            Playful pastel tones, silky gel-and-cream textures, and gentle motion made for effortless everyday browsing.
          </p>

          <Link className="button button--primary mt-6" href="/shop">
            Browse the Range
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="relative">
          <div
            ref={petalsRef}
            className="pointer-events-none absolute -left-8 -top-8 z-[3] hidden w-44 opacity-90 sm:block"
            aria-hidden="true"
          >
            <FloatingPetalCluster className="h-auto w-full" />
          </div>

          <div ref={frameRef} className="bloom-stage__frame">
            <Image
              src="/assets/campaigns/bloom-campaign-v4-desktop.webp"
              alt="Overhead studio grid of pastel ceramic tiles in Soft Lilac, Butter Yellow, and Petal Pink topped with cooling gel drops and cream swirls"
              fill
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="hidden md:block object-cover"
            />
            <Image
              src="/assets/campaigns/bloom-campaign-v4-mobile.webp"
              alt="Pastel ceramic podiums with whipped cream and gel textures"
              fill
              sizes="100vw"
              className="md:hidden object-cover"
            />
          </div>

          <div className="pointer-events-none absolute -bottom-4 right-3 z-[3] h-24 w-24 sm:right-5 sm:h-28 sm:w-28">
            <CurvedBloomBadge idSuffix="editorial-seal" className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
