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
import { getProductMedia, STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import { formatPriceMinor } from '@/lib/utils';

const PRIMARY_NAV_LINKS = [
  { href: '/shop?category=face-treatment', label: 'Face Care' },
  { href: '/shop?category=hair-care', label: 'Hair Care' },
  { href: '/about', label: 'About' },
] as const;

type MegaPreviewKey =
  | { type: 'collection'; key: 'all' | 'face-treatment' | 'hair-care' }
  | { type: 'product'; productId: ProductID };

const COLLECTION_PREVIEWS = {
  all: {
    eyebrow: 'Full Collection · 5 Essentials',
    title: 'Everyday Care, In Full Bloom',
    subtitle: 'Four 50 g face care essentials and one 200 ml hair wash essential.',
    image: STOREFRONT_CAMPAIGN_MEDIA.hero.desktop,
    href: '/shop',
    cta: 'Shop All Products',
  },
  'face-treatment': {
    eyebrow: 'Face Care · 4 Essentials',
    title: 'Daily Face Routines',
    subtitle: 'Verified creams, acne gel study, and spot lotion in calm everyday routines.',
    image: STOREFRONT_CAMPAIGN_MEDIA.collections.faceCareDesktop,
    href: '/shop?category=face-treatment',
    cta: 'Explore Face Care',
  },
  'hair-care': {
    eyebrow: 'Hair Care · 200 ml',
    title: 'Daily Hair Wash',
    subtitle: 'Hair Fall Resistance Shampoo AI packaging concept in Fresh Sage tones.',
    image: STOREFRONT_CAMPAIGN_MEDIA.collections.hairCareDesktop,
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
  const suppressHoverUntilRef = useRef<number>(0);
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
        suppressHoverUntilRef.current = Date.now() + 500;
        setMegaOpen(false);
        megaTriggerRef.current?.focus();
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        suppressHoverUntilRef.current = Date.now() + 400;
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

  const cancelCloseMega = () => {
    if (megaCloseTimer.current) {
      window.clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
  };

  const scheduleOpenMega = () => {
    cancelCloseMega();
    if (Date.now() < suppressHoverUntilRef.current) return;
    if (!megaOpen) {
      lastHoverOpenedAt.current = Date.now();
      setMegaOpen(true);
    }
  };

  const scheduleCloseMega = () => {
    if (megaCloseTimer.current) window.clearTimeout(megaCloseTimer.current);
    megaCloseTimer.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 150);
  };

  const activePreviewData = (() => {
    if (megaPreview.type === 'product') {
      const p = getProductByID(megaPreview.productId);
      const m = getProductMedia(megaPreview.productId);
      const s = getProductStudy(megaPreview.productId);
      if (p) {
        return {
          eyebrow: `${s.category} · ${p.packSize.value} ${p.packSize.unit}`,
          title: p.displayName.replace('Daisy Organic ', ''),
          subtitle: s.description,
          image: m.campaign,
          href: `/product/${p.slug}`,
          cta: 'View Formulation',
        };
      }
    }
    return COLLECTION_PREVIEWS[megaPreview.type === 'collection' ? megaPreview.key : 'all'];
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
            onMouseEnter={scheduleOpenMega}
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
                size={12}
                strokeWidth={1.6}
                className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {PRIMARY_NAV_LINKS.map((link) => (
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
          {/* Search Modal */}
          <DialogPrimitive.Root open={searchOpen} onOpenChange={setSearchOpen}>
            <DialogPrimitive.Trigger asChild>
              <button className="icon-button" type="button" aria-label="Search products">
                <Search aria-hidden="true" />
              </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="search-overlay" />
              <DialogPrimitive.Content className="search-panel !max-w-[48rem]" aria-describedby={undefined}>
                <DialogPrimitive.Title className="sr-only">Search Daisy Organic collection</DialogPrimitive.Title>
                <div className="search-panel__head">
                  <Search size={18} strokeWidth={1.4} aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search creams, lotions, hair care…"
                    aria-label="Search products"
                  />
                  {query && (
                    <button
                      type="button"
                      className="text-link !text-[0.6875rem] mr-2 !min-h-0"
                      onClick={() => setQuery('')}
                    >
                      Clear
                    </button>
                  )}
                  <DialogPrimitive.Close className="search-panel__close">Close</DialogPrimitive.Close>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(36,33,38,0.1)] bg-[#F1EAE1]/45 px-5 py-2.5">
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter search by collection">
                    {(
                      [
                        { value: 'all', label: 'All' },
                        { value: 'face-treatment', label: 'Face Care' },
                        { value: 'hair-care', label: 'Hair Care' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSearchCategory(opt.value)}
                        aria-pressed={searchCategory === opt.value}
                        className={`px-3 py-1 font-ui text-[0.65rem] font-semibold uppercase tracking-[0.11em] transition-colors ${
                          searchCategory === opt.value
                            ? 'bg-[#59376B] text-[#FAF8F4]'
                            : 'text-[#5E5661] hover:text-[#242126]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <Link
                    href="/shop"
                    className="text-link !text-[0.6875rem] !min-h-0"
                    onClick={() => setSearchOpen(false)}
                  >
                    View all in Shop <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>

                <div className="search-results !max-h-[58vh] overflow-y-auto" aria-live="polite">
                  {recentProducts.length > 0 && !query.trim() && (
                    <div className="border-b border-[rgba(36,33,38,0.1)] px-5 py-3">
                      <p className="mb-2 flex items-center gap-1.5 font-ui text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-[#5E5661]">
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
                              className="inline-flex items-center gap-2 border border-[rgba(36,33,38,0.12)] bg-[#FAF8F4] px-2.5 py-1.5 text-xs text-[#242126] hover:border-[#59376B]"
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
                          </span>
                          <span className="search-result__text">
                            <span className="search-result__name">{product.displayName}</span>
                            <span className="search-result__sub">
                              {study.category} · {study.pack} · {product.format.listed}
                              {product.format.conflict ? ' (format unconfirmed)' : ''}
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
                    <div className="p-8 text-center">
                      <p className="search-empty !p-0">
                        No products match “{query}”. Try “cream”, “lotion”, or “shampoo”.
                      </p>
                      <button
                        type="button"
                        className="button button--outline button--small mt-4"
                        onClick={() => {
                          setQuery('');
                          setSearchCategory('all');
                        }}
                      >
                        Reset search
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
              {/* Bag count with spring pop feedback */}
              <motion.span
                key={itemCount}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                className="bag-count"
                aria-live="polite"
              >
                {itemCount}
              </motion.span>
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
                        <span>01</span>Shop All
                      </Link>
                    </DialogPrimitive.Close>
                    <DialogPrimitive.Close asChild>
                      <Link href="/shop?category=face-treatment">
                        <span>02</span>Face Care
                      </Link>
                    </DialogPrimitive.Close>
                    <DialogPrimitive.Close asChild>
                      <Link href="/shop?category=hair-care">
                        <span>03</span>Hair Care
                      </Link>
                    </DialogPrimitive.Close>
                    <DialogPrimitive.Close asChild>
                      <Link href="/about">
                        <span>04</span>About
                      </Link>
                    </DialogPrimitive.Close>
                  </nav>

                  <div className="menu-aside">
                    <div className="flex flex-wrap gap-5 text-xs uppercase tracking-[0.14em] text-[#E6D9F2]">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 hover:text-white"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          openWishlist();
                        }}
                      >
                        <Heart size={13} aria-hidden="true" /> Wishlist ({wishlistCount})
                      </button>
                      {compareIds.length > 0 && (
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 hover:text-white"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            openCompare();
                          }}
                        >
                          <GitCompare size={13} aria-hidden="true" /> Compare ({compareIds.length})
                        </button>
                      )}
                    </div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-white/15">
                      <Image
                        src={STOREFRONT_CAMPAIGN_MEDIA.hero.mobile}
                        alt={STOREFRONT_CAMPAIGN_MEDIA.hero.alt}
                        fill
                        sizes="90vw"
                        className="object-cover"
                      />
                    </div>
                    <p>Unofficial private concept demonstration. No genuine orders or payments are placed.</p>
                  </div>
                </div>
                <div className="menu-overlay__foot">Daisy Organic · Concept Demonstration</div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>

      {/* Desktop Refined Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            id="desktop-mega-menu"
            role="region"
            aria-label="Shop collections and products"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => {
              if (megaOpen) cancelCloseMega();
            }}
            className="hidden lg:block border-b border-[rgba(36,33,38,0.12)] bg-[#FAF8F4]/98 text-[#242126] shadow-[0_24px_60px_rgba(36,33,38,0.12)] backdrop-blur-xl"
          >
            <div className="container grid grid-cols-[13.5rem_1.35fr_0.95fr] gap-10 py-8">
              {/* Column 1: Collections */}
              <div className="flex flex-col justify-between border-r border-[rgba(36,33,38,0.1)] pr-6">
                <div>
                  <p className="mb-3 font-ui text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-[#5E5661]">
                    Collections
                  </p>
                  <ul className="grid gap-1.5 list-none p-0 m-0">
                    {(
                      [
                        { key: 'all', label: 'Shop All', href: '/shop' },
                        { key: 'face-treatment', label: 'Face Care', href: '/shop?category=face-treatment' },
                        { key: 'hair-care', label: 'Hair Care', href: '/shop?category=hair-care' },
                      ] as const
                    ).map((col) => (
                      <li key={col.key}>
                        <Link
                          href={col.href}
                          onMouseEnter={() => setMegaPreview({ type: 'collection', key: col.key })}
                          onFocus={() => setMegaPreview({ type: 'collection', key: col.key })}
                          onClick={() => setMegaOpen(false)}
                          className="block py-1.5 font-display text-2xl leading-none text-[#242126] transition-colors hover:text-[#59376B]"
                        >
                          {col.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-2 border-t border-[rgba(36,33,38,0.1)] pt-4 text-xs text-[#5E5661]">
                  <Link
                    href="/about"
                    onClick={() => setMegaOpen(false)}
                    className="hover:text-[#59376B]"
                  >
                    Product Information &amp; Rights
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      openWishlist();
                    }}
                    className="text-left hover:text-[#59376B]"
                  >
                    Wishlist ({wishlistCount})
                  </button>
                  {compareIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        openCompare();
                      }}
                      className="text-left hover:text-[#59376B]"
                    >
                      Compare ({compareIds.length}/3)
                    </button>
                  )}
                </div>
              </div>

              {/* Column 2: Formulations */}
              <div>
                <p className="mb-3 font-ui text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-[#5E5661]">
                  Five Formulations
                </p>
                <div className="grid grid-cols-2 gap-3">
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
                        className={`flex items-center gap-3.5 rounded-2xl p-2 transition-colors ${
                          active ? 'bg-[#E8D9F4]/55' : 'hover:bg-[#F3ECE2]/65'
                        }`}
                      >
                        <span
                          className="relative h-14 w-11 shrink-0 overflow-hidden rounded-xl"
                          style={{ backgroundColor: media.softHex }}
                        >
                          <Image src={media.thumb} alt="" fill sizes="48px" className="object-cover" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-ui text-sm font-semibold leading-tight text-[#242126]">
                            {product.displayName.replace('Daisy Organic ', '')}
                          </span>
                          <span className="mt-0.5 block font-ui text-[0.65rem] tracking-[0.06em] text-[#5E5661]">
                            {product.packSize.value} {product.packSize.unit} · {formatPriceMinor(product.price.amountMinor)}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Column 3: Visual Preview with crisp crossfade */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#F3ECE2]/60 p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreviewData.title}
                    initial={{ opacity: 0.45, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-1 flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#FAF8F4]">
                      <Image
                        src={activePreviewData.image}
                        alt={activePreviewData.title}
                        fill
                        sizes="360px"
                        className="object-cover"
                      />
                    </div>
                    <div className="pt-3.5">
                      <span className="block font-ui text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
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
                        className="text-link mt-2.5 !text-xs !min-h-0"
                        onClick={() => setMegaOpen(false)}
                      >
                        {activePreviewData.cta} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
