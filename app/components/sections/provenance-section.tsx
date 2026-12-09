'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Camera, AlertTriangle } from 'lucide-react';
import { Reveal } from '@/components/animation/reveal';
import { PRODUCT_MEDIA } from '@/domains/products/media';

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    title: 'Seller-listed origin',
    copy: 'Product names, pack sizes, and wholesale reference values are sourced from public TradeIndia listings for Rupnagar Organics (Hooghly, West Bengal).',
    tag: 'Recorded source',
    tagClass: 'tag--research',
  },
  {
    title: 'Owner packshots awaited',
    copy: 'Supplier images hosted on tiimg.tistatic.com fail TLS validation and carry no reuse licence. Unbranded pack-form silhouettes are shown cleanly until authorized photos arrive.',
    tag: 'Authorization pending',
    tagClass: 'tag--pending',
  },
  {
    title: 'Zero fabricated claims',
    copy: 'No clinical trials, organic certifications, testimonials, invented INCI lists, or synthetic Daisy Organic packaging logos are presented as real.',
    tag: 'Editorial guarantee',
    tagClass: 'tag--verified',
  },
] as const;

export function ProvenanceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatMacroRef = useRef<HTMLDivElement>(null);
  const [checklistOpen, setChecklistOpen] = useState(false);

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

  const mediaEntries = Object.values(PRODUCT_MEDIA);

  return (
    <section ref={sectionRef} className="section provenance" id="provenance" aria-labelledby="provenance-title">
      <div className="container provenance__grid">
        {/* Left: Editorial story, quote & overlapping Beauty Ritual diptych */}
        <div className="provenance__copy">
          <Reveal trigger="view">
            <p className="eyebrow">
              <span className="eyebrow__index">07</span>
              <span>Sourcing &amp; Transparency</span>
            </p>
            <h2 className="display-2" id="provenance-title">
              The honesty <em>layer.</em>
            </h2>
            <p className="lede">
              Built like a modern beauty flagship while keeping supplier ambiguities, unconfirmed formulas,
              and pending brand photography completely transparent.
            </p>
            <blockquote className="provenance__quote">“Nothing here is dressed up as proof.”</blockquote>
          </Reveal>

          <Reveal trigger="view" delay={0.08} className="provenance__diptych">
            <figure className="diptych__primary">
              <Image
                src="/assets/lifestyle/ritual-desktop.webp"
                alt="Sunlit morning skincare ritual with hand grazing cool water and floating white daisy petals in sculpted travertine basin"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <figcaption>Morning Ritual Atmosphere · Unbranded Reference</figcaption>
            </figure>

            <figure ref={floatMacroRef} className="diptych__inset">
              <Image
                src="/assets/textures/cream-swirl.webp"
                alt="Close-up botanical cream swirl in stoneware ceramic bowl"
                fill
                sizes="(max-width: 1024px) 48vw, 20vw"
                className="object-cover"
              />
              <figcaption>Formulation Texture</figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right: Honesty panels + Owner Acquisition Checklist + Botanical Atelier flat-lay */}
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

          {/* Expandable Owner Photography Acquisition Checklist */}
          <div className="border border-[rgba(36,33,38,0.18)] bg-[#FAF8F4] p-4">
            <button
              type="button"
              onClick={() => setChecklistOpen((v) => !v)}
              aria-expanded={checklistOpen}
              className="flex w-full items-center justify-between gap-3 text-left"
            >
              <span className="inline-flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-[0.12em] text-[#59376B]">
                <Camera size={14} aria-hidden="true" />
                Owner Photography &amp; Rights Checklist (P001–P005)
              </span>
              <ChevronDown
                size={16}
                className={`text-[#59376B] transition-transform duration-200 ${checklistOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {checklistOpen && (
              <div className="mt-4 grid gap-3 border-t border-[rgba(36,33,38,0.12)] pt-4 font-ui text-xs">
                <p className="text-[#5E5661]">
                  To replace the unbranded form silhouettes with live commercial photography, provide written licence
                  plus high-res front packshots, transparent cutouts, and back-label INCI shots for:
                </p>
                <div className="grid gap-2">
                  {mediaEntries.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 border border-[rgba(36,33,38,0.1)] bg-[#F1EAE1]/55 p-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="relative h-10 w-8 shrink-0 bg-[#FAF8F4] p-0.5 border border-[rgba(36,33,38,0.14)]">
                          <Image src={item.cutout} alt="" fill sizes="36px" className="object-contain" />
                        </span>
                        <div>
                          <strong className="block text-[#242126]">{item.id} · {item.formSummary}</strong>
                          <span className="block text-[0.6875rem] text-[#5E5661]">
                            {item.priorPackObservation}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-[#8A5A18]">
                        <AlertTriangle size={11} aria-hidden="true" /> Awaiting Photo
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Reveal trigger="view" delay={0.08}>
            <figure className="provenance__campaign">
              <Image
                src="/assets/campaigns/storytelling-desktop.webp"
                alt="Overhead travertine botanical flat-lay with white daisies, sage leaves, amber botanical vessels, and lilac ribbon"
                fill
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
              />
              <figcaption className="provenance__caption">Botanical Material Study · Unofficial Direction</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
