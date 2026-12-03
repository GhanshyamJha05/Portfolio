"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";

interface SmoothScrollContextValue {
  scrollToSection: (id: string) => void;
  setScrollLocked: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToSection: (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  },
  setScrollLocked: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let rafId = 0;

    const teardown = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const init = () => {
      teardown();
      if (reducedMotion.matches) return;

      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      if (lockCountRef.current > 0) {
        lenis.stop();
      }

      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    init();

    const onChange = () => init();
    reducedMotion.addEventListener("change", onChange);

    return () => {
      reducedMotion.removeEventListener("change", onChange);
      teardown();
    };
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    lockCountRef.current = Math.max(0, lockCountRef.current + (locked ? 1 : -1));
    const isLocked = lockCountRef.current > 0;
    document.body.style.overflow = isLocked ? "hidden" : "";
    if (lenisRef.current) {
      if (isLocked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: "auto" });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToSection, setScrollLocked }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
