'use client';

import Image from 'next/image';
import { useEffect, useState, type CSSProperties } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/domains/products/types';
import { getAllProducts, getProductsByCategory } from '@/domains/products/adapter';
import { getProductStudy } from '@/domains/products/presentation';
import { ProductCard } from '@/components/ui/product-card';
import { Reveal } from '@/components/animation/reveal';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Face Care', value: 'face-treatment' },
  { label: 'Hair Care', value: 'hair-care' },
] as const;

const COLLECTION_BANNERS: Record<string, { src: string; alt: string; caption: string }> = {
  all: {
    src: '/assets/textures/dew-petal.webp',
    alt: 'Macro morning dew droplets resting on crisp white daisy petals and lilac silk',
    caption: 'Complete Line · Five Botanical Studies',
  },
  'face-treatment': {
    src: '/assets/collections/face-care-desktop.webp',
    alt: 'Alabaster dish holding glossy skincare emulsion and delicate pink petals',
    caption: 'Face Care · Four Daily Studies',
  },
  'hair-care': {
    src: '/assets/collections/hair-care-desktop.webp',
    alt: 'Basalt pebbles and frosted sage glass immersed in rippling mineral water',
    caption: 'Hair Care · Strength & Water Study',
  },
};

export default function ShopPage() {
  const router = useRouter();
  const pathname = usePathname();
  const allProducts = Object.values(getAllProducts()) as unknown as Product[];
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && ['all', 'face-treatment', 'hair-care', 'face', 'hair'].includes(cat)) {
      const normalized = cat === 'face' ? 'face-treatment' : cat === 'hair' ? 'hair-care' : cat;
      setCategory(normalized);
    }
  }, []);

  const products = category === 'all'
    ? allProducts
    : getProductsByCategory(category);

  const filtered = query
    ? products.filter((p) =>
        [p.displayName, p.listingTitle, ...(p.concernTags as readonly string[])]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase())
      )
    : products;

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'name-asc') return a.displayName.localeCompare(b.displayName);
    if (sort === 'name-desc') return b.displayName.localeCompare(a.displayName);
    if (sort === 'price-asc') return a.price.amountMinor - b.price.amountMinor;
    if (sort === 'price-desc') return b.price.amountMinor - a.price.amountMinor;
    return 0;
  });

  const selectCategory = (value: string) => {
    setCategory(value);
    const params = new URLSearchParams(window.location.search);
    if (value === 'all') params.delete('category');
    else params.set('category', value);
    const qs = params.toString();
    router.replace(qs ? `?${qs}` : pathname, { scroll: false });
  };

  const categoryLabel =
    category === 'all' ? 'Full collection'
      : category === 'face-treatment' ? 'Face care'
        : 'Hair care';

  const banner = COLLECTION_BANNERS[category] ?? COLLECTION_BANNERS.all;

  return (
    <>
      <div className="page-hero page-hero--illustrated" data-page-hero>
        <div className="container page-hero__grid">
          <Reveal className="page-hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__index">Shop</span>
              <span>The collection</span>
            </p>
            <h1 className="display-2">Five formulations,<br /><em>one practice.</em></h1>
            <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-[#5E5661]">
              Everyday essentials for face and hair. Each entry presents seller-listed specifications alongside
              original concept photography — authentic brand packshots remain pending owner authorization.
            </p>
            <div className="page-hero__meta mt-5 flex flex-wrap gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#5E5661]">
              <span>5 studies</span>
              <span>·</span>
              <span>Demo pricing</span>
              <span>·</span>
              <span>No genuine orders</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="page-hero__visual">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[rgba(36,33,38,0.16)] bg-[#F1EAE1]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={category}
                  initial={{ opacity: 0.4, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={banner.src}
                    alt={banner.alt}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute bottom-3 left-3 bg-[#FAF8F4]/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#242126] backdrop-blur-sm">
                {banner.caption}
              </span>
            </div>
          </Reveal>
        </div>
        <div className="page-hero__rule" aria-hidden="true" />
      </div>

      <div className="shop-toolbar">
        <div className="container shop-toolbar__inner">
          <div className="filter-chips" role="group" aria-label="Filter by collection">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className="chip"
                aria-pressed={hydrated ? category === filter.value : filter.value === 'all'}
                onClick={() => selectCategory(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="shop-search">
            <Search size={16} strokeWidth={1.4} aria-hidden="true" />
            <input
              type="search"
              className="input"
              placeholder="Search by name or concern…"
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="shop-sort">
            <label htmlFor="shop-sort">Sort</label>
            <select
              id="shop-sort"
              className="select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Collection order</option>
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="price-asc">Price low to high</option>
              <option value="price-desc">Price high to low</option>
            </select>
          </div>
        </div>
      </div>

      <section className="container" aria-label="Product collection">
        <div className="shop-count-row">
          <span>{sorted.length} product{sorted.length !== 1 ? 's' : ''}</span>
          <strong>{categoryLabel}</strong>
        </div>

        {sorted.length === 0 ? (
          <div className="empty-state">
            <h2>Nothing found</h2>
            <p>No products match your search. Try broadening the query or clearing filters.</p>
          </div>
        ) : (
          <div className="shop-grid">
            {sorted.map((product) => {
              const study = getProductStudy(product.id);
              return (
                <div
                  key={product.id}
                  className={`shop-card ${sorted.length === 1 ? 'shop-card--single' : ''}`}
                  data-accent={product.id}
                  style={{ '--row-accent': study.accentHex } as CSSProperties}
                >
                  <ProductCard product={product} />
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
