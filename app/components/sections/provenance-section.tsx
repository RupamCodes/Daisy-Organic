'use client';

import { Reveal } from '@/components/animation/reveal';

export function ProvenanceSection() {
  return (
    <section className="py-16 sm:py-24 bg-porcelain" id="provenance" aria-labelledby="provenance-title">
      <div className="container mx-auto px-4">
        <div className="provenance__grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-center">
          {/* Provenance Copy */}
          <Reveal className="provenance__copy">
            <p className="eyebrow mb-4 sm:mb-6">
              <span className="eyebrow__index">05</span> Provenance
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

          {/* Provenance Panels */}
          <Reveal delay={0.15} className="provenance__panels">
            <article className="provenance-panel mb-4 sm:mb-6">
              <span className="text-xs text-secondary w-6 block mb-2" aria-hidden="true">01</span>
              <div>
                <h3 className="font-display font-light text-deep-orchid text-h3 mb-2">Seller-listed</h3>
                <p className="text-sm text-secondary mb-2">
                  Product identity, pack size and wholesale listing price are recorded from TradeIndia. These are
                  marketplace statements, not audited facts.
                </p>
                <span className="text-xs px-2 py-1 bg-petal-magenta/10 text-petal-magenta font-ui text-xs rounded-sm">Recorded</span>
              </div>
            </article>

            <article className="provenance-panel mb-4 sm:mb-6">
              <span className="text-xs text-secondary w-6 block mb-2" aria-hidden="true">02</span>
              <div>
                <h3 className="font-display font-light text-deep-orchid text-h3 mb-2">Awaiting confirmation</h3>
                <p className="text-sm text-secondary mb-2">
                  Full INCI, directions, warnings, shelf life, consumer MRP, current stock and authorized pack
                  photography are not available.
                </p>
                <span className="text-xs px-2 py-1 bg-deep-orchid/10 text-deep-orchid font-ui text-xs rounded-sm">
                  Owner confirmation required
                </span>
              </div>
            </article>

            <article className="provenance-panel">
              <span className="text-xs text-secondary w-6 block mb-2" aria-hidden="true">03</span>
              <div>
                <h3 className="font-display font-light text-deep-orchid text-h3 mb-2">Never invented</h3>
                <p className="text-sm text-secondary mb-2">
                  No certification, clinical evidence, dermatologist approval, reviews, manufacturing history or
                  founder story is produced to fill a gap.
                </p>
                <span className="text-xs px-2 py-1 bg-petal-magenta/20 text-deep-orchid font-ui text-xs rounded-sm">Editorial rule</span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}