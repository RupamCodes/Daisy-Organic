'use client';

import Image from 'next/image';
import Link from 'next/link';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Suspense, useEffect, useState, type CSSProperties } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/domains/products/types';
import { getAllProducts, getProductsByCategory } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import { ProductCard } from '@/components/ui/product-card';
import { RecentlyViewedSection } from '@/components/sections/recently-viewed-section';
import { Reveal } from '@/components/animation/reveal';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Face Care', value: 'face-treatment' },
  { label: 'Hair Care', value: 'hair-care' },
] as const;

const SORT_LABELS: Record<string, string> = {
  'name-asc': 'Name A–Z',
  'name-desc': 'Name Z–A',
  'price-asc': 'Price low to high',
  'price-desc': 'Price high to low',
};

const COLLECTION_BANNERS: Record<string, { src: string; alt: string; caption: string; ids: readonly string[] }> = {
  all: {
    src: '/assets/campaigns/lookbook-range.webp',
    alt: 'Daisy Organic five-product unbranded studio lineup across porcelain niches',
    caption: 'Complete Collection · 5 Daily Essentials',
    ids: ['P001', 'P002', 'P003', 'P004', 'P005'],
  },
  'face-treatment': {
    src: '/assets/collections/face-care-desktop.webp',
    alt: 'Alabaster dish holding glossy skincare emulsion and delicate pink petals',
    caption: 'Face Care · 4 Targeted Formulations (50 g)',
    ids: ['P001', 'P002', 'P003', 'P004'],
  },
  'hair-care': {
    src: '/assets/collections/hair-care-desktop.webp',
    alt: 'Mineral water stone basin and botanical sage stems',
    caption: 'Hair Care · 200 ml Formulation (Format Pending)',
    ids: ['P005'],
  },
};

function ShopContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const allProducts = Object.values(getAllProducts()) as unknown as Product[];

  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && ['all', 'face-treatment', 'hair-care', 'face', 'hair'].includes(cat)) {
      const normalized = cat === 'face' ? 'face-treatment' : cat === 'hair' ? 'hair-care' : cat;
      setCategory(normalized);
    } else if (!cat) {
      setCategory('all');
    }
  }, [searchParams]);

  const products =
    category === 'all' ? allProducts : getProductsByCategory(category);

  const filtered = query
    ? products.filter((p) =>
        [p.displayName, p.listingTitle, ...(p.concernTags as readonly string[])]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase()),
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
    const params = new URLSearchParams(searchParams.toString());
    if (value === 'all') params.delete('category');
    else params.set('category', value);
    const qs = params.toString();
    router.replace(qs ? `?${qs}` : pathname, { scroll: false });
  };

  const clearAllFilters = () => {
    setQuery('');
    setSort('default');
    selectCategory('all');
  };

  const hasActiveFilters = category !== 'all' || query.trim() !== '' || sort !== 'default';

  const categoryLabel =
    category === 'all'
      ? 'Full Collection'
      : category === 'face-treatment'
        ? 'Face Care'
        : 'Hair Care';

  const banner = COLLECTION_BANNERS[category] ?? COLLECTION_BANNERS.all;

  return (
    <>
      <div className="page-hero page-hero--illustrated" data-page-hero>
        <div className="container">
          <nav className="breadcrumb mb-6" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Shop</span>
          </nav>

          <div className="page-hero__grid">
            <Reveal className="page-hero__copy">
              <p className="eyebrow">
                <span className="eyebrow__index">Shop</span>
                <span>The Collection</span>
              </p>
              <h1 className="display-2">
                Five formulations,<br />
                <em>one everyday ritual.</em>
              </h1>
              <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-[#5E5661]">
                Focused face treatments and herbal hair care originating in Hooghly, West Bengal. Unbranded pack-form
                silhouettes and texture compositions are shown while official Daisy Organic photography remains pending.
              </p>
              <div className="page-hero__meta mt-5 flex flex-wrap gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#5E5661]">
                <span>5 products</span>
                <span>·</span>
                <span>Synthetic demo pricing</span>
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
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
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
                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 bg-[#FAF8F4]/92 px-3 py-2 backdrop-blur-sm border border-[rgba(36,33,38,0.14)]">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-[0.13em] text-[#242126]">
                    {banner.caption}
                  </span>
                  <div className="flex -space-x-1">
                    {banner.ids.map((id) => (
                      <span key={id} className="relative h-6 w-5 bg-[#F1EAE1] border border-[rgba(36,33,38,0.15)]">
                        <Image src={getProductMedia(id).cutout} alt="" fill sizes="24px" className="object-contain" />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="page-hero__rule" aria-hidden="true" />
      </div>

      {/* Filter & Search Toolbar */}
      <div className="shop-toolbar">
        <div className="container shop-toolbar__inner">
          <div className="!hidden md:!flex filter-chips" role="group" aria-label="Filter by collection">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className="chip"
                aria-pressed={category === filter.value}
                onClick={() => selectCategory(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Mobile Filter Trigger & Drawer */}
          <div className="!flex md:!hidden items-center justify-between gap-2 w-full">
            <div className="filter-chips" role="group" aria-label="Filter by collection">
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className="chip"
                  aria-pressed={category === filter.value}
                  onClick={() => selectCategory(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <DialogPrimitive.Root open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
              <DialogPrimitive.Trigger asChild>
                <button
                  type="button"
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[rgba(36,33,38,0.28)] bg-[#FAF8F4] px-3 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#242126]"
                  aria-label="Open sort and filter drawer"
                >
                  <SlidersHorizontal size={13} aria-hidden="true" /> Filter
                </button>
              </DialogPrimitive.Trigger>
              <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="drawer-overlay is-open" />
                <DialogPrimitive.Content className="cart-drawer is-open" aria-describedby={undefined}>
                  <div className="cart-drawer__head">
                    <DialogPrimitive.Title className="cart-drawer__title">Filter &amp; Sort</DialogPrimitive.Title>
                    <DialogPrimitive.Close className="icon-button" aria-label="Close filters">
                      <X size={18} aria-hidden="true" />
                    </DialogPrimitive.Close>
                  </div>
                  <div className="cart-drawer__body grid gap-6 content-start">
                    <div>
                      <p className="mb-2 font-ui text-xs font-bold uppercase tracking-[0.12em] text-[#59376B]">Collection</p>
                      <div className="grid gap-2">
                        {FILTERS.map((f) => (
                          <button
                            key={f.value}
                            type="button"
                            onClick={() => selectCategory(f.value)}
                            className={`border px-3.5 py-2.5 text-left font-ui text-xs uppercase tracking-[0.1em] ${
                              category === f.value
                                ? 'border-[#59376B] bg-[#59376B] text-[#FAF8F4]'
                                : 'border-[rgba(36,33,38,0.2)] text-[#242126]'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 font-ui text-xs font-bold uppercase tracking-[0.12em] text-[#59376B]">Sort By</p>
                      <div className="grid gap-2">
                        {[
                          { value: 'default', label: 'Collection order' },
                          { value: 'name-asc', label: 'Name A–Z' },
                          { value: 'name-desc', label: 'Name Z–A' },
                          { value: 'price-asc', label: 'Price low to high' },
                          { value: 'price-desc', label: 'Price high to low' },
                        ].map((s) => (
                          <button
                            key={s.value}
                            type="button"
                            onClick={() => setSort(s.value)}
                            className={`border px-3.5 py-2.5 text-left font-ui text-xs uppercase tracking-[0.1em] ${
                              sort === s.value
                                ? 'border-[#59376B] bg-[#59376B] text-[#FAF8F4]'
                                : 'border-[rgba(36,33,38,0.2)] text-[#242126]'
                            }`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="cart-drawer__foot">
                    <button
                      type="button"
                      className="button button--primary w-full justify-center"
                      onClick={() => setMobileFilterOpen(false)}
                    >
                      Show {sorted.length} Products
                    </button>
                  </div>
                </DialogPrimitive.Content>
              </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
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

      {/* Active Filter Chips Bar */}
      {hasActiveFilters && (
        <div className="border-b border-[rgba(36,33,38,0.12)] bg-[#F1EAE1]/55 py-2.5">
          <div className="container flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-ui text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#5E5661]">
                Active:
              </span>
              {category !== 'all' && (
                <button
                  type="button"
                  onClick={() => selectCategory('all')}
                  className="inline-flex items-center gap-1 border border-[rgba(36,33,38,0.22)] bg-[#FAF8F4] px-2.5 py-1 font-ui text-[0.65rem] uppercase tracking-[0.08em] text-[#242126]"
                >
                  {categoryLabel} <X size={11} aria-hidden="true" />
                </button>
              )}
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex items-center gap-1 border border-[rgba(36,33,38,0.22)] bg-[#FAF8F4] px-2.5 py-1 font-ui text-[0.65rem] uppercase tracking-[0.08em] text-[#242126]"
                >
                  “{query.trim()}” <X size={11} aria-hidden="true" />
                </button>
              )}
              {sort !== 'default' && (
                <button
                  type="button"
                  onClick={() => setSort('default')}
                  className="inline-flex items-center gap-1 border border-[rgba(36,33,38,0.22)] bg-[#FAF8F4] px-2.5 py-1 font-ui text-[0.65rem] uppercase tracking-[0.08em] text-[#242126]"
                >
                  {SORT_LABELS[sort] ?? sort} <X size={11} aria-hidden="true" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-link !text-[0.6875rem]"
            >
              Clear all filters
            </button>
          </div>
        </div>
      )}

      <section className="container pb-16" aria-label="Product collection">
        <div className="shop-count-row">
          <span>
            {sorted.length} product{sorted.length !== 1 ? 's' : ''}
          </span>
          <strong>{categoryLabel}</strong>
        </div>

        {sorted.length === 0 ? (
          <div className="empty-state">
            <h2>Nothing found</h2>
            <p>No products match your search criteria. Try clearing filters or trying another ingredient or concern.</p>
            <button type="button" className="button button--primary mt-4" onClick={clearAllFilters}>
              Clear all filters
            </button>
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

      <RecentlyViewedSection />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container py-20 text-sm text-[#5E5661]">Loading collection…</div>}>
      <ShopContent />
    </Suspense>
  );
}
