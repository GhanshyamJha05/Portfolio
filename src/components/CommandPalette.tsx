"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE, PROJECTS, ProjectItem } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface PaletteProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  onOpen,
  onClose,
  onSelectProject,
}: PaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { scrollToSection, setScrollLocked } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setScrollLocked(true);
    setTimeout(() => inputRef.current?.focus(), 10);
    return () => {
      setScrollLocked(false);
    };
  }, [open, setScrollLocked]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          onClose();
        } else {
          onOpen();
        }
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpen, onClose]);

  const actions = useMemo(() => {
    const navItems = [
      { id: "about", label: "Jump to 01 / Profile", hint: "#about" },
      { id: "skills", label: "Jump to 02 / Technical Stack", hint: "#skills" },
      { id: "projects", label: "Jump to 03 / Projects", hint: "#projects" },
      { id: "experience", label: "Jump to 04 / Experience (MyUnione)", hint: "#experience" },
      { id: "oss", label: "Jump to 05 / Open Source & Hackathons", hint: "#oss" },
      { id: "education", label: "Jump to 06 / Education", hint: "#education" },
      { id: "contact", label: "Jump to 07 / Contact", hint: "#contact" },
    ].map((item) => ({
      key: `nav-${item.id}`,
      label: item.label,
      hint: item.hint,
      run: () => {
        onClose();
        scrollToSection(item.id);
      },
    }));

    const projectActions = PROJECTS.map((p) => ({
      key: `proj-${p.id}`,
      label: `Inspect ${p.name}`,
      hint: p.repoSlug,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const quickActions = [
      {
        key: "copy-email",
        label: copied ? "Copied Email to Clipboard" : `Copy Email (${PROFILE.email})`,
        hint: "clipboard",
        run: async () => {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        key: "resume",
        label: "Download Resume PDF",
        hint: "Ghanshyam_Jha_Resume.pdf",
        run: () => {
          const a = document.createElement("a");
          a.href = PROFILE.resumePath;
          a.download = "Ghanshyam_Jha_Resume.pdf";
          a.click();
          onClose();
        },
      },
      {
        key: "github",
        label: "Open GitHub (@GhanshyamJha05)",
        hint: "external",
        run: () => {
          window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const all = [...projectActions, ...quickActions, ...navItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [copied, onClose, onSelectProject, query, scrollToSection]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#101113]/80 px-4 pt-[12vh]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border border-[#2C2F36] bg-[#181A1D] text-[#F2F0EC]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2C2F36] bg-[#101113] px-4 py-3">
          <div className="flex flex-1 items-center gap-2.5">
            <span className="font-mono-tabular text-xs font-semibold text-[#F59E0B]">
              &gt;_
            </span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search systems, sections, or actions..."
              aria-label="Search commands"
              className="w-full bg-transparent font-mono-tabular text-sm text-[#F2F0EC] placeholder:text-[#9C9A95] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="border border-[#2C2F36] bg-[#181A1D] px-2 py-1 font-mono-tabular text-xs text-[#F2F0EC] hover:border-[#F59E0B]"
          >
            ESC
          </button>
        </div>

        <div
          data-lenis-prevent
          className="max-h-[55vh] overflow-y-auto overscroll-contain divide-y divide-[#2C2F36]"
        >
          {actions.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono-tabular text-xs text-[#9C9A95]">
              No matching command for &ldquo;{query}&rdquo;
            </p>
          ) : (
            actions.map((action) => (
              <button
                key={action.key}
                type="button"
                onClick={action.run}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-[#F2F0EC] transition-colors duration-100 hover:bg-[#101113] hover:text-[#F59E0B] focus-visible:bg-[#101113]"
              >
                <span className="font-medium">{action.label}</span>
                <span className="font-mono-tabular text-xs text-[#9C9A95]">
                  {action.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
