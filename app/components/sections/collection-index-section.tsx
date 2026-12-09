import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animation/reveal';
import { CollectionDiscoverySection } from '@/components/sections/collection-discovery-section';
import { BotanicalDivider } from '@/components/ui/botanical-ornament';
import { getProductByID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { PRODUCT_STUDIES } from '@/domains/products/presentation';

export function CollectionIndexSection() {
  return (
    <section className="section index-section" id="index" aria-labelledby="index-title">
      <div className="container">
        <Reveal trigger="view" className="index-section__head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__index">06</span>
              <span>Range Index</span>
            </p>
            <h2 className="title-1" id="index-title">
              The collection, <em>at a glance.</em>
            </h2>
          </div>
          <Link className="text-link" href="/shop">Open Full Shop</Link>
        </Reveal>

        <div className="index-list">
          {PRODUCT_STUDIES.map((study, index) => {
            const product = getProductByID(study.id);
            const media = getProductMedia(study.id);
            if (!product) return null;
            return (
              <Link
                className="index-row"
                href={`/product/${product.slug}`}
                data-accent={study.id}
                key={study.id}
              >
                <span className="index-row__num">{String(index + 1).padStart(2, '0')}</span>
                <span className="index-row__thumb relative overflow-hidden" aria-hidden="true">
                  <Image
                    src={media.thumb}
                    alt=""
                    width={64}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="index-row__name">{study.name}</span>
                <span className="index-row__concern">{study.concernLabel}</span>
                <span className="index-row__pack">{study.pack} · {study.format}</span>
                <span className="index-row__arrow" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={1.3} />
                </span>
                <span className="index-row__preview" aria-hidden="true">
                  <Image
                    src={media.primary}
                    alt=""
                    fill
                    sizes="140px"
                    className="object-cover"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="container">
        <BotanicalDivider className="my-8 text-[#59376B]" />
      </div>

      <CollectionDiscoverySection />
    </section>
  );
}
