'use client';

import Link from 'next/link';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { searchProducts } from '@/domains/products/adapter';
import { getProductStudy } from '@/domains/products/presentation';

const NAVIGATION_LINKS = [
  { href: '/shop', label: 'The collection' },
  { href: '/#practice', label: 'Our practice' },
  { href: '/#provenance', label: 'Provenance' },
  { href: '/#wholesale', label: 'Wholesale' },
];

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="wordmark" href="/" aria-label="Daisy Organic concept home" onClick={onClick}>
      <span className="wordmark__name">DAISY</span>
      <span className="wordmark__sub">Organic</span>
    </Link>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const { openCart } = useCartDrawerCtx();
  const results = searchProducts(query);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-header__inner">
          <Wordmark />
          <nav className="primary-nav" aria-label="Primary">
            {NAVIGATION_LINKS.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </nav>
          <div className="header-actions">
            <DialogPrimitive.Root open={searchOpen} onOpenChange={setSearchOpen}>
              <DialogPrimitive.Trigger asChild>
                <button className="icon-button" type="button" aria-label="Search the collection">
                  <Search aria-hidden="true" />
                </button>
              </DialogPrimitive.Trigger>
              <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="search-overlay" />
                <DialogPrimitive.Content className="search-panel" aria-describedby={undefined}>
                  <DialogPrimitive.Title className="sr-only">Search the collection</DialogPrimitive.Title>
                  <div className="search-panel__head">
                    <Search size={20} strokeWidth={1.4} aria-hidden="true" />
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search face, hair, tone, clarity…"
                      aria-label="Search studies"
                    />
                    <DialogPrimitive.Close className="search-panel__close">Close</DialogPrimitive.Close>
                  </div>
                  <div className="search-results" aria-live="polite">
                    {results.length > 0 ? results.map((product) => {
                      const study = getProductStudy(product.id);
                      return (
                        <Link
                          className="search-result"
                          href={`/product/${product.slug}`}
                          data-accent={product.id}
                          key={product.id}
                          onClick={() => setSearchOpen(false)}
                        >
                          <span className="search-result__num">{product.id.slice(2)}</span>
                          <span className="search-result__name">{study.name}</span>
                          <span className="search-result__meta">{study.pack} · {study.format}</span>
                        </Link>
                      );
                    }) : (
                      <p className="search-empty">No studies match “{query}”. Try “face”, “hair”, “tone” or “clarity”.</p>
                    )}
                  </div>
                </DialogPrimitive.Content>
              </DialogPrimitive.Portal>
            </DialogPrimitive.Root>

            <button
              className="icon-button bag-link"
              onClick={openCart}
              aria-label={`View demonstration bag, ${itemCount} items`}
            >
              <ShoppingBag aria-hidden="true" />
              <span className="bag-count" aria-live="polite">{itemCount}</span>
            </button>

            <DialogPrimitive.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <DialogPrimitive.Trigger asChild>
                <button className="menu-button" type="button" aria-label="Open navigation menu" aria-expanded={mobileMenuOpen}>
                  <span className="menu-button__lines" aria-hidden="true"><span /><span /></span>
                  Menu
                </button>
              </DialogPrimitive.Trigger>
              <DialogPrimitive.Portal>
                <DialogPrimitive.Content className="menu-overlay" aria-describedby={undefined}>
                  <DialogPrimitive.Title className="sr-only">Site menu</DialogPrimitive.Title>
                  <div className="menu-overlay__top">
                    <Wordmark onClick={() => setMobileMenuOpen(false)} />
                    <DialogPrimitive.Close className="icon-button menu-overlay__close" aria-label="Close menu">
                      <X aria-hidden="true" />
                    </DialogPrimitive.Close>
                  </div>
                  <div className="menu-overlay__body">
                    <nav className="menu-nav" aria-label="Mobile primary">
                      {NAVIGATION_LINKS.map((link, index) => (
                        <DialogPrimitive.Close asChild key={link.href}>
                          <Link href={link.href}><span>{String(index + 1).padStart(2, '0')}</span>{link.label}</Link>
                        </DialogPrimitive.Close>
                      ))}
                      <DialogPrimitive.Close asChild>
                        <Link href="/cart"><span>05</span>Demonstration bag</Link>
                      </DialogPrimitive.Close>
                    </nav>
                    <div className="menu-aside">
                      <div>
                        <p className="label">The concept</p>
                        <p>A contemporary botanical beauty house, imagined around five seller-listed studies from Hooghly, West Bengal.</p>
                      </div>
                      <p>Independent concept study. Not an official store. No products are for sale.</p>
                    </div>
                  </div>
                  <div className="menu-overlay__foot">Concept direction · D02 restoration · 2026 · Product imagery reserved</div>
                </DialogPrimitive.Content>
              </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
          </div>
        </div>
      </header>
    </>
  );
}
