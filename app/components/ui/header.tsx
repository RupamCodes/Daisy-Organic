'use client';

import Link from 'next/link';
import { useCart } from '@/domains/commerce/provider';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const NAVIGATION_LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCloseMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-header flex items-center justify-between px-6 py-3 transition-all duration-200 ${
        scrolled ? 'bg-porcelain shadow-md h-16' : 'bg-transparent h-20'
      }`}
    >
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-drawer bg-editorial-ink bg-opacity-95 backdrop-blur-sm flex flex-col items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <button
            onClick={handleCloseMobileMenu}
            className="absolute top-4 right-4 text-porcelain hover:text-petal-magenta focus:outline-none focus:ring-2 focus:ring-petal-magenta"
            aria-label="Close menu"
          >
            <X className="h-8 w-8" />
          </button>

          <nav className="flex flex-col items-center gap-8">
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-porcelain text-2xl font-display font-light"
                onClick={handleCloseMobileMenu}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <div className="flex-1 flex items-center justify-between">
        {/* Mobile: Menu Button */}
        <button
          className="sm:hidden text-editorial-ink hover:text-deep-orchid focus:outline-none focus:ring-2 focus:ring-deep-orchid"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Logo/Wordmark */}
        <div className="flex-1 flex items-center justify-center">
          <h1 className="text-deep-orchid font-display text-3xl sm:text-4xl md:text-5xl font-light tracking-tightest leading-tight">
            DAISY
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center gap-8">
          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-editorial-ink text-sm font-ui font-medium hover:text-deep-orchid transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side: Search, Cart, Mobile Menu */}
        <div className="flex items-center gap-4">
          <button
            className="hidden sm:flex items-center justify-center text-editorial-ink hover:text-deep-orchid focus:outline-none focus:ring-2 focus:ring-deep-orchid"
            aria-label="Search products"
          >
            <Search className="h-5 w-5" />
          </button>

          <Link
            href="/cart"
            className="relative flex items-center justify-center text-editorial-ink hover:text-deep-orchid focus:outline-none focus:ring-2 focus:ring-deep-orchid"
            aria-label="View shopping bag"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span
                className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-petal-magenta text-porcelain text-xs font-bold"
                aria-label={`${itemCount} items in bag`}>
                {itemCount}
              </span>
            )}
          </Link>

          {/* Mobile: Cart Button */}
          <Link
            href="/cart"
            className="sm:hidden relative flex items-center justify-center text-editorial-ink hover:text-deep-orchid focus:outline-none focus:ring-2 focus:ring-deep-orchid"
            aria-label="View shopping bag"
          >
            <ShoppingBag className="h-6 w-6" />
            {itemCount > 0 && (
              <span
                className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-petal-magenta text-porcelain text-xs font-bold"
                aria-label={`${itemCount} items in bag`}>
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}