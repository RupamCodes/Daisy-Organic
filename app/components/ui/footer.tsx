'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalStem } from '@/components/ui/botanical-ornament';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark.querySelector('span'),
        { yPercent: 28 },
        {
          yPercent: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            once: true,
          },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <BotanicalStem className="site-footer__stem" />
          <p className="site-footer__statement">
            The art of everyday care, <em>in full bloom.</em>
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <div className="footer-col">
            <span className="label">Collection</span>
            <Link href="/shop">All products</Link>
            <Link href="/shop?category=face-treatment">Face care</Link>
            <Link href="/shop?category=hair-care">Hair care</Link>
          </div>
          <div className="footer-col">
            <span className="label">The house</span>
            <Link href="/#product-discovery">Exhibition</Link>
            <Link href="/#practice">Editorial</Link>
            <Link href="/#provenance">Provenance</Link>
            <Link href="/#wholesale">Wholesale</Link>
          </div>
          <div className="footer-col">
            <span className="label">Demonstration</span>
            <Link href="/cart">Shopping bag</Link>
            <Link href="/checkout">Demo checkout</Link>
            <p>
              No contact channel is active. No orders, payments or customer information are collected.
            </p>
          </div>
        </nav>
      </div>

      <div ref={wordmarkRef} className="site-footer__wordmark" aria-hidden="true">
        <span>DAISY</span>
      </div>

      <div className="site-footer__legal">
        <p>
          Independent, unofficial concept study. Not affiliated with or authorized by Rupnagar Organics
          or Daisy Organic. The DAISY name and any related marks belong to their respective owners.
          Product information is unverified; authentic packshots remain pending authorization. No products
          are offered for sale and no genuine order or payment can be placed.
        </p>
        <div className="legal-meta">
          <span>Concept direction · 2026</span>
          <span>Five formulations · one everyday practice</span>
        </div>
      </div>
    </footer>
  );
}
