'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type OpeningPhase = 'idle' | 'awakening' | 'expanding' | 'hero-stage' | 'settled';

interface BloomExperienceContextValue {
  phase: OpeningPhase;
  isIntroActive: boolean;
  setPhase: (phase: OpeningPhase) => void;
  registerHeroEntrance: (fn: () => void) => void;
  triggerHeroEntrance: () => void;
  skipIntro: () => void;
  registerSkipHandler: (fn: (() => void) | null) => void;
}

const BloomExperienceContext = createContext<BloomExperienceContextValue | null>(null);

export function BloomExperienceProvider({ children }: { children: ReactNode }) {
  const [phase, setPhaseState] = useState<OpeningPhase>('settled');
  const heroEntranceRef = useRef<(() => void) | null>(null);
  const skipHandlerRef = useRef<(() => void) | null>(null);
  const heroEnteredRef = useRef(false);

  const setPhase = useCallback((next: OpeningPhase) => {
    setPhaseState(next);
  }, []);

  const registerHeroEntrance = useCallback((fn: () => void) => {
    heroEntranceRef.current = fn;
    if (heroEnteredRef.current) {
      fn();
    }
  }, []);

  const triggerHeroEntrance = useCallback(() => {
    if (heroEnteredRef.current) return;
    heroEnteredRef.current = true;
    heroEntranceRef.current?.();
  }, []);

  const registerSkipHandler = useCallback((fn: (() => void) | null) => {
    skipHandlerRef.current = fn;
  }, []);

  const skipIntro = useCallback(() => {
    document.documentElement.classList.remove('is-bloom-opening');
    skipHandlerRef.current?.();
    heroEnteredRef.current = true;
    setPhaseState('settled');
  }, []);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('is-bloom-opening');
    };
  }, []);

  return (
    <BloomExperienceContext.Provider
      value={{
        phase,
        isIntroActive: phase !== 'settled' && phase !== 'idle',
        setPhase,
        registerHeroEntrance,
        triggerHeroEntrance,
        skipIntro,
        registerSkipHandler,
      }}
    >
      {children}
    </BloomExperienceContext.Provider>
  );
}

export function useBloomExperience(): BloomExperienceContextValue {
  const ctx = useContext(BloomExperienceContext);
  if (!ctx) {
    return {
      phase: 'settled',
      isIntroActive: false,
      setPhase: () => {},
      registerHeroEntrance: () => {},
      triggerHeroEntrance: () => {},
      skipIntro: () => {},
      registerSkipHandler: () => {},
    };
  }
  return ctx;
}
