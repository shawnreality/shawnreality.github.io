import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { type Project } from "@/data";
import { getPortfolioContent } from "@/data/zh";
import { useLanguage } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";

interface PracticeProps {
  onSelectProject: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Practice({ onSelectProject }: PracticeProps) {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const {
    identity,
    projects,
    experienceTimeline,
    educationEntries,
    capabilityPillars,
    copy,
  } = getPortfolioContent(lang);

  const [expandedRoleId, setExpandedRoleId] = useState<string>(experienceTimeline[0].id);
  const [activePillarId, setActivePillarId] = useState<string>(capabilityPillars[0].id);

  const activePillar =
    capabilityPillars.find((p) => p.id === activePillarId) ?? capabilityPillars[0];

  const getProjectById = (id: string) => projects.find((p) => p.id === id);

  return (
    <section id="practice" className="py-20 sm:py-28 border-b border-rule">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Section Header with Animated Swiss Hairline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.48, ease: EASE }}
          className="relative pb-10 sm:pb-12 flex flex-wrap items-baseline justify-between gap-4"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-pixel-grid text-xl text-signal">03</span>
            <h2 className="type-section text-3xl sm:text-4xl text-ink-0">
              {copy.practice.sectionLabel}
            </h2>
          </div>
          <span className="hidden sm:inline font-mono-spec text-[10px] text-ink-3 uppercase tracking-[0.12em]">
            SEC.03 // PRACTICE &amp; RECORD
          </span>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE }}
            aria-hidden="true"
            className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--rule-subtle)] origin-left"
          />
        </motion.div>

        {/* Bio + Clean Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start border-b border-rule"
        >
          <div className="lg:col-span-4">
            <div className="instrument-frame p-2.5 bg-surface-elevated">
              <div className="aspect-square overflow-hidden bg-surface-2">
                <img
                  src={identity.aboutPortrait}
                  alt="Shawn Gao testing spatial hand interaction with Apple Vision Pro"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between gap-8">
            <div className="space-y-4 type-body text-[15px] text-ink-1 max-w-[60ch]">
              {identity.aboutNarrative.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-6">
              {educationEntries.map((edu) => (
                <div key={edu.degree} className="flex items-center gap-3.5">
                  {edu.logo ? (
                    <img
                      src={theme === "dark" ? edu.logoDark ?? edu.logo : edu.logo}
                      alt={edu.logoAlt ?? edu.institution}
                      loading="lazy"
                      decoding="async"
                      width={48}
                      height={48}
                      className="size-12 shrink-0 object-contain"
                    />
                  ) : null}
                  <div className="min-w-0 space-y-1">
                    <span className="block text-[11px] font-mono-spec text-signal">
                      {edu.period}
                    </span>
                    <h3 className="type-project text-base text-ink-0">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-ink-2">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Industry & Teaching Chronology */}
        <div className="py-12 sm:py-16 border-b border-rule">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="type-project text-2xl text-ink-0">
              {copy.practice.chronologyKicker}
            </h3>
            <a
              href={identity.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial text-xs font-mono-spec text-ink-2 hover:text-signal"
            >
              {copy.practice.fullResume}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[var(--rule-subtle)] border-t border-b border-rule">
            {experienceTimeline.map((item) => {
              const isOpen = expandedRoleId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedRoleId(isOpen ? "" : item.id)}
                    className="w-full py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center text-left group cursor-pointer"
                  >
                    <div className="md:col-span-3 font-mono-spec text-xs text-ink-2">
                      {item.period}
                    </div>
                    <div className="md:col-span-4 type-project text-base text-ink-0 group-hover:text-signal transition-colors">
                      {item.role}
                    </div>
                    <div className="md:col-span-4 text-sm text-ink-1">
                      {item.organization}
                    </div>
                    <div className="md:col-span-1 flex md:justify-end">
                      <ChevronDown
                        className={`h-4 w-4 text-ink-2 transition-transform duration-200 ${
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
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pt-1 md:pl-[25%] pr-4 space-y-3">
                          <ul className="space-y-2 max-w-[62ch]">
                            {item.highlights.map((h, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-1"
                              >
                                <span className="mt-2 h-1 w-1 bg-signal shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          {item.relatedProjectIds.length > 0 && (
                            <div className="pt-2 flex flex-wrap items-center gap-2">
                              {item.relatedProjectIds.map((pid) => {
                                const proj = getProjectById(pid);
                                if (!proj) return null;
                                return (
                                  <button
                                    key={pid}
                                    type="button"
                                    onClick={() => onSelectProject(proj)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono-spec text-ink-0 bg-surface-1 hover:bg-signal hover:text-[#0C0C0B] border border-rule transition-colors cursor-pointer"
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

        {/* Streamlined Capability × Project Matrix */}
        <div className="pt-12 sm:pt-16">
          <h3 className="font-display font-semibold text-2xl tracking-[-0.03em] text-ink-0 mb-6">
            {copy.practice.matrixKicker}
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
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
                    className={`relative w-full text-left px-4 py-3.5 border transition-colors cursor-pointer flex items-center justify-between gap-3.5 ${
                      active
                        ? "bg-surface-elevated border-signal"
                        : "bg-surface-1/40 border-rule hover:border-rule-strong"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pillar-active-bar"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-signal"
                      />
                    )}
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-pixel-grid text-base ${
                          active ? "text-signal" : "text-ink-2"
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span className="font-display font-medium text-[15px] tracking-[-0.015em] text-ink-0 truncate">
                        {pillar.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`font-mono-spec text-[9px] tracking-[0.18em] shrink-0 ${
                        active ? "text-signal" : "text-ink-3"
                      }`}
                    >
                      {active ? "●●●" : "○○○"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activePillar.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="h-full p-6 border border-rule bg-surface-elevated flex flex-col justify-between gap-6"
                >
                  <div>
                    <p className="text-[14.5px] leading-relaxed text-ink-1">
                      {activePillar.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {activePillar.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 text-[11px] font-mono-spec text-ink-0 bg-surface-1 border border-rule"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activePillar.projectIds.map((pid) => {
                      const proj = getProjectById(pid);
                      if (!proj) return null;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onSelectProject(proj)}
                          className="group px-3 py-2.5 border border-rule hover:border-signal bg-surface-0 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                        >
                          <span className="text-xs font-medium text-ink-0 truncate">
                            {proj.title}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-ink-3 group-hover:text-signal shrink-0" />
                        </button>
                      );
                    })}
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
