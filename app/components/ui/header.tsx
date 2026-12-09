'use client';

import Image from 'next/image';
import Link from 'next/link';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  X,
  ShoppingBag,
  Search,
  Heart,
  ChevronDown,
  GitCompare,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/domains/commerce/provider';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCompare } from '@/domains/commerce/compare-provider';
import { useRecentlyViewed } from '@/domains/commerce/recently-viewed-provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getAllProducts, getProductByID, searchProducts, type ProductID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import { formatPriceMinor } from '@/lib/utils';

const NAVIGATION_LINKS = [
  { href: '/#product-carousel', label: 'Collection' },
  { href: '/#product-discovery', label: 'Exhibition' },
  { href: '/#lookbook', label: 'Lookbook' },
  { href: '/#provenance', label: 'Provenance' },
  { href: '/#wholesale', label: 'Wholesale' },
];

type MegaPreviewKey =
  | { type: 'collection'; key: 'all' | 'face-treatment' | 'hair-care' }
  | { type: 'product'; productId: ProductID };

const COLLECTION_PREVIEWS = {
  all: {
    eyebrow: 'Full Collection · 5 Formulations',
    title: 'The Art of Everyday Care',
    subtitle: 'Four 50 g face treatments and one 200 ml hair formulation curated from West Bengal.',
    image: '/assets/campaigns/lookbook-range.webp',
    href: '/shop',
    cta: 'Shop All 5 Products',
  },
  'face-treatment': {
    eyebrow: 'Face Care · 4 Formulations (50 g)',
    title: 'Focused Daily Skin Treatments',
    subtitle: 'Creams and lotions for blemish clarity, pigmentation tone, and spot care.',
    image: '/assets/collections/face-care-desktop.webp',
    href: '/shop?category=face-treatment',
    cta: 'Discover Face Care',
  },
  'hair-care': {
    eyebrow: 'Hair Care · 1 Formulation (200 ml)',
    title: 'Botanical Hair Strength',
    subtitle: 'Root-focused formulation framed in sage and mineral water (Shampoo / Oil unconfirmed).',
    image: '/assets/collections/hair-care-desktop.webp',
    href: '/shop?category=hair-care',
    cta: 'Explore Hair Care',
  },
} as const;

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="wordmark" href="/" aria-label="Daisy Organic home" onClick={onClick}>
      <span className="wordmark__name">DAISY</span>
      <span className="wordmark__sub">Organic</span>
    </Link>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaPreview, setMegaPreview] = useState<MegaPreviewKey>({ type: 'collection', key: 'all' });
  const [query, setQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<'all' | 'face-treatment' | 'hair-care'>('all');
  const [scrolled, setScrolled] = useState(false);
  const [bagPulse, setBagPulse] = useState(false);

  const megaCloseTimer = useRef<number | null>(null);
  const lastHoverOpenedAt = useRef<number>(0);
  const headerRef = useRef<HTMLElement>(null);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);

  const pathname = usePathname();
  const isHome = pathname === '/';
  const { itemCount } = useCart();
  const { count: wishlistCount, openWishlist } = useWishlist();
  const { compareIds, openCompare } = useCompare();
  const { recentIds } = useRecentlyViewed();
  const prevCount = useRef(itemCount);
  const { openCart } = useCartDrawerCtx();

  const allProducts = Object.values(getAllProducts());
  const rawResults = query.trim() ? searchProducts(query.trim()) : allProducts;
  const searchResults =
    searchCategory === 'all'
      ? rawResults
      : rawResults.filter((p) => p.category === searchCategory);

  const recentProducts = recentIds
    .map((id) => getProductByID(id))
    .filter((p): p is NonNullable<ReturnType<typeof getProductByID>> => Boolean(p));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (itemCount > prevCount.current) {
      setBagPulse(true);
      const t = window.setTimeout(() => setBagPulse(false), 520);
      prevCount.current = itemCount;
      return () => window.clearTimeout(t);
    }
    prevCount.current = itemCount;
  }, [itemCount]);

  useEffect(() => {
    if (!megaOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        megaTriggerRef.current?.focus();
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [megaOpen]);

  const scheduleOpenMega = () => {
    if (megaCloseTimer.current) {
      window.clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
    if (!megaOpen) {
      lastHoverOpenedAt.current = Date.now();
      setMegaOpen(true);
    }
  };

  const scheduleCloseMega = () => {
    if (megaCloseTimer.current) window.clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 140);
  };

  const activePreviewData = (() => {
    if (megaPreview.type === 'product') {
      const p = getProductByID(megaPreview.productId);
      const m = getProductMedia(megaPreview.productId);
      const s = getProductStudy(megaPreview.productId);
      if (p) {
        return {
          eyebrow: `${p.id} · ${s.category} · ${p.packSize.value} ${p.packSize.unit}`,
          title: p.displayName.replace('Daisy Organic ', ''),
          subtitle: s.description,
          image: m.campaign,
          href: `/product/${p.slug}`,
          cta: 'View Product Details',
          cutout: m.cutout,
        };
      }
    }
    const base = COLLECTION_PREVIEWS[megaPreview.type === 'collection' ? megaPreview.key : 'all'];
    return { ...base, cutout: null as string | null };
  })();

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled ? ' is-scrolled' : ''}${isHome && !scrolled ? ' is-hero-top' : ''}${megaOpen ? ' is-mega-open' : ''}`}
      onMouseLeave={scheduleCloseMega}
    >
      <div className="site-header__inner">
        <Wordmark />

        <nav className="primary-nav" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => {
              scheduleOpenMega();
            }}
          >
            <button
              ref={megaTriggerRef}
              type="button"
              className="primary-nav__mega-trigger inline-flex items-center gap-1"
              aria-expanded={megaOpen}
              aria-haspopup="true"
              aria-controls="desktop-mega-menu"
              onClick={() => {
                if (Date.now() - lastHoverOpenedAt.current < 650) return;
                setMegaOpen((prev) => !prev);
              }}
            >
              <span>Shop</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {NAVIGATION_LINKS.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              onMouseEnter={() => setMegaOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          {/* Visual Search Modal */}
          <DialogPrimitive.Root open={searchOpen} onOpenChange={setSearchOpen}>
            <DialogPrimitive.Trigger asChild>
              <button className="icon-button" type="button" aria-label="Search products">
                <Search aria-hidden="true" />
              </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="search-overlay" />
              <DialogPrimitive.Content className="search-panel !max-w-[54rem]" aria-describedby={undefined}>
                <DialogPrimitive.Title className="sr-only">Search Daisy Organic collection</DialogPrimitive.Title>
                <div className="search-panel__head">
                  <Search size={19} strokeWidth={1.4} aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search creams, lotions, hair care, pimples…"
                    aria-label="Search products"
                  />
                  {query && (
                    <button
                      type="button"
                      className="text-link !text-[0.6875rem] mr-2"
                      onClick={() => setQuery('')}
                    >
                      Clear
                    </button>
                  )}
                  <DialogPrimitive.Close className="search-panel__close">Close</DialogPrimitive.Close>
                </div>

                {/* Collection quick filter strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(36,33,38,0.12)] bg-[#F1EAE1]/65 px-5 py-2.5">
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter search by collection">
                    {(
                      [
                        { value: 'all', label: 'All (5)' },
                        { value: 'face-treatment', label: 'Face Care (4)' },
                        { value: 'hair-care', label: 'Hair Care (1)' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSearchCategory(opt.value)}
                        aria-pressed={searchCategory === opt.value}
                        className={`px-3 py-1 font-ui text-[0.65rem] font-semibold uppercase tracking-[0.11em] border transition-colors ${
                          searchCategory === opt.value
                            ? 'border-[#59376B] bg-[#59376B] text-[#FAF8F4]'
                            : 'border-[rgba(36,33,38,0.2)] bg-[#FAF8F4] text-[#242126] hover:border-[#59376B]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <Link
                    href="/shop"
                    className="text-link !text-[0.6875rem]"
                    onClick={() => setSearchOpen(false)}
                  >
                    Open full Shop <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>

                <div className="search-results !max-h-[60vh] overflow-y-auto" aria-live="polite">
                  {recentProducts.length > 0 && !query.trim() && (
                    <div className="border-b border-[rgba(36,33,38,0.12)] px-4 py-3">
                      <p className="mb-2 flex items-center gap-1.5 font-ui text-[0.625rem] font-bold uppercase tracking-[0.14em] text-[#59376B]">
                        <Clock size={11} aria-hidden="true" /> Recently Viewed
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {recentProducts.map((rp) => {
                          const rm = getProductMedia(rp.id);
                          return (
                            <Link
                              key={rp.id}
                              href={`/product/${rp.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="inline-flex items-center gap-2 border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4] px-2.5 py-1.5 text-xs text-[#242126] hover:border-[#59376B]"
                            >
                              <span className="relative h-6 w-5 overflow-hidden bg-[#F1EAE1]">
                                <Image src={rm.thumb} alt="" fill sizes="24px" className="object-cover" />
                              </span>
                              <span>{rp.displayName.replace('Daisy Organic ', '')}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {searchResults.length > 0 ? (
                    searchResults.map((product) => {
                      const study = getProductStudy(product.id);
                      const media = getProductMedia(product.id);
                      return (
                        <Link
                          className="search-result"
                          href={`/product/${product.slug}`}
                          data-accent={product.id}
                          key={product.id}
                          onClick={() => setSearchOpen(false)}
                        >
                          <span className="search-result__thumb relative overflow-hidden">
                            <Image
                              src={media.thumb}
                              alt=""
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                            <span className="absolute bottom-0.5 right-0.5 h-5 w-4 bg-[#FAF8F4]/90 p-[1px]">
                              <Image src={media.cutout} alt="" fill sizes="20px" className="object-contain" />
                            </span>
                          </span>
                          <span className="search-result__text">
                            <span className="search-result__name">{product.displayName}</span>
                            <span className="search-result__sub">
                              {study.category} · {study.pack} · {product.format.listed}
                              {product.format.conflict ? ' (conflict noted)' : ''}
                            </span>
                          </span>
                          <span className="search-result__meta">
                            {formatPriceMinor(product.price.amountMinor)} demo
                            <ArrowRight size={13} className="inline ml-2" aria-hidden="true" />
                          </span>
                        </Link>
                      );
                    })
                  ) : (
                    <div className="p-6 text-center">
                      <p className="search-empty !p-0">
                        No products match “{query}”. Try “cream”, “lotion”, “shampoo”, or “face”.
                      </p>
                      <button
                        type="button"
                        className="button button--outline button--small mt-4"
                        onClick={() => {
                          setQuery('');
                          setSearchCategory('all');
                        }}
                      >
                        Reset search filters
                      </button>
                    </div>
                  )}
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>

          {/* Wishlist Trigger */}
          <button
            type="button"
            className="icon-button bag-link"
            onClick={openWishlist}
            aria-label={`Open wishlist, ${wishlistCount} saved items`}
          >
            <Heart aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="bag-count !bg-[#A83978]" aria-live="polite">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Bag Drawer Trigger */}
          <button
            className={`icon-button bag-link${bagPulse ? ' is-pulsing' : ''}`}
            onClick={openCart}
            aria-label={`View shopping bag, ${itemCount} items`}
          >
            <ShoppingBag aria-hidden="true" />
            <span className="bag-count" aria-live="polite">
              {itemCount}
            </span>
          </button>

          {/* Mobile Menu Dialog */}
          <DialogPrimitive.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <DialogPrimitive.Trigger asChild>
              <button
                className="menu-button"
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <span className="menu-button__lines" aria-hidden="true">
                  <span />
                  <span />
                </span>
                Menu
              </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Content className="menu-overlay" aria-describedby={undefined}>
                <DialogPrimitive.Title className="sr-only">Site navigation menu</DialogPrimitive.Title>
                <div className="menu-overlay__top">
                  <Wordmark onClick={() => setMobileMenuOpen(false)} />
                  <DialogPrimitive.Close className="icon-button menu-overlay__close" aria-label="Close menu">
                    <X aria-hidden="true" />
                  </DialogPrimitive.Close>
                </div>
                <div className="menu-overlay__body">
                  <nav className="menu-nav" aria-label="Mobile primary">
                    <DialogPrimitive.Close asChild>
                      <Link href="/shop">
                        <span>01</span>Shop All (5)
                      </Link>
                    </DialogPrimitive.Close>
                    <DialogPrimitive.Close asChild>
                      <Link href="/shop?category=face-treatment">
                        <span>02</span>Face Care (4)
                      </Link>
                    </DialogPrimitive.Close>
                    <DialogPrimitive.Close asChild>
                      <Link href="/shop?category=hair-care">
                        <span>03</span>Hair Care (1)
                      </Link>
                    </DialogPrimitive.Close>
                    {NAVIGATION_LINKS.slice(1).map((link, idx) => (
                      <DialogPrimitive.Close asChild key={link.href}>
                        <Link href={link.href}>
                          <span>{String(idx + 4).padStart(2, '0')}</span>
                          {link.label}
                        </Link>
                      </DialogPrimitive.Close>
                    ))}
                  </nav>

                  <div className="menu-aside">
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        className="flex items-center justify-center gap-2 border border-white/25 px-3 py-2.5 text-xs uppercase tracking-[0.12em] text-[#FAF8F4]"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          openWishlist();
                        }}
                      >
                        <Heart size={13} aria-hidden="true" /> Wishlist ({wishlistCount})
                      </button>
                      <button
                        type="button"
                        className="flex items-center justify-center gap-2 border border-white/25 px-3 py-2.5 text-xs uppercase tracking-[0.12em] text-[#FAF8F4]"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          openCompare();
                        }}
                      >
                        <GitCompare size={13} aria-hidden="true" /> Compare ({compareIds.length}/3)
                      </button>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20">
                      <Image
                        src="/assets/campaigns/lookbook-range.webp"
                        alt="Full Daisy Organic five-product form-factor lineup"
                        fill
                        sizes="90vw"
                        className="object-cover"
                      />
                    </div>
                    <p>Independent concept showcase. Packshots pending owner authorization; no genuine orders placed.</p>
                  </div>
                </div>
                <div className="menu-overlay__foot">Daisy Organic · Everyday Care Flagship Demo</div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>

      {/* Desktop Image-Led Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            id="desktop-mega-menu"
            role="region"
            aria-label="Shop collections and featured products"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={scheduleOpenMega}
            className="hidden lg:block border-b border-[rgba(36,33,38,0.16)] bg-[#FAF8F4]/98 text-[#242126] shadow-[0_28px_64px_rgba(36,33,38,0.16)] backdrop-blur-xl"
          >
            <div className="container grid grid-cols-[15rem_1.35fr_1fr] gap-8 py-7">
              {/* Column 1: Collections & Utility Actions */}
              <div className="flex flex-col justify-between border-r border-[rgba(36,33,38,0.12)] pr-6">
                <div>
                  <p className="mb-3 font-ui text-[0.625rem] font-bold uppercase tracking-[0.16em] text-[#59376B]">
                    Collections
                  </p>
                  <ul className="grid gap-1 list-none p-0 m-0">
                    {(
                      [
                        { key: 'all', label: 'Shop All', count: '5 products', href: '/shop' },
                        { key: 'face-treatment', label: 'Face Care', count: '4 · 50 g', href: '/shop?category=face-treatment' },
                        { key: 'hair-care', label: 'Hair Care', count: '1 · 200 ml', href: '/shop?category=hair-care' },
                      ] as const
                    ).map((col) => (
                      <li key={col.key}>
                        <Link
                          href={col.href}
                          onMouseEnter={() => setMegaPreview({ type: 'collection', key: col.key })}
                          onFocus={() => setMegaPreview({ type: 'collection', key: col.key })}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-baseline justify-between py-2 text-sm text-[#242126] transition-colors hover:text-[#59376B]"
                        >
                          <span className="font-display text-xl leading-none">{col.label}</span>
                          <span className="font-ui text-[0.625rem] uppercase tracking-[0.1em] text-[#5E5661]">
                            {col.count}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-1.5 border-t border-[rgba(36,33,38,0.12)] pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      openWishlist();
                    }}
                    className="flex items-center justify-between py-1 text-left font-ui text-xs font-medium text-[#242126] hover:text-[#59376B]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Heart size={13} aria-hidden="true" /> Your Wishlist
                    </span>
                    <span className="text-[0.65rem] text-[#5E5661]">({wishlistCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      openCompare();
                    }}
                    className="flex items-center justify-between py-1 text-left font-ui text-xs font-medium text-[#242126] hover:text-[#59376B]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <GitCompare size={13} aria-hidden="true" /> Compare Formulations
                    </span>
                    <span className="text-[0.65rem] text-[#5E5661]">({compareIds.length}/3)</span>
                  </button>
                </div>
              </div>

              {/* Column 2: All 5 Featured Formulations */}
              <div>
                <p className="mb-3 font-ui text-[0.625rem] font-bold uppercase tracking-[0.16em] text-[#5E5661]">
                  Featured Formulations
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {allProducts.map((product) => {
                    const media = getProductMedia(product.id);
                    const active = megaPreview.type === 'product' && megaPreview.productId === product.id;
                    return (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onMouseEnter={() => setMegaPreview({ type: 'product', productId: product.id as ProductID })}
                        onFocus={() => setMegaPreview({ type: 'product', productId: product.id as ProductID })}
                        onClick={() => setMegaOpen(false)}
                        className={`flex items-center gap-3 border p-2 transition-all ${
                          active
                            ? 'border-[#59376B] bg-[#E6D9F2]/40'
                            : 'border-[rgba(36,33,38,0.12)] bg-[#FAF8F4] hover:border-[#59376B]'
                        }`}
                      >
                        <span className="relative h-14 w-11 shrink-0 overflow-hidden bg-[#F1EAE1]">
                          <Image src={media.thumb} alt="" fill sizes="48px" className="object-cover" />
                          <span className="absolute bottom-0.5 right-0.5 h-6 w-4 bg-[#FAF8F4]/92 p-[1px]">
                            <Image src={media.cutout} alt="" fill sizes="20px" className="object-contain" />
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-display text-base leading-tight text-[#242126]">
                            {product.displayName.replace('Daisy Organic ', '')}
                          </span>
                          <span className="mt-0.5 block font-ui text-[0.625rem] uppercase tracking-[0.08em] text-[#5E5661]">
                            {product.packSize.value} {product.packSize.unit} · {formatPriceMinor(product.price.amountMinor)}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Column 3: Contextual Visual Preview */}
              <div className="flex flex-col justify-between border border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]/70 p-4">
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[rgba(36,33,38,0.14)] bg-[#FAF8F4]">
                  <Image
                    src={activePreviewData.image}
                    alt={activePreviewData.title}
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                  {activePreviewData.cutout && (
                    <div className="absolute bottom-2 right-2 h-24 w-18 border border-[rgba(36,33,38,0.16)] bg-[#FAF8F4]/92 p-1 shadow-md">
                      <Image
                        src={activePreviewData.cutout}
                        alt=""
                        fill
                        sizes="72px"
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
                <div className="pt-3">
                  <span className="block font-ui text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[#59376B]">
                    {activePreviewData.eyebrow}
                  </span>
                  <strong className="mt-1 block font-display text-xl font-normal text-[#242126]">
                    {activePreviewData.title}
                  </strong>
                  <p className="mt-1 line-clamp-2 font-ui text-xs text-[#5E5661]">
                    {activePreviewData.subtitle}
                  </p>
                  <Link
                    href={activePreviewData.href}
                    className="text-link mt-2 !text-xs"
                    onClick={() => setMegaOpen(false)}
                  >
                    {activePreviewData.cta} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
