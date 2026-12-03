"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

interface TerminalEntry {
  id: number;
  command: string;
  lines: {
    text: string;
    tone?: "muted" | "accent" | "green" | "normal";
  }[];
}

const QUICK_COMMANDS = [
  "whoami",
  "nexus",
  "sentinel",
  "gitlite",
  "experience",
  "clear",
];

const NEXUS_SIM_STEPS = [
  {
    step: 1,
    node: "Next.js UI -> FastAPI",
    status: "DISPATCHED",
    detail: "POST /api/analyze -> Async scenario graph initialized",
  },
  {
    step: 2,
    node: "Domain Agents (LangGraph)",
    status: "PARALLEL RUN",
    detail: "Domain agents assessing scenario concurrently via Gemini",
  },
  {
    step: 3,
    node: "Redis + PostgreSQL",
    status: "PERSISTED",
    detail: "Intermediate state cached in Redis & saved to PostgreSQL",
  },
  {
    step: 4,
    node: "Consensus Merge Node",
    status: "CONVERGED",
    detail: "Independent domain views merged into 1 consensus report",
  },
];

function runCommand(raw: string): TerminalEntry["lines"] | "CLEAR" {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === "clear" || cmd === "cls") return "CLEAR";

  if (cmd === "help") {
    return [
      { text: "Available commands:", tone: "accent" },
      { text: "  whoami       Identity, location & summary", tone: "normal" },
      { text: "  experience   MyUnione backend & QA work", tone: "normal" },
      { text: "  skills       Go, Python, FastAPI, LangGraph, DBs", tone: "normal" },
      { text: "  projects     List all shipped & audited builds", tone: "normal" },
      { text: "  nexus        Inspect Nexus AI multi-agent flow", tone: "green" },
      { text: "  sentinel     Inspect Sentinel Go security scanner", tone: "green" },
      { text: "  gitlite      Inspect GitLite (94 Go files, 30 tests)", tone: "green" },
      { text: "  oss          Hacktoberfest 2025/2026 & hackathons", tone: "normal" },
      { text: "  edu          B.Tech CSE @ KIT (2023-2027)", tone: "normal" },
      { text: "  contact      Email, GitHub, LinkedIn, DEV", tone: "normal" },
      { text: "  clear        Reset terminal buffer", tone: "muted" },
    ];
  }

  if (cmd === "whoami" || cmd === "about") {
    return [
      { text: `${PROFILE.name} — ${PROFILE.location}`, tone: "accent" },
      { text: PROFILE.roleTagline, tone: "green" },
      { text: PROFILE.summary, tone: "normal" },
    ];
  }

  if (cmd === "experience" || cmd === "exp") {
    const exp = EXPERIENCE[0];
    return [
      {
        text: `${exp.role} | ${exp.company} (${exp.mode}, ${exp.period})`,
        tone: "accent",
      },
      { text: `Impact: ${exp.impact} ${exp.impactLabel}`, tone: "green" },
      ...exp.bullets.map((b) => ({
        text: `  - ${b}`,
        tone: "normal" as const,
      })),
    ];
  }

  if (cmd === "skills") {
    return SKILL_GROUPS.map((g) => ({
      text: `${g.label.padEnd(20, " ")} => ${g.items.join(", ")}`,
      tone: "normal" as const,
    }));
  }

  if (cmd === "projects" || cmd === "ls") {
    return PROJECTS.map((p) => ({
      text: `[${p.index}] ${p.name.padEnd(12, " ")} | ${p.badge}`,
      tone: p.featured ? ("green" as const) : ("normal" as const),
    }));
  }

  const matchedProject = PROJECTS.find(
    (p) => p.id === cmd || p.name.toLowerCase() === cmd
  );
  if (matchedProject) {
    return [
      { text: `${matchedProject.name} — ${matchedProject.badge}`, tone: "accent" },
      { text: matchedProject.architectureSummary, tone: "green" },
      ...matchedProject.cliPreview.map((line) => ({
        text: line,
        tone: "muted" as const,
      })),
      { text: `Repo: ${matchedProject.githubUrl}`, tone: "normal" },
    ];
  }

  if (cmd === "oss" || cmd === "hackathons") {
    return [
      {
        text: "Hacktoberfest 2026 (DEV): 5 local-AI projects, all 6 badges earned",
        tone: "accent",
      },
      {
        text: "  -> Event FAQ bot (Go+Telegram), Touch Grass Quest, Munim, Aalsi, Wraith",
        tone: "normal",
      },
      {
        text: "Hacktoberfest 2025: 6 merged PRs · 56 public repos · 82 stars · Pull Shark x2",
        tone: "green",
      },
      {
        text: "Hackathons: Ideathon 1.0 LIET (MindMate), CMR 2.0 (Smart-School Wallet)",
        tone: "normal",
      },
      {
        text: "Challenges: Murf AI 10-Day & Kaggle 5-Day (Google ADK)",
        tone: "normal",
      },
    ];
  }

  if (cmd === "edu" || cmd === "education") {
    return [
      { text: `${EDUCATION.degree}`, tone: "accent" },
      { text: `${EDUCATION.institution} (${EDUCATION.period})`, tone: "normal" },
      { text: `Coursework: ${EDUCATION.coursework.join(", ")}`, tone: "muted" },
    ];
  }

  if (cmd === "contact") {
    return [
      { text: `Email:    ${PROFILE.email}`, tone: "accent" },
      { text: `GitHub:   ${PROFILE.links.github}`, tone: "normal" },
      { text: `LinkedIn: ${PROFILE.links.linkedin}`, tone: "normal" },
      { text: `DEV:      ${PROFILE.links.dev}`, tone: "normal" },
    ];
  }

  return [
    {
      text: `command not found: ${raw.trim()} — type "help" for available commands.`,
      tone: "accent",
    },
  ];
}

