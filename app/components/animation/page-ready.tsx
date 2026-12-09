'use client';

import { useEffect } from 'react';

/**
 * Mirrors the D02 boot: adds .is-ready to <body> once fonts are ready so the
 * hero line-mask entrance runs exactly once. Falls back to a timer if the
 * Font Loading API is unavailable.
 */
export function PageReady() {
  useEffect(() => {
    const markReady = () => document.body.classList.add('is-ready');

    let timer = 0;
    if (typeof document.fonts?.ready?.then === 'function') {
      document.fonts.ready.then(() => {
        timer = window.setTimeout(markReady, 80);
      });
      // Safety fallback: never leave the masks frozen.
      timer = window.setTimeout(markReady, 1200);
    } else {
      timer = window.setTimeout(markReady, 80);
    }
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
