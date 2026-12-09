'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { useRecentlyViewed } from '@/domains/commerce/recently-viewed-provider';
import { getProductByID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { formatPriceMinor } from '@/lib/utils';

export function RecentlyViewedSection({ excludeId }: { excludeId?: string }) {
  const { recentIds, clearRecent } = useRecentlyViewed();

  const visibleProducts = recentIds
    .filter((id) => id !== excludeId)
    .map((id) => getProductByID(id))
    .filter((p): p is NonNullable<ReturnType<typeof getProductByID>> => Boolean(p));

  if (visibleProducts.length === 0) return null;

  return (
    <section
      className="border-t border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]/55 py-10 md:py-14"
      aria-labelledby="recently-viewed-heading"
    >
      <div className="container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow !mb-1 text-[#59376B]">
              <Clock size={12} className="inline mr-1" aria-hidden="true" />
              Recently Viewed
            </p>
            <h2 id="recently-viewed-heading" className="font-display text-2xl md:text-3xl font-light text-[#242126]">
              Continue inspecting your ritual
            </h2>
          </div>
          <button
            type="button"
            className="text-link !text-xs text-[#5E5661]"
            onClick={clearRecent}
          >
            Clear history
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visibleProducts.map((product) => {
            const media = getProductMedia(product.id);
            return (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group flex flex-col border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4] transition-all duration-300 hover:border-[#59376B]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1EAE1]">
                  <Image
                    src={media.thumb}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 768px) 45vw, 200px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 h-8 w-6 border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4]/92 p-0.5">
                    <Image src={media.cutout} alt="" fill sizes="28px" className="object-contain" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <span className="font-ui text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-[#5E5661]">
                      {product.packSize.value} {product.packSize.unit} · {product.format.listed}
                    </span>
                    <h3 className="mt-1 font-display text-base leading-snug text-[#242126] group-hover:text-[#59376B]">
                      {product.displayName.replace('Daisy Organic ', '')}
                    </h3>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#242126]">
                    <span>{formatPriceMinor(product.price.amountMinor)}</span>
                    <ArrowRight size={13} className="text-[#59376B] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
