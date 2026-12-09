'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';

/**
 * Non-blocking, interruptible opening entrance choreography for homepage entry.
 * Mounted in RootLayout (outside transformed route templates) so fixed viewport
 * centering stays rock-solid.
 */
export function OpeningChoreography() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (pathname !== '/') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      if (sessionStorage.getItem('daisy-opening-played') === '1') return;
      sessionStorage.setItem('daisy-opening-played', '1');
    } catch {
      // Ignore storage access restrictions
    }

    setActive(true);
  }, [pathname]);

  useEffect(() => {
    if (!active) return;

    const veil = document.getElementById('daisy-opening-veil');
    const wordmark = document.getElementById('daisy-opening-wordmark');
    const line = document.getElementById('daisy-opening-rule');
    if (!veil || !wordmark || !line) {
      setActive(false);
      return;
    }

    const dismiss = () => {
      gsap.killTweensOf([veil, wordmark, line]);
      setActive(false);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setActive(false),
      });

      tl.fromTo(
        wordmark,
        { yPercent: 18, opacity: 0.65 },
        { yPercent: 0, opacity: 1, duration: 0.38, ease: 'power3.out' },
      )
        .fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.34, ease: 'power2.inOut' },
          '-=0.2',
        )
        .to(veil, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.58,
          ease: 'power4.inOut',
          delay: 0.12,
        });
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey, { once: true });
    window.addEventListener('wheel', dismiss, { once: true, passive: true });
    window.addEventListener('touchstart', dismiss, { once: true, passive: true });
    const safety = window.setTimeout(dismiss, 1750);

    return () => {
      window.clearTimeout(safety);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', dismiss);
      window.removeEventListener('touchstart', dismiss);
      ctx.revert();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      id="daisy-opening-veil"
      onClick={() => setActive(false)}
      aria-hidden="true"
      className="fixed inset-0 z-[95] flex h-[100svh] w-screen flex-col items-center justify-center bg-[#FAF8F4] text-[#242126] pointer-events-auto cursor-pointer select-none"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="overflow-hidden px-6 py-2">
        <div id="daisy-opening-wordmark" className="text-center">
          <span className="block font-display text-[clamp(3.4rem,9vw,6.4rem)] font-light tracking-[0.06em] leading-none text-[#59376B]">
            DAISY
          </span>
          <span className="mt-2.5 block font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.42em] text-[#5E5661]">
            Organic · Concept House
          </span>
        </div>
      </div>
      <div
        id="daisy-opening-rule"
        className="mt-5 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#59376B]/60 to-transparent"
      />
    </div>
  );
}
