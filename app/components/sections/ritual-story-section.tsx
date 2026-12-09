'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCT_MEDIA } from '@/domains/products/media';
import { BotanicalLineIllustration } from '@/components/ui/bloom-graphics';

gsap.registerPlugin(ScrollTrigger);

const GENUINE_PAIRS = [
  {
    id: 'P001',
    name: 'Anti Pimple Cream',
    rawSrc: PRODUCT_MEDIA.P001.authenticOrigin!,
    rawAlt: PRODUCT_MEDIA.P001.authenticAlt ?? PRODUCT_MEDIA.P001.alt,
    studioSrc: PRODUCT_MEDIA.P001.cutout,
    studioAlt: PRODUCT_MEDIA.P001.detailAlt,
    spec: PRODUCT_MEDIA.P001.authenticOriginSpec ?? '500×480 raw JPEG',
    slug: 'daisy-organic-anti-pimple-cream',
  },
  {
    id: 'P002',
    name: 'De Pigmentation Cream',
    rawSrc: PRODUCT_MEDIA.P002.authenticOrigin!,
    rawAlt: PRODUCT_MEDIA.P002.authenticAlt ?? PRODUCT_MEDIA.P002.alt,
    studioSrc: PRODUCT_MEDIA.P002.cutout,
    studioAlt: PRODUCT_MEDIA.P002.detailAlt,
    spec: PRODUCT_MEDIA.P002.authenticOriginSpec ?? '408×500 raw JPEG',
    slug: 'daisy-organic-de-pigmentation-cream',
  },
] as const;

export function RitualStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll('[data-ritual-card]');
      const drawPaths = section.querySelectorAll('[data-draw-path]');
      const headlineSpans = section.querySelectorAll('.bloom-line-mask > span');

      if (headlineSpans.length) {
        gsap.from(headlineSpans, {
          yPercent: 68,
          duration: 0.74,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        });
      }

      if (cards.length) {
        gsap.from(cards, {
          y: 18,
          duration: 0.68,
          stagger: 0.12,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        });
      }

      if (drawPaths.length) {
        gsap.fromTo(
          drawPaths,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.0,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section border-t border-[rgba(36,33,38,0.08)] bg-[#FAF8F4]"
      id="ritual"
      aria-labelledby="ritual-title"
    >
      <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Genuine Raw Packshots Side-by-Side with Clean Studio Renders */}
        <div className="relative rounded-[28px] bg-[#E8D9F4]/40 p-5 sm:p-7">
          <div className="grid grid-cols-2 gap-4">
            {GENUINE_PAIRS.map((item) => (
              <Link
                key={item.id}
                data-ritual-card
                href={`/product/${item.slug}`}
                className="group flex flex-col gap-2.5 rounded-[20px] bg-[#FAF8F4] p-3 shadow-[0_12px_28px_rgba(89,55,107,0.09)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-[#242126]/6 bg-[#FAF8F4]">
                    <Image
                      src={item.rawSrc}
                      alt={item.rawAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 22vw, 130px"
                      className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-[#242126]/6 bg-[#FAF8F4]">
                    <Image
                      src={item.studioSrc}
                      alt={item.studioAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 22vw, 130px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="px-0.5">
                  <p className="font-ui text-xs font-semibold text-[#242126] group-hover:text-[#59376B]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 font-ui text-[0.65rem] text-[#5E5661]">
                    Raw original vs AI studio · {item.spec}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="pointer-events-none absolute -bottom-4 -right-2 hidden h-24 w-24 rounded-full bg-[#FAF8F4]/95 p-2.5 text-[#59376B] shadow-md sm:block">
            <BotanicalLineIllustration className="h-full w-full" />
          </div>
        </div>

        {/* Concise Transparency Copy */}
        <div className="flex flex-col items-start gap-5">
          <p className="eyebrow text-[#59376B]">
            <span>Verified Originals &amp; AI Transparency</span>
          </p>

          <h2 className="display-2 max-w-[13ch] text-[#242126]" id="ritual-title">
            <span className="bloom-line-mask block">
              <span>
                Genuine packs, <em>clear boundaries.</em>
              </span>
            </span>
          </h2>

          <p className="max-w-[44ch] font-ui text-base leading-relaxed text-[#5E5661]">
            Authentic low-resolution supplier originals for Anti Pimple Cream and De Pigmentation Cream anchor our visual archive, paired clearly with AI studio renders and clearly labelled packaging concepts for P004, P005, and extended range previews.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link href="/about#photography" className="button button--outline group/audit">
              <span>Inspect 17-File Asset Audit</span>
              <ArrowRight
                size={15}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover/audit:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/about#wholesale"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 font-ui text-sm font-semibold text-[#59376B] underline decoration-[#59376B]/35 underline-offset-4 hover:text-[#A83978]"
            >
              Wholesale Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
