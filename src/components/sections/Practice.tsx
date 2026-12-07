import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, GraduationCap } from "lucide-react";
import {
  capabilityPillars,
  educationEntries,
  experienceTimeline,
  identity,
  projects,
  type Project,
} from "@/data";

interface PracticeProps {
  onSelectProject: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Practice({ onSelectProject }: PracticeProps) {
  const [expandedRoleId, setExpandedRoleId] = useState<string>(experienceTimeline[0].id);
  const [activePillarId, setActivePillarId] = useState<string>(capabilityPillars[0].id);

  const activePillar =
    capabilityPillars.find((p) => p.id === activePillarId) ?? capabilityPillars[0];

  const getProjectById = (id: string) => projects.find((p) => p.id === id);

  return (
    <section id="practice" className="py-20 sm:py-28 lg:py-32 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 border-b border-rule items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-mono-spec uppercase tracking-[0.16em] text-ink-2 mb-4">
              <span className="text-signal">03</span>
              <span>Practice, Track Record &amp; Craft</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.06] font-medium text-ink-0">
              Connecting human mental models with{" "}
              <em className="font-editorial italic font-normal text-ink-1">
                software &amp; embodied machines.
              </em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-ink-2 max-w-md lg:ml-auto">
              From graduate research in vision-driven haptics to production XR architectures
              and agile cross-functional leadership.
            </p>
          </div>
        </div>

        {/* PART A: Interdisciplinary Bio + Calibrated Portrait */}
        <div className="py-14 sm:py-18 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-b border-rule">
          <div className="lg:col-span-5">
            <div className="instrument-frame p-3 bg-surface-elevated">
              <div className="aspect-[4/4] overflow-hidden bg-surface-2">
                <img
                  src={identity.aboutPortrait}
                  alt="Shawn Gao testing spatial hand interaction with Apple Vision Pro"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.13em] text-ink-2">
                <span>FIG. 01 — SHAWN GAO</span>
                <span>SPATIAL HCI PROTOTYPING</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-5 text-[15.5px] sm:text-[16.5px] leading-[1.75] text-ink-1 max-w-[62ch]">
              {identity.aboutNarrative.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Education Monograph Strip */}
            <div className="pt-8 border-t border-rule">
              <div className="flex items-center gap-2 text-[11px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-5">
                <GraduationCap className="h-3.5 w-3.5 text-signal" />
                <span>Academic Foundation</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {educationEntries.map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-5 border border-rule bg-surface-elevated/70 flex flex-col gap-1.5"
                  >
                    <span className="text-[10px] font-mono-spec uppercase tracking-[0.14em] text-signal">
                      {edu.period}
                    </span>
                    <h3 className="font-display text-base font-medium text-ink-0">
                      {edu.degree}
                    </h3>
                    <p className="text-xs font-medium text-ink-1">{edu.institution}</p>
                    <p className="text-xs leading-relaxed text-ink-2 mt-1">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PART B: Verified Industry & Teaching Chronology */}
        <div className="py-14 sm:py-18 border-b border-rule">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="block text-[11px] font-mono-spec uppercase tracking-[0.15em] text-signal mb-2">
                Industry &amp; Teaching Record
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-ink-0">
                Production engineering &amp; mentorship.
              </h3>
            </div>
            <a
              href={identity.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial text-xs font-mono-spec uppercase tracking-[0.14em] text-ink-1 hover:text-signal"
            >
              Full Resume PDF
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[var(--rule-subtle)] border-t border-b border-rule">
            {experienceTimeline.map((item) => {
              const isOpen = expandedRoleId === item.id;
              return (
                <div key={item.id} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedRoleId(isOpen ? "" : item.id)}
                    className="w-full py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center text-left group cursor-pointer"
                  >
                    <div className="md:col-span-3 font-mono-spec text-xs text-ink-2">
                      {item.period}
                    </div>
                    <div className="md:col-span-4">
                      <div className="font-display text-lg font-medium text-ink-0 group-hover:text-signal transition-colors">
                        {item.role}
                      </div>
                      <div className="text-xs text-ink-2 mt-0.5">{item.type}</div>
                    </div>
                    <div className="md:col-span-4 text-sm text-ink-1">
                      {item.organization}
                      <span className="text-ink-3"> · {item.location}</span>
                    </div>
                    <div className="md:col-span-1 flex md:justify-end">
                      <ChevronDown
                        className={`h-4 w-4 text-ink-2 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-signal" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pt-1 md:pl-[25%] pr-4 space-y-4">
                          <p className="text-sm leading-relaxed text-ink-1 max-w-[64ch]">
                            {item.summary}
                          </p>
                          <ul className="space-y-2 max-w-[64ch]">
                            {item.highlights.map((h, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-2"
                              >
                                <span className="mt-2 h-1 w-1 rounded-full bg-signal shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          {item.relatedProjectIds.length > 0 && (
                            <div className="pt-2 flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-3 mr-1">
                                Related Work:
                              </span>
                              {item.relatedProjectIds.map((pid) => {
                                const proj = getProjectById(pid);
                                if (!proj) return null;
                                return (
                                  <button
                                    key={pid}
                                    type="button"
                                    onClick={() => onSelectProject(proj)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono-spec text-ink-0 bg-surface-1 hover:bg-[var(--signal)] hover:text-[#FAF8F3] border border-rule transition-colors cursor-pointer"
                                  >
                                    <span>{proj.title}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* PART C: Interactive Capability × Project Matrix */}
        <div className="pt-14 sm:pt-18">
          <div className="mb-8">
            <span className="block text-[11px] font-mono-spec uppercase tracking-[0.15em] text-signal mb-2">
              Capability Matrix
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-ink-0">
              Select a discipline to inspect demonstrated works.
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* 4 Discipline Selectors */}
            <div className="lg:col-span-5 flex flex-col gap-2" role="tablist" aria-label="Capability domains">
              {capabilityPillars.map((pillar) => {
                const active = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`w-full text-left p-4 sm:p-5 border transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-surface-elevated border-[var(--signal)]"
                        : "bg-surface-1/40 border-rule hover:border-rule-strong hover:bg-surface-elevated/60"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.14em] mb-1.5">
                      <span className={active ? "text-signal" : "text-ink-2"}>
                        {pillar.index}
                      </span>
                      <span className="text-ink-3">
                        {pillar.projectIds.length} PROJECTS
                      </span>
                    </div>
                    <div className="font-display text-base sm:text-[17px] font-medium text-ink-0">
                      {pillar.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Discipline Detail & Linked Projects */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="h-full p-6 sm:p-8 border border-rule bg-surface-elevated flex flex-col justify-between gap-7"
                >
                  <div>
                    <div className="text-[10px] font-mono-spec uppercase tracking-[0.15em] text-signal mb-2">
                      DISCIPLINE {activePillar.index}
                    </div>
                    <h4 className="font-display text-2xl font-medium text-ink-0">
                      {activePillar.title}
                    </h4>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-1">
                      {activePillar.summary}
                    </p>

                    <div className="mt-6">
                      <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-2.5">
                        Core Stack &amp; Instruments
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activePillar.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1.5 text-xs font-mono-spec text-ink-0 bg-surface-1 border border-rule"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-rule">
                    <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-3">
                      Evidenced In Portfolio ({activePillar.projectIds.length})
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activePillar.projectIds.map((pid) => {
                        const proj = getProjectById(pid);
                        if (!proj) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => onSelectProject(proj)}
                            className="group p-3 border border-rule hover:border-[var(--signal)] bg-surface-0/70 hover:bg-surface-0 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <span className="block text-[10px] font-mono-spec text-ink-3 group-hover:text-signal">
                                {proj.index} · {proj.year}
                              </span>
                              <span className="block text-sm font-medium text-ink-0 truncate">
                                {proj.title}
                              </span>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 text-ink-3 group-hover:text-signal shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
