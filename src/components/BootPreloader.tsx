"use client";

import { useCallback, useEffect, useState } from "react";
import { useSmoothScroll } from "./SmoothScrollProvider";

const BOOT_CHECKS = [
  {
    at: 18,
    tag: "[ok]",
    module: "runtime/go",
    detail: "Sentinel · Munim · Music-Cli · GitLite",
  },
  {
    at: 44,
    tag: "[ok]",
    module: "runtime/python",
    detail: "FastAPI · LangGraph · Nexus AI",
  },
  {
    at: 72,
    tag: "[ok]",
    module: "telemetry",
    detail: "MyUnione API (-20%+ latency cut)",
  },
  {
    at: 95,
    tag: "[ok]",
    module: "interface",
    detail: "Ready — New Delhi, IN",
  },
];

export function BootPreloader() {
  const { setScrollLocked } = useSmoothScroll();
  const [phase, setPhase] = useState<"booting" | "exiting" | "done">("booting");
  const [progress, setProgress] = useState(0);

  const dismiss = useCallback(() => {
    setProgress(100);
    setPhase((prev) => (prev === "done" ? "done" : "exiting"));
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    setScrollLocked(true);
    return () => {
      setScrollLocked(false);
    };
  }, [phase, setScrollLocked]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    let rafId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    const durationMs = 1150;
    let start: number | null = null;

    const step = (now: number) => {
      if (start === null) start = now;
      const t = Math.min(1, (now - start) / durationMs);
      // Strong ease-out progression for snappy perceived readiness
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        holdTimer = setTimeout(() => {
          setPhase("exiting");
        }, 180);
      }
    };

    rafId = requestAnimationFrame(step);

    // Failsafe in case rAF is throttled in a background tab
    const failsafeTimer = setTimeout(() => {
      dismiss();
    }, 1750);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      clearTimeout(failsafeTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss]);

  useEffect(() => {
    if (phase !== "exiting") return;
    const timer = setTimeout(() => {
      setPhase("done");
    }, 500);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  const formattedPct = String(progress).padStart(3, "0");

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{
        transform:
          phase === "exiting"
            ? "translate3d(0, -100%, 0)"
            : "translate3d(0, 0, 0)",
        transition: "transform 480ms cubic-bezier(0.23, 1, 0.32, 1)",
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101113] px-4 text-[#F2F0EC] will-change-transform"
    >
      <div className="w-full max-w-xl border border-[#2C2F36] bg-[#181A1D]">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#2C2F36] bg-[#101113] px-4 py-2.5 font-mono-tabular text-xs">
          <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-[#F2F0EC]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 bg-[#F59E0B]"
            />
            GHANSHYAM.DEV // INIT
          </span>
          <button
            type="button"
            onClick={dismiss}
            className="border border-[#2C2F36] bg-[#181A1D] px-2.5 py-1 text-[11px] text-[#9C9A95] transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F59E0B]"
          >
            Skip · ESC
          </button>
        </div>

        {/* Main Telemetry Block */}
        <div className="p-6 sm:p-8">
          <div className="flex items-end justify-between gap-4 border-b border-[#2C2F36] pb-5">
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#9C9A95]">
                Backend Systems &amp; AI Agents
              </p>
              <p className="font-display mt-1 text-2xl font-bold tracking-tight text-[#F2F0EC] sm:text-3xl">
                Ghanshyam Jha
              </p>
            </div>

            <div className="text-right font-mono-tabular">
              <span className="text-4xl font-semibold tracking-tight text-[#F2F0EC] sm:text-5xl">
                {formattedPct}
              </span>
              <span className="text-xl font-semibold text-[#F59E0B] sm:text-2xl">
                %
              </span>
            </div>
          </div>

          {/* Sequential System Checks */}
          <div className="mt-5 space-y-2 font-mono-tabular text-xs">
            {BOOT_CHECKS.map((item) => {
              const active = progress >= item.at;
              return (
                <div
                  key={item.module}
                  style={{
                    opacity: active ? 1 : 0.28,
                    transition: "opacity 160ms ease-out",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        active ? "text-[#4ADE80]" : "text-[#9C9A95]"
                      }
                    >
                      {active ? item.tag : "[..]"}
                    </span>
                    <span className="text-[#F2F0EC]">{item.module}</span>
                  </div>
                  <span className="text-[11px] text-[#9C9A95]">
                    {item.detail}
                  </span>
                </div>
              );
            })}
          </div>

          {/* GPU-Composited Progress Bar */}
          <div className="mt-6 h-1 w-full overflow-hidden bg-[#2C2F36]">
            <div
              style={{
                transform: `scaleX(${progress / 100})`,
              }}
              className="h-full w-full origin-left bg-[#F59E0B] will-change-transform"
            />
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2C2F36] bg-[#101113] px-4 py-2 font-mono-tabular text-[10px] uppercase tracking-wider text-[#9C9A95]">
          <span>Go · Python · FastAPI · LangGraph</span>
          <span>New Delhi · B.Tech CSE &apos;27</span>
        </div>
      </div>
    </div>
  );
}
