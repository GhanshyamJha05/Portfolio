"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectItem } from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "./ProjectArchitectureDiagram";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"architecture" | "runtime">("architecture");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { setScrollLocked } = useSmoothScroll();

  useEffect(() => {
    if (!project) return;
    setTab("architecture");
    const previousFocus = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    setTimeout(() => closeBtnRef.current?.focus(), 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
      previousFocus?.focus?.();
    };
  }, [project, onClose, setScrollLocked]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#101113]/80"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="drawer-enter flex h-[100dvh] w-full max-w-2xl flex-col overflow-y-auto overscroll-contain border-l border-[#2C2F36] bg-[#F5F3EE] text-[#141413]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D0CBC0] bg-[#EAE6DD] px-6 py-5">
          <div>
            <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              {project.index} / {project.badge}
            </span>
            <h3
              id="project-modal-title"
              className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl"
            >
              {project.name}
            </h3>
            <p className="mt-1 font-mono-tabular text-xs text-[#57534E]">
              {project.repoSlug}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="min-h-10 border border-[#141413] bg-[#F5F3EE] px-3 py-1.5 font-mono-tabular text-xs font-semibold text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#F5F3EE]"
          >
            ESC ×
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 p-6">
          <p className="text-[15px] leading-relaxed text-[#3E3C37] sm:text-base">
            {project.description}
          </p>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Project architecture and runtime trace"
                className="inline-flex border border-[#141413] bg-[#EAE6DD]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "architecture"}
                  onClick={() => setTab("architecture")}
                  className={`px-3.5 py-1.5 font-mono-tabular text-xs font-medium transition-colors ${
                    tab === "architecture"
                      ? "bg-[#141413] text-[#F5F3EE]"
                      : "text-[#3E3C37] hover:text-[#141413]"
                  }`}
                >
                  Architecture Flow
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "runtime"}
                  onClick={() => setTab("runtime")}
                  className={`border-l border-[#141413] px-3.5 py-1.5 font-mono-tabular text-xs font-medium transition-colors ${
                    tab === "runtime"
                      ? "bg-[#141413] text-[#F5F3EE]"
                      : "text-[#3E3C37] hover:text-[#141413]"
                  }`}
                >
                  CLI / Runtime Trace
                </button>
              </div>
            </div>

            {tab === "architecture" ? (
              <div className="space-y-2">
                <ProjectArchitectureDiagram projectId={project.id} />
                <p className="font-mono-tabular text-xs leading-relaxed text-[#57534E]">
                  Data path: {project.architectureSummary}
                </p>
              </div>
            ) : (
              <div className="border border-[#141413] bg-[#101113] p-4 font-mono-tabular text-[13px] leading-relaxed text-[#F2F0EC]">
                {project.cliPreview.map((line, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-[#F59E0B]"
                        : line.includes("exit") || line.includes("alert")
                        ? "text-[#4ADE80]"
                        : "text-[#F2F0EC]"
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              Implementation Highlights
            </h4>
            <ul className="mt-3 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141413]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono-tabular font-semibold text-[#B45309]"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#D0CBC0] bg-[#EAE6DD] px-2.5 py-1 font-mono-tabular text-xs text-[#141413]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D0CBC0] bg-[#EAE6DD] px-6 py-4">
          <span className="font-mono-tabular text-xs text-[#57534E]">
            Public source repository
          </span>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 border border-[#141413] bg-[#F59E0B] px-4 py-2 font-mono-tabular text-xs font-semibold text-[#101113] transition-colors duration-150 hover:bg-[#141413] hover:text-[#F5F3EE] active:scale-[0.98]"
          >
            <span>Open {project.repoSlug}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
