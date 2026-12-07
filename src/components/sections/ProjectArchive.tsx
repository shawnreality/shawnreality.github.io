import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { domainFilters, projects, type Project, type ProjectDomain } from "@/data";

interface ProjectArchiveProps {
  onSelectProject: (project: Project) => void;
  highlightedIds?: string[] | null;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectArchive({
  onSelectProject,
  highlightedIds,
}: ProjectArchiveProps) {
  const [activeDomain, setActiveDomain] = useState<"all" | ProjectDomain>("all");
  const [previewProject, setPreviewProject] = useState<Project>(projects[5] ?? projects[0]);

  const filteredProjects = useMemo(() => {
    if (activeDomain === "all") return projects;
    return projects.filter((p) => p.domain === activeDomain);
  }, [activeDomain]);

  const currentPreview = useMemo(() => {
    if (filteredProjects.some((p) => p.id === previewProject.id)) {
      return previewProject;
    }
    return filteredProjects[0] ?? projects[0];
  }, [filteredProjects, previewProject]);

  return (
    <section id="archive" className="py-20 sm:py-28 border-b border-rule bg-surface-1/40">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Domain Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-rule">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-mono-spec uppercase tracking-[0.16em] text-ink-2 mb-3">
              <span className="text-signal">02</span>
              <span>Complete Exhibition Ledger</span>
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.7rem)] leading-[1.08] font-medium text-ink-0">
              All {projects.length} works &amp; prototypes.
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
                  className={`px-3.5 py-2 text-[11px] font-mono-spec uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--ink-0)] text-[var(--surface-0)] border-[var(--ink-0)]"
                      : "bg-surface-elevated text-ink-2 border-rule hover:text-ink-0 hover:border-rule-strong"
                  }`}
                >
                  {filter.label}
                  <span className={`ml-1.5 ${active ? "opacity-75" : "text-ink-3"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Ledger + Sticky Editorial Preview Plate */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Typographic Ledger Rows */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="hidden sm:grid grid-cols-12 gap-3 pb-3 border-b border-rule text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2">
              <div className="col-span-1">No.</div>
              <div className="col-span-5">Project</div>
              <div className="col-span-3">Domain</div>
              <div className="col-span-2">Year</div>
              <div className="col-span-1 text-right">Open</div>
            </div>

            <div className="divide-y divide-[var(--rule-subtle)]">
              {filteredProjects.map((project) => {
                const isPreviewed = currentPreview.id === project.id;
                const isHighlighted = highlightedIds?.includes(project.id);

                return (
                  <button
                    key={project.id}
                    type="button"
                    id={`archive-row-${project.id}`}
                    onMouseEnter={() => setPreviewProject(project)}
                    onFocus={() => setPreviewProject(project)}
                    onClick={() => onSelectProject(project)}
                    className={`w-full text-left py-4 sm:py-5 px-2 -mx-2 grid grid-cols-12 gap-3 items-center transition-colors duration-200 cursor-pointer group ${
                      isPreviewed ? "bg-surface-elevated/90" : "hover:bg-surface-elevated/60"
                    } ${isHighlighted ? "ring-1 ring-[var(--signal)]/40" : ""}`}
                  >
                    <div className="col-span-2 sm:col-span-1 font-mono-spec text-xs text-ink-2 group-hover:text-signal transition-colors">
                      {project.index}
                    </div>

                    <div className="col-span-8 sm:col-span-5 min-w-0">
                      <div className="font-display text-base sm:text-[17px] font-medium text-ink-0 group-hover:text-signal transition-colors truncate">
                        {project.title}
                      </div>
                      <div className="text-xs text-ink-2 truncate mt-0.5">
                        {project.partner}
                      </div>
                    </div>

                    <div className="hidden sm:block sm:col-span-3">
                      <span className="inline-block text-[11px] font-mono-spec uppercase tracking-[0.1em] text-ink-1">
                        {project.domainLabel}
                      </span>
                    </div>

                    <div className="hidden sm:block sm:col-span-2 font-mono-spec text-xs text-ink-2">
                      {project.year}
                    </div>

                    <div className="col-span-2 sm:col-span-1 flex justify-end">
                      <ArrowUpRight className="h-4 w-4 text-ink-3 group-hover:text-signal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sticky Editorial Preview Plate (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="exhibition-plate p-4">
              <div className="flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2 pb-3 mb-3 border-b border-rule">
                <span>PREVIEW PLATE</span>
                <span className="text-signal">{currentPreview.index} / {projects.length}</span>
              </div>

              <div
                onClick={() => onSelectProject(currentPreview)}
                className="relative aspect-[16/10] overflow-hidden bg-surface-2 border border-rule cursor-pointer group"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentPreview.id}
                    src={currentPreview.image}
                    alt={currentPreview.title}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-4">
                <h3 className="font-display text-lg font-medium text-ink-0">
                  {currentPreview.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-1">
                  {currentPreview.tagline}
                </p>

                <div className="mt-3 pt-3 border-t border-rule flex flex-wrap gap-1.5">
                  {currentPreview.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-mono-spec text-ink-2 bg-surface-1 border border-rule"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(currentPreview)}
                  className="mt-4 w-full py-2.5 px-4 flex items-center justify-between text-[11px] font-mono-spec uppercase tracking-[0.14em] bg-[var(--ink-0)] text-[var(--surface-0)] hover:bg-[var(--signal)] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                >
                  <span>Read Case Study</span>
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
