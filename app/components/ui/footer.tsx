'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatedDaisyEmblem, BotanicalLineIllustration } from '@/components/ui/bloom-graphics';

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
      const span = wordmark.querySelector('span');
      const drawPaths = footer.querySelectorAll('[data-draw-path]');

      if (span) {
        gsap.from(span, {
          yPercent: 36,
          duration: 0.95,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: footer,
            start: 'top 92%',
            once: true,
          },
        });
      }

      if (drawPaths.length) {
        gsap.fromTo(
          drawPaths,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.95,
            stagger: 0.07,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: footer,
              start: 'top 94%',
              once: true,
            },
          },
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="site-footer bg-[#FAF8F4]">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <div className="relative flex h-24 w-20 shrink-0 items-center justify-center rounded-full bg-[#E8D9F4]/65 text-[#59376B]">
            <BotanicalLineIllustration className="h-20 w-16" />
          </div>
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#F5C9DA]/55 px-3 py-1 font-ui text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#59376B]">
              <AnimatedDaisyEmblem variant="pink" showHalo={false} className="h-3.5 w-3.5" />
              <span>Daisy Organic Concept</span>
            </div>
            <p className="site-footer__statement">
              Everyday care, <em>in full bloom.</em>
            </p>
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <div className="footer-col">
            <span className="label">Collection</span>
            <Link href="/shop">Shop All</Link>
            <Link href="/shop?category=face-treatment">Face Care</Link>
            <Link href="/shop?category=hair-care">Hair Care</Link>
          </div>
          <div className="footer-col">
            <span className="label">Information</span>
            <Link href="/about">About This Demo</Link>
            <Link href="/about#photography">Photography &amp; Rights</Link>
            <Link href="/about#wholesale">Wholesale Enquiry</Link>
          </div>
          <div className="footer-col">
            <span className="label">Demonstration</span>
            <Link href="/cart">Shopping Bag</Link>
            <Link href="/checkout">Demo Checkout</Link>
            <p>
              Private demonstration only. No genuine orders, payments, or customer data are collected.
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
          or Daisy Organic. Product details are unverified; authorized packshots remain pending owner
          permission. Pricing is synthetic demonstration data.
        </p>
        <div className="legal-meta">
          <span>Concept direction · 2026</span>
          <span>Five essentials · Everyday care</span>
        </div>
      </div>
    </footer>
  );
}