const BOOT_COMMAND = "whoami --brief";
const INITIAL_LINES: TerminalEntry["lines"] = [
  { text: "Ghanshyam Jha · New Delhi · B.Tech CSE '27", tone: "accent" },
  {
    text: "MyUnione: cut API response times 20%+ (slow query fixes + caching)",
    tone: "green",
  },
  {
    text: "Built: Go CLIs (Sentinel, Munim, Music-Cli, GitLite) + Nexus AI",
    tone: "normal",
  },
];

export function HeroTerminal() {
  const [mode, setMode] = useState<"shell" | "nexus">("shell");
  const [typedCmd, setTypedCmd] = useState("");
  const [bootDone, setBootDone] = useState(false);
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const [input, setInput] = useState("");
  const [simStep, setSimStep] = useState(4);
  const [isSimulating, setIsSimulating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedCmd(BOOT_COMMAND);
      setBootDone(true);
      setHistory([
        { id: nextId.current++, command: BOOT_COMMAND, lines: INITIAL_LINES },
      ]);
      return;
    }

    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedCmd(BOOT_COMMAND.slice(0, idx));
      if (idx >= BOOT_COMMAND.length) {
        window.clearInterval(timer);
        setBootDone(true);
        setHistory([
          { id: nextId.current++, command: BOOT_COMMAND, lines: INITIAL_LINES },
        ]);
      }
    }, 30);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runNexusSimulation = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSimStep(4);
      return;
    }
    setIsSimulating(true);
    setSimStep(1);
    let current = 1;
    const timer = window.setInterval(() => {
      current += 1;
      setSimStep(current);
      if (current >= 4) {
        window.clearInterval(timer);
        setIsSimulating(false);
      }
    }, 450);
  };

  const execute = (cmd: string) => {
    const output = runCommand(cmd);
    if (output === "CLEAR") {
      setHistory([]);
      return;
    }
    if (output.length === 0) return;
    setHistory((prev) => [
      ...prev,
      { id: nextId.current++, command: cmd.trim(), lines: output },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    execute(input);
    setInput("");
  };

  const toneClass = (tone?: string) => {
    switch (tone) {
      case "accent":
        return "text-[#F59E0B]";
      case "green":
        return "text-[#4ADE80]";
      case "muted":
        return "text-[#9C9A95]";
      default:
        return "text-[#F2F0EC]";
    }
  };

  return (
    <div className="w-full border border-[#2C2F36] bg-[#181A1D] text-[#F2F0EC]">
      {/* Workbench Header + Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2C2F36] bg-[#101113] px-3 py-2.5">
        <div
          role="tablist"
          aria-label="Workbench mode"
          className="inline-flex border border-[#2C2F36]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "shell"}
            onClick={() => setMode("shell")}
            className={`px-3 py-1 font-mono-tabular text-[11px] font-medium transition-colors ${
              mode === "shell"
                ? "bg-[#F59E0B] font-semibold text-[#101113]"
                : "bg-[#181A1D] text-[#9C9A95] hover:text-[#F2F0EC]"
            }`}
          >
            Interactive Shell
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "nexus"}
            onClick={() => setMode("nexus")}
            className={`border-l border-[#2C2F36] px-3 py-1 font-mono-tabular text-[11px] font-medium transition-colors ${
              mode === "nexus"
                ? "bg-[#F59E0B] font-semibold text-[#101113]"
                : "bg-[#181A1D] text-[#9C9A95] hover:text-[#F2F0EC]"
            }`}
          >
            Nexus AI Pipeline
          </button>
        </div>

        <span className="font-mono-tabular text-[10px] text-[#9C9A95]">
          ghanshyam@delhi:~
        </span>
      </div>

      {mode === "shell" ? (
        <>
          <div
            ref={scrollRef}
            data-lenis-prevent
            onClick={() => inputRef.current?.focus()}
            className="h-[268px] overflow-y-auto overscroll-contain px-4 py-4 font-mono-tabular text-xs leading-relaxed sm:h-[296px]"
          >
            {!bootDone && (
              <div className="flex items-center gap-2 text-[#F2F0EC]">
                <span className="text-[#F59E0B]">$</span>
                <span>{typedCmd}</span>
                <span className="terminal-caret inline-block h-3.5 w-1.5 bg-[#F59E0B]" />
              </div>
            )}

            {history.map((entry) => (
              <div key={entry.id} className="mb-3 last:mb-0">
                <div className="flex items-center gap-2 text-[#F2F0EC]">
                  <span className="text-[#F59E0B]">$</span>
                  <span>{entry.command}</span>
                </div>
                <div className="mt-1 space-y-0.5 pl-4">
                  {entry.lines.map((line, i) => (
                    <p key={i} className={`break-words ${toneClass(line.tone)}`}>
                      {line.text}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {bootDone && (
              <form
                onSubmit={handleSubmit}
                className="mt-3 flex items-center gap-2"
              >
                <label htmlFor="hero-terminal-input" className="sr-only">
                  Interactive terminal command input
                </label>
                <span className="text-[#F59E0B]">$</span>
                <input
                  ref={inputRef}
                  id="hero-terminal-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='type "help" or click a command below'
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-xs text-[#F2F0EC] placeholder:text-[#9C9A95] focus:outline-none"
                />
              </form>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#2C2F36] bg-[#101113] px-3 py-2.5">
            <span className="mr-1 font-mono-tabular text-[10px] uppercase tracking-wider text-[#9C9A95]">
              Run:
            </span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => execute(cmd)}
                className="border border-[#2C2F36] bg-[#181A1D] px-2.5 py-1 font-mono-tabular text-[11px] text-[#F2F0EC] transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F59E0B] active:scale-[0.97]"
              >
                {cmd}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="flex h-[320px] flex-col justify-between p-4 sm:h-[348px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tabular text-[11px] text-[#9C9A95]">
              FastAPI + LangGraph + Gemini + PostgreSQL + Redis
            </span>
            <button
              type="button"
              onClick={runNexusSimulation}
              disabled={isSimulating}
              className="border border-[#F59E0B] bg-[#F59E0B] px-3 py-1 font-mono-tabular text-[11px] font-semibold text-[#101113] transition-colors hover:bg-[#F2F0EC] hover:border-[#F2F0EC] disabled:opacity-60"
            >
              {isSimulating ? "Running..." : "▶ Replay Flow"}
            </button>
          </div>

          <div className="my-3 space-y-2 overflow-y-auto">
            {NEXUS_SIM_STEPS.map((item) => {
              const active = simStep >= item.step;
              return (
                <div
                  key={item.step}
                  className={`border px-3 py-2.5 transition-colors duration-200 ${
                    active
                      ? "border-[#F59E0B] bg-[#101113]"
                      : "border-[#2C2F36] bg-[#181A1D] opacity-45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tabular text-[11px]">
                    <span className="font-semibold text-[#F2F0EC]">
                      0{item.step} · {item.node}
                    </span>
                    <span
                      className={
                        active ? "text-[#4ADE80]" : "text-[#9C9A95]"
                      }
                    >
                      {active ? item.status : "WAITING"}
                    </span>
                  </div>
                  <p className="mt-1 font-mono-tabular text-[11px] text-[#9C9A95]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="font-mono-tabular text-[10px] text-[#9C9A95]">
            Illustrative execution trace of Nexus AI&apos;s LangGraph multi-agent consensus flow.
          </p>
        </div>
      )}
    </div>
  );
}
