'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { AnimatedDaisyEmblem } from '@/components/ui/bloom-graphics';
import { useBloomExperience } from '@/components/providers/bloom-experience-context';

const SESSION_KEY = 'daisy-opening-played';

/**
 * Coordinates the 4-act "Bloom Experience" opening ident (~1.8s total):
 *  A (0–450ms): Botanical daisy petal unfolding + masked wordmark awakening
 *  B (450–1020ms): Multi-petal SVG iris mask parting outward to reveal live hero
 *  C (720–1450ms): Syncs Hero product stage & botanical graphics choreography
 *  D (1050–1820ms): Editorial headline, CTA & navigation settle; curtain unmounts
 */
export function OpeningChoreography() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const veilRef = useRef<HTMLDivElement>(null);
  const irisGroupRef = useRef<SVGGElement>(null);
  const emblemWrapRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const wordmarkTopRef = useRef<HTMLSpanElement>(null);
  const wordmarkSubRef = useRef<HTMLSpanElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  const { setPhase, triggerHeroEntrance, registerSkipHandler } = useBloomExperience();

  useLayoutEffect(() => {
    if (pathname !== '/') {
      document.documentElement.classList.remove('is-bloom-opening');
      setPhase('settled');
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const preSkipped = Boolean(
      (window as unknown as { __daisyIntroSkipped?: boolean }).__daisyIntroSkipped,
    );
    if (prefersReduced || preSkipped) {
      document.documentElement.classList.remove('is-bloom-opening');
      setPhase('settled');
      triggerHeroEntrance();
      return;
    }

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === '1';
      if (!alreadyPlayed) {
        sessionStorage.setItem(SESSION_KEY, '1');
      }
    } catch {
      // Ignore storage access restrictions
    }

    if (alreadyPlayed) {
      document.documentElement.classList.remove('is-bloom-opening');
      setPhase('settled');
      triggerHeroEntrance();
      return;
    }

    setPhase('awakening');
    setActive(true);
  }, [pathname, setPhase, triggerHeroEntrance]);

  useLayoutEffect(() => {
    if (!active) return;

    const veil = veilRef.current;
    const irisGroup = irisGroupRef.current;
    const emblemWrap = emblemWrapRef.current;
    const aura = auraRef.current;
    const wordmarkTop = wordmarkTopRef.current;
    const wordmarkSub = wordmarkSubRef.current;

    if (!veil || !irisGroup || !emblemWrap || !wordmarkTop || !wordmarkSub) {
      document.documentElement.classList.remove('is-bloom-opening');
      setPhase('settled');
      triggerHeroEntrance();
      setActive(false);
      return;
    }

    // Remove the pre-hydration CSS curtain now that the interactive GSAP veil is painted
    document.documentElement.classList.remove('is-bloom-opening');

    let finished = false;
    const ctx = gsap.context(() => {
      const petalsOuter = emblemWrap.querySelectorAll('[data-petal-ring="outer"]');
      const petalsInner = emblemWrap.querySelectorAll('[data-petal-ring="inner"]');
      const core = emblemWrap.querySelector('[data-daisy-core]');
      const halo = emblemWrap.querySelector('[data-daisy-halo]');

      // Initial deterministic resting-start states
      gsap.set(petalsOuter, { scale: 0.14, opacity: 0, rotate: -22 });
      gsap.set(petalsInner, { scale: 0.18, opacity: 0, rotate: 14 });
      if (core) gsap.set(core, { scale: 0.35, opacity: 0 });
      if (halo) gsap.set(halo, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0.4 });
      gsap.set([wordmarkTop, wordmarkSub], { yPercent: 112 });
      gsap.set(irisGroup, { scale: 0.001, rotate: -18, transformOrigin: '50% 50%' });

      const master = gsap.timeline({
        onComplete: () => {
          if (finished) return;
          finished = true;
          setPhase('settled');
          setActive(false);
        },
      });

      // Sequence A (0 - 460ms): Botanical awakening + typographic mask reveal
      if (aura) {
        master.fromTo(
          aura,
          { scale: 0.72, opacity: 0.35 },
          { scale: 1.08, opacity: 0.95, duration: 0.52, ease: 'power2.out' },
          0,
        );
      }

      if (core) {
        master.to(core, { scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(1.7)' }, 0.02);
      }

      master
        .to(
          petalsOuter,
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 0.34,
            stagger: { each: 0.018, from: 'start' },
            ease: 'back.out(1.55)',
          },
          0.06,
        )
        .to(
          petalsInner,
          {
            scale: 1,
            opacity: 0.92,
            rotate: 0,
            duration: 0.3,
            stagger: { each: 0.02, from: 'start' },
            ease: 'power3.out',
          },
          0.14,
        );

      if (halo) {
        master.to(halo, { strokeDashoffset: 0, opacity: 1, duration: 0.44, ease: 'power2.out' }, 0.08);
      }

      master
        .to(wordmarkTop, { yPercent: 0, duration: 0.38, ease: 'power3.out' }, 0.12)
        .to(wordmarkSub, { yPercent: 0, duration: 0.34, ease: 'power3.out' }, 0.2)
        // Hold briefly for legibility, then launch Sequence B — Organic Iris Expansion
        .add(() => setPhase('expanding'), 0.48)
        .to(
          [emblemWrap, wordmarkTop, wordmarkSub],
          {
            y: -14,
            opacity: 0,
            scale: 0.94,
            duration: 0.3,
            ease: 'power2.in',
          },
          0.48,
        )
        .to(
          irisGroup,
          {
            scale: 3.3,
            rotate: 22,
            duration: 0.72,
            ease: 'power3.inOut',
          },
          0.52,
        )
        // Sequence C & D trigger seamlessly as the petal portal opens onto the Hero stage
        .add(() => {
          setPhase('hero-stage');
          triggerHeroEntrance();
        }, 0.76)
        .to(
          veil,
          {
            opacity: 0,
            duration: 0.28,
            ease: 'power2.out',
          },
          1.16,
        );

      registerSkipHandler(() => {
        if (finished) return;
        finished = true;
        master.kill();
        triggerHeroEntrance();
        setPhase('settled');
        setActive(false);
      });
    }, veilRef);

    const dismissNow = () => {
      if (finished) return;
      finished = true;
      document.documentElement.classList.remove('is-bloom-opening');
      triggerHeroEntrance();
      setPhase('settled');
      setActive(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissNow();
    };

    // Non-blocking interruption listeners so user interaction immediately settles the intro
    const onGlobalPointer = () => dismissNow();
    window.addEventListener('keydown', onKeyDown, { capture: true });
    window.addEventListener('wheel', dismissNow, { once: true, capture: true, passive: true });
    window.addEventListener('touchstart', dismissNow, { once: true, capture: true, passive: true });
    window.addEventListener('pointerdown', onGlobalPointer, { once: true, capture: true, passive: true });

    const safety = window.setTimeout(dismissNow, 1950);

    return () => {
      window.clearTimeout(safety);
      window.removeEventListener('keydown', onKeyDown, { capture: true });
      window.removeEventListener('wheel', dismissNow, { capture: true });
      window.removeEventListener('touchstart', dismissNow, { capture: true });
      window.removeEventListener('pointerdown', onGlobalPointer, { capture: true });
      registerSkipHandler(null);
      ctx.revert();
    };
  }, [active, registerSkipHandler, setPhase, triggerHeroEntrance]);

  if (!active) return null;

  return (
    <div
      ref={veilRef}
      id="daisy-opening-veil"
      className="pointer-events-none fixed inset-0 z-[95] h-[100svh] w-screen overflow-hidden select-none"
    >
      {/* Full-bleed SVG veil with an expanding multi-petal organic iris mask */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bloom-veil-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF8F4" />
            <stop offset="52%" stopColor="#F4ECF9" />
            <stop offset="100%" stopColor="#FCECF2" />
          </linearGradient>

          <mask id="bloom-petal-iris-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
            <rect x="0" y="0" width="1000" height="1000" fill="white" />
            <g ref={irisGroupRef} transform="translate(500 500)">
              {/* 10-lobed organic daisy flower silhouette carving open the porcelain veil */}
              <circle cx="0" cy="0" r="145" fill="black" />
              {Array.from({ length: 10 }, (_, idx) => (
                <ellipse
                  key={idx}
                  cx="0"
                  cy="-175"
                  rx="82"
                  ry="165"
                  fill="black"
                  transform={`rotate(${idx * 36})`}
                />
              ))}
            </g>
          </mask>
        </defs>

        <rect
          x="0"
          y="0"
          width="1000"
          height="1000"
          fill="url(#bloom-veil-gradient)"
          mask="url(#bloom-petal-iris-mask)"
        />
      </svg>

      {/* Center botanical awakening emblem + masked wordmark */}
      <div className="relative z-[2] flex h-full w-full flex-col items-center justify-center px-6" aria-hidden="true">
        <div
          ref={auraRef}
          className="pointer-events-none absolute h-72 w-72 rounded-full bg-radial from-[#E8D9F4]/75 via-[#F5C9DA]/35 to-transparent blur-2xl"
        />

        <div ref={emblemWrapRef} className="relative mb-4 h-24 w-24 sm:h-28 sm:w-28">
          <AnimatedDaisyEmblem variant="bloom" className="h-full w-full" />
        </div>

        <div className="overflow-hidden px-4 py-1">
          <span
            ref={wordmarkTopRef}
            className="block font-display text-[clamp(3.25rem,8.4vw,5.75rem)] font-light leading-[0.88] tracking-[0.06em] text-[#59376B]"
          >
            DAISY
          </span>
        </div>

        <div className="mt-2 overflow-hidden px-4 py-0.5">
          <span
            ref={wordmarkSubRef}
            className="block font-ui text-[0.6875rem] font-semibold uppercase tracking-[0.34em] text-[#59376B]/85"
          >
            Organic · The Bloom Experience
          </span>
        </div>
      </div>

      {/* Discreet skip button (pointer-events-auto only on this button so page underneath stays interactive) */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          document.documentElement.classList.remove('is-bloom-opening');
          triggerHeroEntrance();
          setPhase('settled');
          setActive(false);
        }}
        className="pointer-events-auto fixed bottom-5 right-5 z-[96] rounded-full border border-[#59376B]/22 bg-[#FAF8F4]/90 px-3.5 py-1.5 font-ui text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#59376B] shadow-sm backdrop-blur-md transition-colors hover:bg-[#E8D9F4]"
        aria-label="Skip opening animation"
      >
        Skip intro
      </button>
    </div>
  );
}
