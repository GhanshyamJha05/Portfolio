"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CAPABILITY_TICKER,
  EDUCATION,
  EXPERIENCE,
  OPEN_SOURCE_AND_HACKATHONS,
  PROFILE,
  ProjectItem,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { BootPreloader } from "./BootPreloader";
import { CommandPalette } from "./CommandPalette";
import { HeroTerminal } from "./HeroTerminal";
import { ProjectsSection } from "./ProjectsSection";
import { ProjectModal } from "./ProjectModal";
import { MagneticButton } from "./MagneticButton";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PortfolioPage() {
  const { scrollToSection } = useSmoothScroll();
  const rootRef = useRef<HTMLDivElement>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.from(".hero-line", {
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-fade", {
        y: 12,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray<HTMLElement>(".chapter-reveal").forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    },
    { scope: rootRef }
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div
      id="top"
      ref={rootRef}
      className="min-h-[100dvh] w-full overflow-x-clip bg-[#101113] text-[#F2F0EC]"
    >
      <BootPreloader />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <CommandPalette
        open={paletteOpen}
        onOpen={() => setPaletteOpen(true)}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <main id="main-content" className="min-w-0">
        {/* CHAPTER I: MONUMENTAL OBSIDIAN HERO */}
        <section
          aria-label="Introduction"
          className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20"
        >
          <div className="hero-fade inline-flex max-w-full flex-wrap items-center gap-2 border border-[#2C2F36] bg-[#181A1D] px-3 py-1 font-mono-tabular text-xs text-[#9C9A95] sm:text-[13px]">
            <span className="inline-block h-2 w-2 shrink-0 bg-[#F59E0B]" />
            <span>NEW DELHI · B.TECH CSE &apos;27 · OPEN TO BACKEND &amp; AI ROLES</span>
          </div>

          <div className="mt-7 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <h1 className="font-display text-[clamp(3.1rem,7vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#F2F0EC]">
                <span className="hero-line block">{PROFILE.name}</span>
                <span className="hero-line font-serif-editorial mt-1 block text-[clamp(2.2rem,4.6vw,3.9rem)] font-normal italic leading-[1.05] tracking-normal text-[#F59E0B]">
                  Backend Systems &amp; AI Agents
                </span>
              </h1>

              <p className="hero-fade font-mono-tabular mt-6 text-sm font-medium leading-relaxed text-[#F2F0EC] sm:text-[15px]">
                {PROFILE.roleTagline}
              </p>

              <p className="hero-fade mt-4 max-w-[58ch] text-base leading-relaxed text-[#9C9A95] sm:text-[17px]">
                {PROFILE.summary}
              </p>

              <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex min-h-11 items-center gap-2 border border-[#F59E0B] bg-[#F59E0B] px-5 py-2.5 font-mono-tabular text-[13px] font-semibold text-[#101113] transition-colors duration-150 hover:bg-[#F2F0EC] hover:border-[#F2F0EC] active:scale-[0.98]"
                >
                  <span>View Projects</span>
                  <span aria-hidden="true">↓</span>
                </MagneticButton>

                <MagneticButton
                  href={PROFILE.resumePath}
                  download="Ghanshyam_Jha_Resume.pdf"
                  className="inline-flex min-h-11 items-center gap-2 border border-[#F2F0EC] bg-[#181A1D] px-5 py-2.5 font-mono-tabular text-[13px] font-semibold text-[#F2F0EC] transition-colors duration-150 hover:bg-[#F2F0EC] hover:text-[#101113] active:scale-[0.98]"
                >
                  <span>Resume.pdf</span>
                  <span aria-hidden="true">↓</span>
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex min-h-11 items-center gap-2 border border-[#2C2F36] bg-transparent px-5 py-2.5 font-mono-tabular text-[13px] font-semibold text-[#9C9A95] transition-colors duration-150 hover:border-[#F2F0EC] hover:text-[#F2F0EC] active:scale-[0.98]"
                >
                  <span>Contact</span>
                  <span aria-hidden="true">→</span>
                </MagneticButton>
              </div>

              <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#2C2F36] pt-5 font-mono-tabular text-[13px] text-[#9C9A95]">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#2C2F36] underline-offset-4 transition-colors hover:text-[#F59E0B] hover:decoration-[#F59E0B]"
                >
                  github.com/{PROFILE.handle} ↗
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#2C2F36] underline-offset-4 transition-colors hover:text-[#F59E0B] hover:decoration-[#F59E0B]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.links.dev}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#2C2F36] underline-offset-4 transition-colors hover:text-[#F59E0B] hover:decoration-[#F59E0B]"
                >
                  DEV (@ghanshyam_jha) ↗
                </a>
              </div>
            </div>

            <div className="hero-fade flex min-w-0 flex-col gap-4 lg:col-span-6">
              <div className="flex min-h-[116px] items-stretch border border-[#2C2F36] bg-[#181A1D] sm:min-h-[132px]">
                <div className="relative w-28 shrink-0 overflow-hidden border-r border-[#2C2F36] bg-[#101113] sm:w-32">
                  <Image
                    src="/images/ghanshyam-portrait.jpg"
                    alt="Portrait of Ghanshyam Jha"
                    width={256}
                    height={256}
                    priority
                    className="h-full w-full origin-[50%_62%] scale-[1.28] object-cover object-[50%_52%] grayscale contrast-[1.08]"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#2C2F36] pb-2 font-mono-tabular text-xs">
                    <span className="inline-flex items-center gap-1.5 truncate font-semibold uppercase tracking-wider text-[#F2F0EC]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 shrink-0 bg-[#F59E0B]"
                      />
                      {PROFILE.handle}
                    </span>
                    <span className="shrink-0 text-[#4ADE80]">[ACTIVE]</span>
                  </div>

                  <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2 font-mono-tabular text-xs sm:gap-x-4 sm:text-[13px]">
                    <div className="min-w-0">
                      <dt className="text-[11px] uppercase tracking-wider text-[#9C9A95]">
                        Core Stack
                      </dt>
                      <dd className="truncate font-medium text-[#F2F0EC]">
                        Go · Python · FastAPI
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] uppercase tracking-wider text-[#9C9A95]">
                        AI Systems
                      </dt>
                      <dd className="truncate font-medium text-[#F2F0EC]">
                        LangGraph · Gemini
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] uppercase tracking-wider text-[#9C9A95]">
                        MyUnione
                      </dt>
                      <dd className="truncate font-medium text-[#F59E0B]">
                        20%+ Latency Cut
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] uppercase tracking-wider text-[#9C9A95]">
                        Degree
                      </dt>
                      <dd className="truncate font-medium text-[#F2F0EC]">
                        B.Tech CSE &apos;27
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <HeroTerminal />
            </div>
          </div>
        </section>

        {/* KINETIC CAPABILITIES TAPE */}
        <div
          aria-label="Core Technologies"
          className="marquee-wrap overflow-hidden border-y border-[#2C2F36] bg-[#181A1D] py-3.5"
        >
          <div className="marquee-track font-mono-tabular text-xs uppercase tracking-widest text-[#9C9A95]">
            {[...CAPABILITY_TICKER, ...CAPABILITY_TICKER].map((item, idx) => (
              <span key={idx} className="inline-flex items-center">
                <span className="px-5 text-[#F2F0EC]">{item}</span>
                <span aria-hidden="true" className="text-[#F59E0B]">
                  /
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* CHAPTER II: ARCHIVAL PAPER — 01 ABOUT & 02 SKILLS */}
        <div className="bg-[#F5F3EE] text-[#141413]">
          {/* 01 / ABOUT */}
          <section
            id="about"
            aria-labelledby="about-heading"
            className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28"
          >
            <div className="chapter-reveal">
              <div className="border-b border-[#141413] pb-6">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                  01 / Profile
                </p>
                <h2
                  id="about-heading"
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141413] sm:text-5xl"
                >
                  Engineering Proof Over Buzzwords
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 text-base leading-relaxed text-[#3E3C37] sm:text-[17px] lg:col-span-7">
                  <p className="font-display text-xl font-semibold leading-snug text-[#141413] sm:text-2xl">
                    B.Tech CSE undergraduate in New Delhi shipping Go CLI tools, REST APIs, and multi-agent Python services.
                  </p>
                  <p>
                    At <strong className="font-semibold text-[#141413]">MyUnione</strong> (Remote, Jan–Mar 2026), I worked as a Backend Developer &amp; QA Tester—building production APIs and microservices, writing unit/integration tests, and cutting API response times by{" "}
                    <strong className="font-semibold text-[#B45309]">over 20%</strong> by fixing slow database queries, refactoring code, and adding caching.
                  </p>
                  <p>
                    In open source and independent engineering, I shipped three Go CLI tools on my resume (<span className="font-medium text-[#141413]">Sentinel</span>, <span className="font-medium text-[#141413]">Music-Cli</span>, <span className="font-medium text-[#141413]">DevTool CLI</span>) alongside systems-level Go repositories like <span className="font-medium text-[#141413]">GitLite</span> (30 test suites), built the <span className="font-medium text-[#141413]">Nexus AI</span> multi-agent platform, merged 6 PRs in Hacktoberfest 2025, and shipped five local-AI projects for Hacktoberfest 2026 on DEV.
                  </p>
                </div>

                <div className="grid min-w-0 grid-cols-2 border border-[#141413] bg-[#EAE6DD] lg:col-span-5">
                  {[
                    {
                      value: "20%+",
                      label: "API Latency Cut",
                      note: "MyUnione query & cache fixes",
                    },
                    {
                      value: "3+",
                      label: "Go CLI Tools",
                      note: "Sentinel, Music-Cli, DevTool CLI",
                    },
                    {
                      value: "6 PRs",
                      label: "Merged Open Source",
                      note: "56 public repos · 82 stars",
                    },
                    {
                      value: "5",
                      label: "Local-AI Builds",
                      note: "Hacktoberfest 2026 · 6/6 badges",
                    },
                  ].map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={`min-w-0 flex flex-col justify-between p-5 ${
                        idx % 2 === 1 ? "border-l border-[#D0CBC0]" : ""
                      } ${idx >= 2 ? "border-t border-[#D0CBC0]" : ""}`}
                    >
                      <span className="font-display text-3xl font-extrabold tracking-tight text-[#B45309] sm:text-4xl">
                        {stat.value}
                      </span>
                      <div className="mt-4">
                        <p className="text-[15px] font-semibold text-[#141413]">
                          {stat.label}
                        </p>
                        <p className="mt-0.5 font-mono-tabular text-xs text-[#57534E]">
                          {stat.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 02 / SKILLS */}
          <section
            id="skills"
            aria-labelledby="skills-heading"
            className="mx-auto max-w-6xl border-t border-[#D0CBC0] px-4 py-20 sm:px-6 md:py-28"
          >
            <div className="chapter-reveal">
              <div className="border-b border-[#141413] pb-6">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                  02 / Technical Stack
                </p>
                <h2
                  id="skills-heading"
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141413] sm:text-5xl"
                >
                  Capabilities &amp; Tooling
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-1 border border-[#141413] bg-[#F5F3EE] md:grid-cols-2">
                {SKILL_GROUPS.map((group, idx) => (
                  <div
                    key={group.id}
                    className={`min-w-0 p-6 ${
                      idx % 2 === 1 ? "md:border-l md:border-[#D0CBC0]" : ""
                    } ${idx >= 2 ? "border-t border-[#D0CBC0]" : ""} ${
                      idx === 1 ? "border-t border-[#D0CBC0] md:border-t-0" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D0CBC0] pb-3">
                      <h3 className="font-display text-lg font-bold text-[#141413]">
                        <span className="font-mono-tabular mr-2 text-[13px] text-[#B45309]">
                          [{group.index}]
                        </span>
                        {group.label}
                      </h3>
                      <span className="font-mono-tabular text-xs text-[#57534E]">
                        {group.command}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="border border-[#D0CBC0] bg-[#EAE6DD] px-2.5 py-1 font-mono-tabular text-[13px] text-[#141413] transition-colors duration-150 hover:border-[#141413]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* CHAPTER III: OBSIDIAN — 03 PROJECTS */}
        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* CHAPTER IV: ARCHIVAL PAPER — 04 EXPERIENCE, 05 OSS, 06 EDUCATION */}
        <div className="bg-[#F5F3EE] text-[#141413]">
          {/* 04 / EXPERIENCE */}
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28"
          >
            <div className="chapter-reveal">
              <div className="border-b border-[#141413] pb-6">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                  04 / Work Experience
                </p>
                <h2
                  id="experience-heading"
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141413] sm:text-5xl"
                >
                  Production Engineering &amp; QA
                </h2>
              </div>

              <div className="mt-8 border border-[#141413] bg-[#EAE6DD]">
                {EXPERIENCE.map((exp) => (
                  <article
                    key={exp.company}
                    className="grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div className="flex flex-col justify-between border-b border-[#D0CBC0] bg-[#141413] p-6 text-[#F2F0EC] sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:border-[#2C2F36]">
                      <div>
                        <span className="font-mono-tabular text-[13px] uppercase tracking-wider text-[#F59E0B]">
                          {exp.period} · {exp.mode}
                        </span>
                        <h3 className="font-display mt-2 text-2xl font-bold text-[#F2F0EC]">
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-[15px] text-[#9C9A95]">
                          {exp.role}
                        </p>
                      </div>

                      <div className="mt-8 border-t border-[#2C2F36] pt-5">
                        <span className="font-display text-4xl font-extrabold text-[#F59E0B]">
                          {exp.impact}
                        </span>
                        <p className="font-mono-tabular mt-1 text-[13px] text-[#F2F0EC]">
                          {exp.impactLabel}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 lg:col-span-8">
                      <ul className="space-y-3.5">
                        {exp.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-[15px] leading-relaxed text-[#3E3C37] sm:text-[17px]"
                          >
                            <span
                              aria-hidden="true"
                              className="font-mono-tabular font-semibold text-[#B45309]"
                            >
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 05 / OPEN SOURCE & HACKATHONS */}
          <section
            id="oss"
            aria-labelledby="oss-heading"
            className="mx-auto max-w-6xl border-t border-[#D0CBC0] px-4 py-20 sm:px-6 md:py-28"
          >
            <div className="chapter-reveal">
              <div className="border-b border-[#141413] pb-6">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                  05 / Community &amp; Sprints
                </p>
                <h2
                  id="oss-heading"
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141413] sm:text-5xl"
                >
                  Open Source &amp; Hackathons
                </h2>
              </div>

              <div className="mt-8 divide-y divide-[#D0CBC0] border border-[#141413] bg-[#F5F3EE]">
                {OPEN_SOURCE_AND_HACKATHONS.map((item) => (
                  <article
                    key={item.title}
                    className="grid grid-cols-1 gap-4 p-6 transition-colors duration-150 hover:bg-[#EAE6DD]/60 lg:grid-cols-12"
                  >
                    <div className="min-w-0 lg:col-span-4">
                      <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-[13px]">
                        <span className="font-semibold text-[#B45309]">
                          [{item.index}]
                        </span>
                        <span className="text-[#57534E]">{item.period}</span>
                        <span className="text-[#D0CBC0]">/</span>
                        <span className="text-[#3E3C37]">{item.category}</span>
                      </div>
                      <h3 className="font-display mt-2 text-xl font-bold text-[#141413]">
                        {item.title}
                      </h3>
                      <p className="font-mono-tabular mt-1 text-[13px] font-medium text-[#B45309]">
                        {item.highlight}
                      </p>
                    </div>

                    <div className="min-w-0 lg:col-span-8">
                      <p className="text-[15px] leading-relaxed text-[#3E3C37] sm:text-base">
                        {item.details}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#D0CBC0] bg-[#EAE6DD] px-2.5 py-0.5 font-mono-tabular text-xs text-[#141413]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 06 / EDUCATION */}
          <section
            id="education"
            aria-labelledby="education-heading"
            className="mx-auto max-w-6xl border-t border-[#D0CBC0] px-4 py-20 sm:px-6 md:py-28"
          >
            <div className="chapter-reveal">
              <div className="border-b border-[#141413] pb-6">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                  06 / Academic Foundation
                </p>
                <h2
                  id="education-heading"
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-[#141413] sm:text-5xl"
                >
                  Education &amp; Languages
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-1 border border-[#141413] bg-[#F5F3EE] lg:grid-cols-12">
                <div className="min-w-0 p-6 sm:p-8 lg:col-span-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-tabular text-[13px] font-semibold uppercase tracking-wider text-[#B45309]">
                        Bachelor of Technology
                      </span>
                      <h3 className="font-display mt-2 text-2xl font-bold text-[#141413]">
                        {EDUCATION.degree}
                      </h3>
                      <p className="mt-1 text-base text-[#3E3C37]">
                        {EDUCATION.institution}
                      </p>
                      <p className="mt-2 font-mono-tabular text-[13px] font-semibold text-[#B45309]">
                        CGPA: {EDUCATION.cgpa}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-[13px] font-semibold text-[#141413]">
                      {EDUCATION.period}
                    </span>
                  </div>

                  <div className="mt-6 border-t border-[#D0CBC0] pt-5">
                    <p className="font-mono-tabular text-[13px] uppercase tracking-wider text-[#57534E]">
                      Coursework
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {EDUCATION.coursework.map((course) => (
                        <span
                          key={course}
                          className="border border-[#D0CBC0] bg-[#EAE6DD] px-3 py-1.5 font-mono-tabular text-[13px] text-[#141413]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="min-w-0 flex flex-col justify-between border-t border-[#D0CBC0] bg-[#EAE6DD] p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
                  <div>
                    <p className="font-mono-tabular text-[13px] uppercase tracking-wider text-[#57534E]">
                      Languages
                    </p>
                    <div className="mt-4 divide-y divide-[#D0CBC0] border border-[#D0CBC0] bg-[#F5F3EE]">
                      {EDUCATION.languages.map((lang) => (
                        <div
                          key={lang.name}
                          className="flex items-center justify-between px-4 py-3"
                        >
                          <span className="text-base font-medium text-[#141413]">
                            {lang.name}
                          </span>
                          <span className="font-mono-tabular text-[13px] font-semibold text-[#B45309]">
                            {lang.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-6 font-mono-tabular text-[13px] text-[#3E3C37]">
                    Based in {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* CHAPTER V: OBSIDIAN FINALE — 07 CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="bg-[#101113] text-[#F2F0EC]"
        >
          <div className="mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 md:pb-32 md:pt-28">
            <div className="grid grid-cols-1 gap-10 border border-[#2C2F36] bg-[#181A1D] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                  07 / Contact
                </p>
                <h2
                  id="contact-heading"
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F2F0EC] sm:text-5xl"
                >
                  Let&apos;s build fast APIs{" "}
                  <span className="font-serif-editorial font-normal italic text-[#F59E0B]">
                    &amp; reliable agents.
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9C9A95] sm:text-[17px]">
                  Targeting Backend Developer, Go Developer, Python Developer, and AI/Agent Engineer internships and entry-level roles. Email and social channels below (phone number omitted from public page).
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-11 items-center gap-2 border border-[#F59E0B] bg-[#F59E0B] px-5 py-2.5 font-mono-tabular text-[13px] font-semibold text-[#101113] transition-colors duration-150 hover:bg-[#F2F0EC] hover:border-[#F2F0EC] active:scale-[0.98]"
                  >
                    <span>{PROFILE.email}</span>
                    <span aria-hidden="true">↗</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex min-h-11 items-center gap-2 border border-[#2C2F36] bg-[#101113] px-4 py-2.5 font-mono-tabular text-[13px] text-[#F2F0EC] transition-colors duration-150 hover:border-[#F59E0B] active:scale-[0.98]"
                  >
                    {copiedEmail ? "Copied to clipboard" : "Copy Email"}
                  </button>

                  <a
                    href={PROFILE.resumePath}
                    download="Ghanshyam_Jha_Resume.pdf"
                    className="inline-flex min-h-11 items-center gap-2 border border-[#2C2F36] bg-transparent px-4 py-2.5 font-mono-tabular text-[13px] text-[#F2F0EC] transition-colors duration-150 hover:border-[#F2F0EC] active:scale-[0.98]"
                  >
                    <span>Resume.pdf ↓</span>
                  </a>
                </div>
              </div>

              <div className="min-w-0 divide-y divide-[#2C2F36] border border-[#2C2F36] bg-[#101113] lg:col-span-5">
                {[
                  {
                    label: "GitHub",
                    value: `github.com/${PROFILE.handle}`,
                    href: PROFILE.links.github,
                  },
                  {
                    label: "LinkedIn",
                    value: "in/ghanshyam-jha-b96773a2",
                    href: PROFILE.links.linkedin,
                  },
                  {
                    label: "DEV Community",
                    value: "dev.to/ghanshyam_jha",
                    href: PROFILE.links.dev,
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between px-5 py-4 transition-colors duration-150 hover:bg-[#181A1D]"
                  >
                    <div className="min-w-0">
                      <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#9C9A95]">
                        {social.label}
                      </p>
                      <p className="mt-0.5 truncate font-mono-tabular text-sm text-[#F2F0EC] group-hover:text-[#F59E0B]">
                        {social.value}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-mono-tabular text-sm text-[#9C9A95] group-hover:text-[#F59E0B]"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#2C2F36] bg-[#101113] py-8 text-[#9C9A95]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p className="font-mono-tabular text-xs">
            Ghanshyam Jha &middot; New Delhi, India
          </p>
          <p className="font-mono-tabular text-xs">
            Next.js + TypeScript + GSAP + Lenis &middot; Press{" "}
            <kbd className="border border-[#2C2F36] bg-[#181A1D] px-1.5 py-0.5 text-[10px] text-[#F2F0EC]">
              Ctrl+K
            </kbd>{" "}
            for quick navigation
          </p>
        </div>
      </footer>
    </div>
  );
}
