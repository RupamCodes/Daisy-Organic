'use client';

import { Reveal } from '@/components/animation/reveal';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export function ProvenanceSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-porcelain" id="provenance" aria-labelledby="provenance-title">
      <div className="container mx-auto px-4">
        <div className="provenance__grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-center">
          {/* Provenance Copy */}
          <Reveal className="provenance__copy">
            <p className="eyebrow mb-4 sm:mb-6">
              <span className="eyebrow__index">05</span> Brand Storytelling
            </p>
            <h2 className="display-2 text-deep-orchid mb-6" id="provenance-title">
              The honesty layer.
            </h2>
            <p className="text-body-large mb-6 text-secondary">
              This concept separates what the marketplace states from what the brand can prove. Ingredients, directions, certification and consumer pricing remain pending owner confirmation. The gaps are designed, not hidden.
            </p>
            <blockquote className="text-display-3 text-deep-orchid font-light italic font-display mb-6">
              Nothing here is dressed up as proof.
            </blockquote>
          </Reveal>

          {/* Brand Storytelling Campaign Art */}
          <Reveal delay={0.15} className="provenance__panels">
            <div className="relative w-full">
              {/* Desktop Campaign Image */}
              <div className="hidden lg:block relative aspect-[20/13] overflow-hidden">
                <Image
                  src="/assets/campaigns/storytelling-desktop.svg"
                  alt="Macro botanical composition with abstract leaf venation structures, cellular petal forms, seed pod textures in orchid and sage tones"
                  fill
                  priority={false}
                  sizes="(max-width: 1440px) 100vw, 50vw"
                  className="object-cover"
                  quality={100}
                />
              </div>

              {/* Mobile Campaign Image */}
              <div className="lg:hidden relative aspect-[4/7] overflow-hidden">
                <Image
                  src="/assets/campaigns/storytelling-mobile.svg"
                  alt="Vertical macro botanical composition with vertical leaf venation, cellular forms, seed pod texture"
                  fill
                  priority={false}
                  sizes="100vw"
                  className="object-cover"
                  quality={100}
                />
              </div>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-secondary font-ui">
                A study in everyday care · 2026
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}