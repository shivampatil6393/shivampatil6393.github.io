'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface LenisContextValue {
  lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextValue>({ lenis: null });

interface LenisProviderProps {
  children: ReactNode;
  options?: ConstructorParameters<typeof Lenis>[0];
}

export const LenisProvider = ({ children, options }: LenisProviderProps) => {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      ...options,
      autoRaf: true,
      smoothWheel: !reducedMotion && (options?.smoothWheel ?? true),
    });

    const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
    setLenisInstance(lenis);

    return () => {
      unsubscribe();
      lenis.destroy();
    };
  }, [options, reducedMotion]);

  return (
    <LenisContext.Provider value={{ lenis: lenisInstance }}>
      {children}
    </LenisContext.Provider>
  );
};

export const useLenis = (): Lenis | null => {
  const { lenis } = useContext(LenisContext);
  return lenis;
};