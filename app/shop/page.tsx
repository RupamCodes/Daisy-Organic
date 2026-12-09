'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Product } from '@/domains/products/types';
import { getAllProducts, getProductsByCategory } from '@/domains/products/adapter';
import { ProductCard } from '@/components/ui/product-card';
import { Reveal } from '@/components/animation/reveal';
import { Search } from 'lucide-react';
import type { CSSProperties } from 'react';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Face Care', value: 'face-treatment' },
  { label: 'Hair Care', value: 'hair-care' },
] as const;

const ACCENT_COLORS: Record<string, string> = {
  P001: 'var(--accent-p001)',
  P002: 'var(--accent-p002)',
  P003: 'var(--accent-p003)',
  P004: 'var(--accent-p004)',
  P005: 'var(--accent-p005)',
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

  return (
    <>
      <div className="page-hero" data-page-hero>
        <div className="container page-hero__grid">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow__index">Shop</span> The collection</p>
            <h1 className="display-2">Five formulations,<br /><em>one practice.</em></h1>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="page-hero__aside">
              <p>
                Everyday essentials for face and hair. Each entry is a seller-listed research record;
                imagery is concept work — authorized packshots pending.
              </p>
              <div className="page-hero__meta">
                <span>5 products</span>
                <span>·</span>
                <span>Demo pricing</span>
                <span>·</span>
                <span>No genuine orders</span>
              </div>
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
                aria-pressed={hydrated ? category === filter.value : true}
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
            {sorted.map((product, index) => (
              <Reveal
                key={product.id}
                trigger="view"
                delay={index * 0.05}
                className={`shop-card ${sorted.length === 1 ? 'shop-card--single' : ''}`}
              >
                <div data-accent={product.id} style={{ '--row-accent': ACCENT_COLORS[product.id] } as CSSProperties}>
                  <ProductCard product={product} />
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
