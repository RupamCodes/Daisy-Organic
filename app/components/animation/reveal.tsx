'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Reveal — a safe, library-agnostic, visible-by-default entrance / scroll
 * animation.
 *
 * Essential content is NEVER hidden with opacity:0. The animation is a
 * subtle transform-only progressive enhancement (see the .daisy-reveal
 * keyframes in app/globals.css), so it stays fully visible:
 *   - if JavaScript fails to load or hydrate,
 *   - when the user prefers reduced motion,
 *   - or if the reveal tween fails to complete.
 *
 * It does not depend on framer-motion / GSAP, and never gates essential
 * content behind an intersection or opacity event.
 */
const REVEAL_CLASS = 'daisy-reveal';
const REVEALED_CLASS = 'daisy-reveal-revealed';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds. */
  delay?: number;
  /** 'enter' animates on mount; 'view' animates when scrolled into view. */
  trigger?: 'enter' | 'view';
}

export function Reveal({ children, className, delay = 0, trigger = 'enter' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reduced motion: content is static and fully visible, no transform.
    if (reduce) {
      node.classList.add(REVEALED_CLASS);
      return;
    }

    const reveal = () => node.classList.add(REVEALED_CLASS);

    if (trigger === 'enter') {
      // On mount (next frame so the transition reads as an entrance).
      const id = window.requestAnimationFrame(reveal);
      return () => window.cancelAnimationFrame(id);
    }

    // Scroll into view — reveal once, never re-hide.
    if (typeof IntersectionObserver === 'undefined') {
      reveal();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add(REVEALED_CLASS);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger]);

  return (
    <div
      ref={ref}
      className={[REVEAL_CLASS, className].filter(Boolean).join(' ')}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
