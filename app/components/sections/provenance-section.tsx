import Image from 'next/image';
import { Reveal } from '@/components/animation/reveal';

const PANELS = [
  {
    title: 'Seller-listed',
    copy: 'Product identity, pack size and wholesale listing price are recorded from TradeIndia. These are marketplace statements, not audited facts.',
    tag: 'Recorded',
    tagClass: 'tag--research',
  },
  {
    title: 'Awaiting confirmation',
    copy: 'Full INCI, directions, warnings, shelf life, consumer MRP, current stock and authorized pack photography are not available.',
    tag: 'Owner confirmation required',
    tagClass: 'tag--pending',
  },
  {
    title: 'Never invented',
    copy: 'No certification, clinical evidence, dermatologist approval, reviews, manufacturing history or founder story is produced to fill a gap.',
    tag: 'Editorial rule',
    tagClass: 'tag--verified',
  },
] as const;

export function ProvenanceSection() {
  return (
    <section className="section provenance" id="provenance" aria-labelledby="provenance-title">
      <div className="container provenance__grid">
        <Reveal trigger="view" className="provenance__copy">
          <p className="eyebrow"><span className="eyebrow__index">05</span> Provenance</p>
          <h2 className="display-2" id="provenance-title">The honesty layer.</h2>
          <p className="lede">
            This concept separates what the marketplace states from what the brand can prove. Ingredients, directions,
            certification and consumer pricing remain pending owner confirmation. The gaps are designed, not hidden.
          </p>
          <blockquote className="provenance__quote">“Nothing here is dressed up as proof.”</blockquote>
        </Reveal>

        <div>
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
          <Reveal trigger="view" delay={0.1} className="provenance__campaign">
            <Image
              src="/assets/campaigns/storytelling-desktop.svg"
              alt="Macro botanical concept artwork"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="hidden object-cover lg:block"
            />
            <Image
              src="/assets/campaigns/storytelling-mobile.svg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover lg:hidden"
            />
            <span>A study in everyday care · 2026</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
