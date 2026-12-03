"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const frameRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    sync();

    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, [role='button'], [role='tab']"
      );
      targetScale = interactive ? 1.45 : 1;
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      scale += (targetScale - scale) * 0.2;

      if (frameRef.current) {
        frameRef.current.style.opacity = visible ? "1" : "0";
        frameRef.current.style.transform = `translate3d(${rx - 12}px, ${
          ry - 12
        }px, 0) scale(${scale})`;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${mx - 2}px, ${
          my - 2
        }px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <div
        ref={frameRef}
        className="fixed left-0 top-0 h-6 w-6 border border-[#F59E0B] opacity-0 transition-opacity duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1 w-1 bg-[#F59E0B] opacity-0 will-change-transform"
      />
    </div>
  );
}
