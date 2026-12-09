import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/animation/reveal';
import { Rosette } from '@/components/ui/rosette';

export function EditorialSection() {
  return (
    <section className="editorial" id="practice" aria-labelledby="editorial-title">
      <div className="editorial__grid">
        <Reveal trigger="view" className="editorial__copy">
          <p className="eyebrow"><span className="eyebrow__index">03</span> Editorial study</p>
          <h2 className="display-2" id="editorial-title">Care is a practice, <em>not a promise.</em></h2>
          <p className="lede">
            Five gestures, one ritual. This concept is built around ordinary care — cleansing, softening, protecting —
            and the botanical language the seller already uses. No heritage is invented; no clinical authority is borrowed.
          </p>
          <Link className="button button--outline" href="/shop">Enter the collection</Link>
        </Reveal>

        <Reveal trigger="view" delay={0.1} className="editorial__art">
          <Image
            src="/assets/campaigns/editorial-desktop.svg"
            alt="Deep orchid botanical campaign composition"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="editorial__campaign hidden lg:block"
          />
          <Image
            src="/assets/campaigns/editorial-mobile.svg"
            alt=""
            fill
            sizes="100vw"
            className="editorial__campaign lg:hidden"
          />
          <Rosette className="petal-field" />
          <div className="editorial__frame">
            <span className="frame-copy">Campaign study 01<br />Original concept art — no official brand imagery</span>
          </div>
          <span className="art-caption">A study in everyday care · 2026</span>
        </Reveal>
      </div>
    </section>
  );
}
