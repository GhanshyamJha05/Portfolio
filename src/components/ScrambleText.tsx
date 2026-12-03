"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "01_#/<>{}[]abcdefghijklmnopqrstuvwxyz";

export function ScrambleText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [text]);

  const trigger = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timerRef.current) window.clearInterval(timerRef.current);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 0.5;
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < step) return text[idx];
          return GLYPHS[(idx + Math.floor(step * 3)) % GLYPHS.length];
        })
        .join("");
      setDisplay(next);
      if (step >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  return (
    <span
      onMouseEnter={trigger}
      onFocus={trigger}
      className={className}
    >
      {display}
    </span>
  );
}
