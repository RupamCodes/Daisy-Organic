'use client';

import { Reveal } from '@/components/animation/reveal';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export function WholesaleSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-porcelain" id="wholesale" aria-labelledby="wholesale-title">
      <div className="container mx-auto px-4">
        <div className="wholesale__grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-center">
          {/* Wholesale Copy */}
          <Reveal className="wholesale__copy">
            <p className="eyebrow mb-4 sm:mb-6">
              <span className="eyebrow__index">06</span> Wholesale
            </p>
            <h2 className="display-2 text-deep-orchid mb-6" id="wholesale-title">
              A quieter kind <em>of shelf.</em>
            </h2>
            <p className="text-body-large mb-6 text-secondary">
              A considered range for stockists who care about provenance as much as presentation. The wholesale
              conversation begins with confirmed product information, not a catalogue of claims.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex text-sm text-secondary">
                <span className="font-ui font-medium mr-2">Current line</span>
                <span>5 researched studies</span>
              </li>
              <li className="flex text-sm text-secondary">
                <span className="font-ui font-medium mr-2">Minimum order</span>
                <span>Marketplace-listed, not confirmed</span>
              </li>
              <li className="flex text-sm text-secondary">
                <span className="font-ui font-medium mr-2">Consumer pricing</span>
                <span>Pending owner confirmation</span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="primary" size="lg">
                Open a wholesale conversation
              </Button>
              <a
                href="/shop"
                className="inline-flex items-center justify-center px-4 py-2 border border-editorial-ink text-editorial-ink font-ui font-medium text-sm rounded-none hover:bg-editorial-ink hover:text-porcelain transition-colors"
              >
                Review the collection
              </a>
            </div>
            <p className="mt-4 text-xs text-secondary">
              This is a concept dialog. No message is sent and no distribution capability is claimed.
            </p>
          </Reveal>

          {/* Wholesale Campaign Art */}
          <Reveal delay={0.15} className="wholesale__art">
            <div className="relative w-full">
              {/* Desktop Campaign Image */}
              <div className="hidden lg:block relative aspect-[20/11] overflow-hidden">
                <Image
                  src="/assets/campaigns/wholesale-desktop.svg"
                  alt="Restrained deep editorial composition with architectural dark forms, subtle geometric dividers, minimal botanical stem reference"
                  fill
                  priority={false}
                  sizes="(max-width: 1440px) 100vw, 50vw"
                  className="object-cover"
                  quality={100}
                />
              </div>

              {/* Mobile Campaign Image */}
              <div className="lg:hidden relative aspect-[2/3] overflow-hidden">
                <Image
                  src="/assets/campaigns/wholesale-mobile.svg"
                  alt="Vertical deep editorial composition with vertical architectural forms, horizontal dividers"
                  fill
                  priority={false}
                  sizes="100vw"
                  className="object-cover"
                  quality={100}
                />
              </div>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-porcelain/80 backdrop-blur-sm rounded-sm text-xs text-secondary font-ui">
                Campaign study 01 · Original concept art
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}