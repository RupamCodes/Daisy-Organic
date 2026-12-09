'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animation/reveal';
import { BotanicalLineSpray } from '@/components/ui/joyful-botanicals';

export function RitualStorySection() {
  return (
    <section
      className="section bg-[#FAF8F4] border-t border-[rgba(36,33,38,0.08)]"
      id="ritual"
      aria-labelledby="ritual-title"
    >
      <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Meaningful Minimal Pastel Studio Composition */}
        <Reveal trigger="view" className="relative flex items-center justify-center rounded-[30px] bg-[#E8D9F4]/45 p-6 sm:p-10">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#FAF8F4] shadow-[0_18px_42px_rgba(89,55,107,0.12)]">
            <Image
              src="/assets/campaigns/concept-tiles-v4.webp"
              alt="Pastel ceramic podiums in Petal Pink and Soft Lilac with light skincare gel and cream swirls"
              fill
              loading="eager"
              sizes="(max-width: 1024px) 92vw, 42vw"
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute -bottom-4 -right-2 h-28 w-24 rounded-full bg-[#FAF8F4]/92 p-2.5 text-[#59376B] shadow-md hidden sm:block">
            <BotanicalLineSpray className="h-full w-full" />
          </div>
        </Reveal>

        {/* Concise Concept Introduction */}
        <Reveal trigger="view" delay={0.08} className="flex flex-col items-start gap-5">
          <p className="eyebrow text-[#59376B]">
            <span>Concept &amp; Transparency</span>
          </p>

          <h2 className="display-2 max-w-[12ch] text-[#242126]" id="ritual-title">
            Honest concept, <em>open records.</em>
          </h2>

          <p className="max-w-[44ch] font-ui text-base leading-relaxed text-[#5E5661]">
            Five public product listings attributed to Rupnagar Organics (West Bengal) reimagined in a cheerful, minimalist shopping experience — with synthetic demo prices and full provenance records kept clear on the About page.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link href="/about" className="button button--outline">
              About &amp; Photo Status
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
