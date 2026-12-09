'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lightweight, non-blocking route transition wrapper using transform-only settle.
 * Never gates essential page content behind opacity: 0.
 */
export default function Template({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          node,
          { y: 10 },
          { y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform' },
        );
      }, wrapperRef);

      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => {
        window.clearTimeout(timer);
        ctx.revert();
      };
    }

    ScrollTrigger.refresh();
  }, [pathname]);

  return <div ref={wrapperRef}>{children}</div>;
}
