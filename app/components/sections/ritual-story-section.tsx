'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_MEDIA } from '@/domains/products/media';
import { Reveal } from '@/components/animation/reveal';
import { BotanicalLineSpray } from '@/components/ui/joyful-botanicals';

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
  return (
    <section
      className="section bg-[#FAF8F4] border-t border-[rgba(36,33,38,0.08)]"
      id="ritual"
      aria-labelledby="ritual-title"
    >
      <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Genuine Raw Packshots Side-by-Side with Clean Studio Renders */}
        <Reveal trigger="view" className="relative rounded-[28px] bg-[#E8D9F4]/40 p-5 sm:p-7">
          <div className="grid grid-cols-2 gap-4">
            {GENUINE_PAIRS.map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.slug}`}
                className="group flex flex-col gap-2.5 rounded-[20px] bg-[#FAF8F4] p-3 shadow-[0_12px_28px_rgba(89,55,107,0.09)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-[#FAF8F4] border border-[#242126]/6">
                    <Image
                      src={item.rawSrc}
                      alt={item.rawAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 22vw, 130px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-[#FAF8F4] border border-[#242126]/6">
                    <Image
                      src={item.studioSrc}
                      alt={item.studioAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 22vw, 130px"
                      className="object-cover"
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
            <BotanicalLineSpray className="h-full w-full" />
          </div>
        </Reveal>

        {/* Concise Transparency Copy */}
        <Reveal trigger="view" delay={0.08} className="flex flex-col items-start gap-5">
          <p className="eyebrow text-[#59376B]">
            <span>Verified Originals &amp; AI Transparency</span>
          </p>

          <h2 className="display-2 max-w-[13ch] text-[#242126]" id="ritual-title">
            Genuine packs, <em>clear boundaries.</em>
          </h2>

          <p className="max-w-[44ch] font-ui text-base leading-relaxed text-[#5E5661]">
            Authentic low-resolution supplier originals for Anti Pimple Cream and De Pigmentation Cream anchor our visual archive, paired clearly with AI studio renders and clearly labelled packaging concepts for P004, P005, and extended range previews.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link href="/about#photography" className="button button--outline">
              Inspect 17-File Asset Audit
              <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <Link
              href="/about#wholesale"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 font-ui text-sm font-semibold text-[#59376B] underline decoration-[#59376B]/35 underline-offset-4 hover:text-[#A83978]"
            >
              Wholesale Enquiry
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
