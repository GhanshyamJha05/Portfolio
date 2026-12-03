"use client";

import { useState } from "react";
import {
  MUNIM_DEMO_LANG,
  PROJECT_NODES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SENTINEL_DEMO_MODES,
} from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "./ProjectArchitectureDiagram";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "Resume Core (5)" },
  { id: "ai", label: "AI & Agents" },
  { id: "go-cli", label: "Go CLI Tools" },
  { id: "audited", label: "Audited Repos (+3)" },
];

export function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [sentinelMode, setSentinelMode] =
    useState<keyof typeof SENTINEL_DEMO_MODES>("table");
  const [munimLang, setMunimLang] = useState<"en" | "hi">("en");
  const [viewModeById, setViewModeById] = useState<
    Record<string, "arch" | "demo">
  >({
    "nexus-ai": "arch",
    sentinel: "demo",
    munim: "arch",
    "music-cli": "arch",
    "devtool-cli": "arch",
    gitlite: "arch",
    wraith: "arch",
    aalsi: "arch",
  });
  const [activeNodeById, setActiveNodeById] = useState<Record<string, string>>({
    "nexus-ai": "agents",
    sentinel: "secrets",
    munim: "ollama",
    "music-cli": "retry",
    "devtool-cli": "data",
    gitlite: "diff",
    wraith: "redact",
    aalsi: "extractor",
  });

  const visibleProjects = PROJECTS.filter((p) => {
    if (filter === "all") return !p.auditedBonus;
    if (filter === "audited") return true;
    return p.category === filter && !p.auditedBonus;
  });

  const activeSentinel = SENTINEL_DEMO_MODES[sentinelMode];
  const activeMunim = MUNIM_DEMO_LANG[munimLang];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[#101113] text-[#F2F0EC]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-[#2C2F36] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
              03 / Selected Systems
            </p>
            <h2
              id="projects-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F2F0EC] sm:text-5xl"
            >
              Shipped Systems &amp; Architecture
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#9C9A95]">
              Every project includes an interactive architecture node inspector, a live output/trace preview, and a full slide-over breakdown.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap border border-[#2C2F36] bg-[#181A1D]"
          >
            {FILTERS.map((f, idx) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`whitespace-nowrap px-3.5 py-2 font-mono-tabular text-xs font-medium transition-colors duration-150 ${
                    idx > 0 ? "border-l border-[#2C2F36]" : ""
                  } ${
                    active
                      ? "bg-[#F59E0B] font-semibold text-[#101113]"
                      : "text-[#9C9A95] hover:bg-[#202327] hover:text-[#F2F0EC]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 divide-y divide-[#2C2F36] border border-[#2C2F36]">
          {visibleProjects.map((project) => {
            const viewMode = viewModeById[project.id] ?? "arch";
            const nodes = PROJECT_NODES[project.id] ?? [];
            const activeNodeId = activeNodeById[project.id] ?? nodes[0]?.id;
            const selectedNode =
              nodes.find((n) => n.id === activeNodeId) ?? nodes[0];

            const setViewMode = (next: "arch" | "demo") =>
              setViewModeById((prev) => ({ ...prev, [project.id]: next }));

            const setNode = (nodeId: string) =>
              setActiveNodeById((prev) => ({ ...prev, [project.id]: nodeId }));

            const demoTabLabel =
              project.id === "sentinel"
                ? "Scanner Demo"
                : project.id === "munim"
                ? "Bill & Hindi Demo"
                : "Runtime Trace";

            return (
              <article
                key={project.id}
                className="min-w-0 p-6 transition-colors duration-150 hover:bg-[#181A1D]/70 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#F59E0B]">
                      [{project.index}]
                    </span>
                    <span className="border border-[#2C2F36] bg-[#181A1D] px-2.5 py-0.5 font-mono-tabular text-[11px] text-[#F2F0EC]">
                      {project.badge}
                    </span>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all font-mono-tabular text-xs text-[#9C9A95] underline decoration-[#2C2F36] underline-offset-4 transition-colors hover:text-[#F59E0B] hover:decoration-[#F59E0B] sm:break-normal"
                  >
                    github.com/{project.repoSlug} ↗
                  </a>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left 5 columns: Title, summary, stack, CTA */}
                  <div className="min-w-0 lg:col-span-5">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#F2F0EC] sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9C9A95] sm:text-base">
                      {project.tagline}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#2C2F36] bg-[#101113] px-2.5 py-1 font-mono-tabular text-[11px] text-[#F2F0EC]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-10 items-center gap-2 border border-[#F2F0EC] bg-[#F2F0EC] px-4 py-2 font-mono-tabular text-xs font-semibold text-[#101113] transition-colors duration-150 hover:border-[#F59E0B] hover:bg-[#F59E0B] active:scale-[0.98]"
                      >
                        <span>Inspect Case Study</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>

                  {/* Right 7 columns: Unified Interactive Architecture + Live Demo Workbench */}
                  <div className="min-w-0 lg:col-span-7">
                    <div className="border border-[#2C2F36] bg-[#181A1D]">
                      {/* Panel Switcher Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2C2F36] bg-[#101113] px-3 py-2">
                        <div
                          role="tablist"
                          aria-label={`${project.name} inspector view`}
                          className="inline-flex border border-[#2C2F36]"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={viewMode === "arch"}
                            onClick={() => setViewMode("arch")}
                            className={`px-3 py-1 font-mono-tabular text-[11px] transition-colors ${
                              viewMode === "arch"
                                ? "bg-[#F59E0B] font-semibold text-[#101113]"
                                : "bg-[#181A1D] text-[#9C9A95] hover:text-[#F2F0EC]"
                            }`}
                          >
                            Architecture Flow
                          </button>
                          <button
                            type="button"
                            role="tab"
                            aria-selected={viewMode === "demo"}
                            onClick={() => setViewMode("demo")}
                            className={`border-l border-[#2C2F36] px-3 py-1 font-mono-tabular text-[11px] transition-colors ${
                              viewMode === "demo"
                                ? "bg-[#F59E0B] font-semibold text-[#101113]"
                                : "bg-[#181A1D] text-[#9C9A95] hover:text-[#F2F0EC]"
                            }`}
                          >
                            {demoTabLabel}
                          </button>
                        </div>

                        {project.id === "sentinel" && viewMode === "demo" && (
                          <div
                            role="tablist"
                            aria-label="Sentinel output format"
                            className="inline-flex border border-[#2C2F36]"
                          >
                            {(
                              [
                                { key: "table", label: "Table" },
                                { key: "json", label: "JSON" },
                                { key: "ci", label: "CI Gate" },
                              ] as const
                            ).map((mode, mIdx) => (
                              <button
                                key={mode.key}
                                type="button"
                                role="tab"
                                aria-selected={sentinelMode === mode.key}
                                onClick={() => setSentinelMode(mode.key)}
                                className={`px-2.5 py-1 font-mono-tabular text-[10px] transition-colors ${
                                  mIdx > 0 ? "border-l border-[#2C2F36]" : ""
                                } ${
                                  sentinelMode === mode.key
                                    ? "bg-[#F2F0EC] font-semibold text-[#101113]"
                                    : "bg-[#181A1D] text-[#9C9A95] hover:text-[#F2F0EC]"
                                }`}
                              >
                                {mode.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {project.id === "munim" && viewMode === "demo" && (
                          <div
                            role="group"
                            aria-label="Munim language toggle"
                            className="inline-flex border border-[#2C2F36]"
                          >
                            {(["en", "hi"] as const).map((lang, lIdx) => (
                              <button
                                key={lang}
                                type="button"
                                onClick={() => setMunimLang(lang)}
                                className={`px-2.5 py-1 font-mono-tabular text-[10px] transition-colors ${
                                  lIdx > 0 ? "border-l border-[#2C2F36]" : ""
                                } ${
                                  munimLang === lang
                                    ? "bg-[#F2F0EC] font-semibold text-[#101113]"
                                    : "bg-[#181A1D] text-[#9C9A95] hover:text-[#F2F0EC]"
                                }`}
                              >
                                {MUNIM_DEMO_LANG[lang].toggle}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {viewMode === "arch" ? (
                        <div className="space-y-3 p-3">
                          <ProjectArchitectureDiagram projectId={project.id} />

                          {nodes.length > 0 && selectedNode && (
                            <div className="border border-[#2C2F36] bg-[#101113] p-3">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="mr-1 font-mono-tabular text-[10px] uppercase tracking-wider text-[#9C9A95]">
                                  Node:
                                </span>
                                {nodes.map((node) => (
                                  <button
                                    key={node.id}
                                    type="button"
                                    onClick={() => setNode(node.id)}
                                    className={`border px-2.5 py-1 font-mono-tabular text-[11px] transition-colors ${
                                      selectedNode.id === node.id
                                        ? "border-[#F59E0B] bg-[#F59E0B] font-semibold text-[#101113]"
                                        : "border-[#2C2F36] bg-[#181A1D] text-[#9C9A95] hover:text-[#F2F0EC]"
                                    }`}
                                  >
                                    {node.label}
                                  </button>
                                ))}
                              </div>
                              <p className="mt-2.5 font-mono-tabular text-xs leading-relaxed text-[#F2F0EC]">
                                <span className="text-[#4ADE80]">
                                  [{selectedNode.sublabel}]
                                </span>{" "}
                                {selectedNode.detail}
                              </p>
                            </div>
                          )}
                        </div>
                      ) : project.id === "sentinel" ? (
                        <div className="overflow-x-auto p-4 font-mono-tabular text-[11px] leading-relaxed">
                          <p className="whitespace-pre text-[#F59E0B]">
                            {activeSentinel.command}
                          </p>
                          <div className="mt-2 space-y-0.5">
                            {activeSentinel.lines.map((line, idx) => (
                              <p
                                key={idx}
                                className={`whitespace-pre ${
                                  line.includes("CRITICAL") ||
                                  line.includes("blocked") ||
                                  line.includes("exit 1")
                                    ? "text-[#F59E0B]"
                                    : line.includes("ok")
                                    ? "text-[#4ADE80]"
                                    : "text-[#F2F0EC]"
                                }`}
                              >
                                {line || "\u00A0"}
                              </p>
                            ))}
                          </div>
                        </div>
                      ) : project.id === "munim" ? (
                        <div className="p-4 font-mono-tabular text-xs">
                          <p className="text-[11px] text-[#F59E0B]">
                            {activeMunim.header}
                          </p>
                          <div className="mt-3 divide-y divide-[#2C2F36] border border-[#2C2F36] bg-[#101113]">
                            {activeMunim.rows.map((row) => (
                              <div
                                key={row.item}
                                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5"
                              >
                                <div>
                                  <p className="text-[#F2F0EC]">{row.item}</p>
                                  <p className="text-[11px] text-[#9C9A95]">
                                    {row.qty} · {row.rate}
                                  </p>
                                </div>
                                <span
                                  className={`text-[11px] ${
                                    row.alert.includes("+")
                                      ? "text-[#F59E0B]"
                                      : "text-[#4ADE80]"
                                  }`}
                                >
                                  {row.alert}
                                </span>
                              </div>
                            ))}
                          </div>
                          <p className="mt-3 text-[11px] text-[#4ADE80]">
                            {activeMunim.dues}
                          </p>
                        </div>
                      ) : (
                        <div className="overflow-x-auto p-4 font-mono-tabular text-xs leading-relaxed">
                          {project.cliPreview.map((line, i) => (
                            <p
                              key={i}
                              className={`whitespace-pre ${
                                i === 0
                                  ? "text-[#F59E0B]"
                                  : line.includes("ok ") ||
                                    line.includes("active")
                                  ? "text-[#4ADE80]"
                                  : "text-[#F2F0EC]"
                              }`}
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
