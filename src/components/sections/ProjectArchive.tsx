import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { type Project, type ProjectDomain } from "@/data";
import { getPortfolioContent } from "@/data/zh";
import { useLanguage } from "@/components/language-provider";

interface ProjectArchiveProps {
  onSelectProject: (project: Project) => void;
  highlightedIds?: string[] | null;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectArchive({
  onSelectProject,
  highlightedIds,
}: ProjectArchiveProps) {
  const { lang } = useLanguage();
  const { projects, domainFilters, copy } = getPortfolioContent(lang);

  const [activeDomain, setActiveDomain] = useState<"all" | ProjectDomain>("all");
  const [previewProjectId, setPreviewProjectId] = useState<string>(projects[5]?.id ?? projects[0].id);

  const filteredProjects =
    activeDomain === "all"
      ? projects
      : projects.filter((p) => p.domain === activeDomain);

  const currentPreview =
    filteredProjects.find((p) => p.id === previewProjectId) ??
    filteredProjects[0] ??
    projects[0];

  return (
    <section id="archive" className="py-20 sm:py-28 border-b border-rule bg-surface-1/30">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Header & Domain Filters */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.48, ease: EASE }}
          className="relative flex flex-col lg:flex-row lg:items-baseline justify-between gap-6 pb-8"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-pixel-grid text-xl text-signal">02</span>
            <h2 className="type-section text-3xl sm:text-4xl text-ink-0">
              {copy.archive.headingPrefix} {projects.length} {copy.archive.headingSuffix}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1.5"
          >
            {domainFilters.map((filter) => {
              const count =
                filter.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.domain === filter.id).length;
              const active = activeDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDomain(filter.id)}
                  className={`relative px-3 py-1.5 text-[11px] font-mono-spec border transition-colors cursor-pointer ${
                    active
                      ? "text-surface-0 border-ink-0"
                      : "bg-surface-elevated text-ink-2 border-rule hover:text-ink-0 hover:border-rule-strong"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="archive-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-ink-0 -z-0"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                  <span className={`relative z-10 ml-1.5 ${active ? "opacity-75" : "text-ink-3"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE }}
            aria-hidden="true"
            className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--rule-subtle)] origin-left"
          />
        </motion.div>

        {/* Split Ledger + Minimal Preview Plate */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 xl:col-span-8 divide-y divide-[var(--rule-subtle)]">
            {filteredProjects.map((project) => {
              const isPreviewed = currentPreview.id === project.id;
              const isHighlighted = highlightedIds?.includes(project.id);

              return (
                <button
                  key={project.id}
                  type="button"
                  id={`archive-row-${project.id}`}
                  onMouseEnter={() => setPreviewProjectId(project.id)}
                  onFocus={() => setPreviewProjectId(project.id)}
                  onClick={() => onSelectProject(project)}
                  className={`w-full text-left py-4 px-2.5 -mx-2.5 grid grid-cols-12 gap-3 items-center transition-colors duration-150 cursor-pointer group ${
                    isPreviewed ? "bg-surface-elevated" : "hover:bg-surface-elevated/60"
                  } ${isHighlighted ? "ring-1 ring-[var(--signal)]/40" : ""}`}
                >
                  <div className="col-span-2 sm:col-span-1 font-pixel-grid text-sm flex items-center gap-1.5 text-ink-2 group-hover:text-signal transition-colors">
                    <span
                      className={`h-1.5 w-1.5 transition-all duration-200 ${
                        isPreviewed ? "bg-signal scale-100" : "bg-transparent scale-0"
                      }`}
                    />
                    <span className={isPreviewed ? "text-signal" : ""}>{project.index}</span>
                  </div>

                  <div className="col-span-8 sm:col-span-8 min-w-0">
                    <span className="type-body text-[15.5px] sm:text-[16.5px] text-ink-0 group-hover:text-signal group-hover:translate-x-1 transition-all duration-200 truncate block">
                      {project.title}
                    </span>
                  </div>

                  <div className="hidden sm:block sm:col-span-2 font-mono-spec text-xs text-ink-2 text-right">
                    {project.year}
                  </div>

                  <div className="col-span-2 sm:col-span-1 flex justify-end">
                    <ArrowUpRight className="h-4 w-4 text-ink-3 group-hover:text-signal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Minimal Sticky Preview Plate */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="exhibition-plate reg-crosshair p-3.5">
              <div className="mb-2.5 flex items-center justify-between text-[10px] font-mono-spec text-ink-3 uppercase tracking-[0.12em]">
                <span>{copy.archive.previewPlate} // {currentPreview.index}</span>
                <span>{currentPreview.year}</span>
              </div>
              <div
                onClick={() => onSelectProject(currentPreview)}
                className="relative aspect-[16/10] overflow-hidden bg-surface-2 cursor-pointer group"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentPreview.id}
                    src={currentPreview.image}
                    alt={currentPreview.title}
                    initial={{ opacity: 0, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-3.5">
                <h3 className="type-project text-lg text-ink-0">
                  {currentPreview.title}
                </h3>
                <p className="mt-1.5 type-lead text-[13px] text-ink-2">
                  {currentPreview.tagline}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectProject(currentPreview)}
                  className="mt-4 w-full py-2.5 px-4 flex items-center justify-between text-[11px] font-mono-spec uppercase bg-ink-0 text-surface-0 hover:bg-signal hover:text-[#0C0C0B] transition-colors cursor-pointer"
                >
                  <span>{copy.archive.readCaseStudy}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
