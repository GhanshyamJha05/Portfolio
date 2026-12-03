"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { ScrambleText } from "./ScrambleText";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "oss", label: "Open Source" },
  { id: "contact", label: "Contact" },
];

const MOBILE_NAV_ITEMS = [
  { id: "about", num: "01", label: "About" },
  { id: "skills", num: "02", label: "Skills" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "oss", num: "05", label: "Open Source" },
  { id: "education", num: "06", label: "Education" },
  { id: "contact", num: "07", label: "Contact" },
];

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { scrollToSection } = useSmoothScroll();
  const [activeId, setActiveId] = useState("about");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#2C2F36] bg-[#101113]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F2F0EC] transition-colors duration-150 hover:text-[#F59E0B]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 bg-[#F59E0B]"
          />
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider sm:text-sm">
            ghanshyam.dev
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative whitespace-nowrap py-1 font-mono-tabular text-[13px] transition-colors duration-150 active:scale-[0.98] ${
                  isActive
                    ? "text-[#F2F0EC]"
                    : "text-[#9C9A95] hover:text-[#F2F0EC]"
                }`}
              >
                <ScrambleText text={item.label} />
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#F59E0B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command menu"
            className="hidden items-center gap-1.5 border border-[#2C2F36] bg-[#181A1D] px-3 py-1.5 font-mono-tabular text-[13px] text-[#9C9A95] transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F2F0EC] active:scale-[0.98] sm:inline-flex"
          >
            <span>Ctrl+K</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download="Ghanshyam_Jha_Resume.pdf"
            className="hidden items-center gap-1.5 border border-[#F59E0B] bg-[#F59E0B] px-3.5 py-1.5 font-mono-tabular text-[13px] font-semibold text-[#101113] transition-colors duration-150 hover:bg-[#F2F0EC] hover:border-[#F2F0EC] active:scale-[0.98] sm:inline-flex"
          >
            <span>Resume.pdf</span>
            <span aria-hidden="true">↓</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[#2C2F36] bg-[#181A1D] px-3 font-mono-tabular text-xs font-semibold text-[#F2F0EC] lg:hidden"
          >
            {mobileOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-label="Mobile Navigation"
          className="border-t border-[#2C2F36] bg-[#101113] px-4 py-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {MOBILE_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="flex min-h-11 items-center justify-between border border-[#2C2F36] bg-[#181A1D] px-3 py-2 text-left font-mono-tabular text-xs font-medium text-[#F2F0EC] hover:border-[#F59E0B]"
              >
                <span>{item.label}</span>
                <span className="text-[#9C9A95]">{item.num}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="flex min-h-11 flex-1 items-center justify-center border border-[#2C2F36] bg-[#181A1D] px-4 font-mono-tabular text-xs font-semibold text-[#F2F0EC]"
            >
              Command Menu
            </button>
            <a
              href={PROFILE.resumePath}
              download="Ghanshyam_Jha_Resume.pdf"
              className="flex min-h-11 flex-1 items-center justify-center border border-[#F59E0B] bg-[#F59E0B] px-4 font-mono-tabular text-xs font-semibold text-[#101113]"
            >
              Resume.pdf ↓
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
