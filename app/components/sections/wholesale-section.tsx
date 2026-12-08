'use client';

import { Reveal } from '@/components/animation/reveal';
import { Button } from '@/components/ui/button';

export function WholesaleSection() {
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
              <Button variant="primary" size="lg">Open a wholesale conversation</Button>
              <a
                href="/shop"
                className="inline-flex items-center justify-center px-4 py-2 border border-editorial-ink text-editorial-ink font-ui font-medium text-sm rounded-none hover:bg-editorial-ink hover:text-porcelain transition-colors"
              >
                Review the collection
              </a>
            </div>
            <p className="mt-4 text-xs text-secondary">This is a concept dialog. No message is sent and no distribution capability is claimed.</p>
          </Reveal>

          {/* Wholesale Campaign Art */}
          <Reveal delay={0.15} className="wholesale__art">
            <div className="relative w-full max-w-md mx-auto lg:mx-0">
              <svg
                className="w-full h-auto"
                viewBox="0 0 400 400"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <path d="M200 356C90 290 60 140 200 44C340 140 310 290 200 356Z" stroke="#E6D9F2" strokeWidth="1" />
                <path d="M200 356C130 270 130 130 200 44C270 130 270 270 200 356Z" stroke="#A83978" strokeWidth="1" />
                <circle cx="200" cy="200" r="156" stroke="#E6D9F2" strokeWidth="0.7" fill="none" opacity="0.5" />
              </svg>

              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-porcelain/80 backdrop-blur-sm rounded-sm text-xs text-secondary font-ui"
                aria-hidden="true"
              >
                Campaign study 01 · Original concept art
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}