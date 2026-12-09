'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { DaisyFlowerMark } from '@/components/ui/joyful-botanicals';

/**
 * Brief, interruptible joyful Daisy opening curtain with organic circle-iris & petal entrance.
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
    const bloom = document.getElementById('daisy-opening-bloom');
    if (!veil || !wordmark || !bloom) {
      setActive(false);
      return;
    }

    const dismiss = () => {
      gsap.killTweensOf([veil, wordmark, bloom]);
      setActive(false);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setActive(false),
      });

      tl.fromTo(
        bloom,
        { scale: 0.65, rotate: -22, opacity: 0.3 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.36, ease: 'back.out(1.7)' },
      )
        .fromTo(
          wordmark,
          { y: 14, opacity: 0.4 },
          { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' },
          '-=0.22',
        )
        .to(veil, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.54,
          ease: 'power4.inOut',
          delay: 0.14,
        });
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey, { once: true });
    window.addEventListener('wheel', dismiss, { once: true, passive: true });
    window.addEventListener('touchstart', dismiss, { once: true, passive: true });
    const safety = window.setTimeout(dismiss, 1650);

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
      className="pointer-events-none fixed inset-0 z-[95] flex h-[100svh] w-screen flex-col items-center justify-center bg-gradient-to-br from-[#FAF8F4] via-[#F3EBF9] to-[#FCEAF1] text-[#242126] select-none"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div id="daisy-opening-bloom" className="mb-3 h-14 w-14">
        <DaisyFlowerMark variant="pink" className="h-full w-full" />
      </div>
      <div className="overflow-hidden px-6 py-1">
        <div id="daisy-opening-wordmark" className="text-center">
          <span className="block font-display text-[clamp(3.2rem,8.5vw,5.8rem)] font-light tracking-[0.06em] leading-none text-[#59376B]">
            DAISY
          </span>
          <span className="mt-2 block font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.38em] text-[#59376B]/80">
            Everyday Care · In Full Bloom
          </span>
        </div>
      </div>
    </div>
  );
}
