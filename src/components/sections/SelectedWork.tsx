import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { type Project } from "@/data";
import { getPortfolioContent, uiCopy } from "@/data/zh";
import { useLanguage } from "@/components/language-provider";

interface SelectedWorkProps {
  onSelectProject: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function MediaPlate({
  project,
  labels,
  aspectClass = "aspect-[16/10]",
}: {
  project: Project;
  labels: (typeof uiCopy)["en"]["work"];
  aspectClass?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setVideoReady(false);
      }}
      className="exhibition-plate overflow-hidden group"
    >
      <div className="px-3.5 py-2 border-b border-rule bg-surface-elevated flex items-center justify-between text-[10px] font-mono-spec text-ink-2">
        <div className="flex items-center gap-2.5">
          <span className="font-pixel-grid text-sm text-signal leading-none">{project.index}</span>
          <span className="hidden sm:inline text-ink-3 tracking-[0.12em]">
            FIG.{project.index}
          </span>
        </div>
        {(project.video || project.youtubeId) && (
          <span className="inline-flex items-center gap-1.5 text-ink-2">
            <Play className="h-2.5 w-2.5 fill-current text-signal" />
            <span>
              {project.video
                ? hovered && videoReady
                  ? labels.playingPreview
                  : labels.hoverDemo
                : labels.videoShowcase}
            </span>
          </span>
        )}
      </div>

      <div className={`relative overflow-hidden bg-surface-2 ${aspectClass}`}>
        <img
          src={project.image}
          alt={project.title}
          decoding="async"
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] ${
            hovered && videoReady ? "opacity-0" : "opacity-100"
          }`}
        />

        {project.video && hovered && (
          <video
            src={project.video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </div>
  );
}

function YumebauTriptychPlate({ project }: { project: Project }) {
  const artifacts = project.gallery ?? [
    { src: project.image, label: "01", caption: project.tagline },
  ];
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="exhibition-plate overflow-hidden">
      <div className="px-3.5 py-2 border-b border-rule bg-surface-elevated flex flex-wrap items-center justify-between gap-2">
        <span className="font-pixel-grid text-sm text-signal leading-none">{project.index}</span>
        <div className="flex items-center gap-1" role="tablist" aria-label="Yumebau process views">
          {artifacts.map((artifact, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={artifact.src}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
                className={`px-2 py-0.5 text-[10px] font-mono-spec transition-colors cursor-pointer ${
                  active
                    ? "bg-ink-0 text-surface-0"
                    : "text-ink-2 hover:text-ink-0"
                }`}
              >
                {artifact.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        {artifacts.map((artifact, idx) => (
          <img
            key={artifact.src}
            src={artifact.src}
            alt={artifact.caption}
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-350 ease-out ${
              idx === activeIdx
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-[1.015] pointer-events-none z-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const { lang } = useLanguage();
  const { projects, copy } = getPortfolioContent(lang);
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="work" className="py-20 sm:py-28 border-b border-rule">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clean Minimal Section Header with Animated Swiss Hairline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.48, ease: EASE }}
          className="relative pb-10 sm:pb-12 flex flex-wrap items-baseline justify-between gap-4"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-pixel-grid text-xl text-signal">01</span>
            <h2 className="type-section text-3xl sm:text-4xl text-ink-0">
              {copy.work.sectionLabel}
            </h2>
          </div>
          <div className="flex items-center gap-3 font-mono-spec text-[11px] text-ink-2">
            <span className="hidden sm:inline text-[10px] text-ink-3 uppercase tracking-[0.12em]">
              SEC.01 // EXHIBITION
            </span>
            <span>
              {String(featuredProjects.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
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

        {/* Flagship Spreads */}
        <div className="divide-y divide-[var(--rule-subtle)]">
          {featuredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isTriptych = project.spreadVariant === "triptych-process";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: EASE }}
                className="py-12 sm:py-18 lg:py-20"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Plate */}
                  <div
                    onClick={() => onSelectProject(project)}
                    className={`cursor-pointer lg:col-span-7 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {isTriptych ? (
                      <YumebauTriptychPlate project={project} />
                    ) : (
                      <MediaPlate
                        project={project}
                        labels={copy.work}
                        aspectClass={
                          project.spreadVariant === "cinema-wide"
                            ? "aspect-[16/9]"
                            : "aspect-[16/10]"
                        }
                      />
                    )}
                  </div>

                  {/* Streamlined Project Info */}
                  <div
                    className={`lg:col-span-5 flex flex-col ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-spec text-ink-2 mb-3">
                      <span>{project.partner}</span>
                      <span>{project.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left group cursor-pointer"
                    >
                      <h3 className="type-project text-2xl sm:text-3xl text-ink-0 group-hover:text-signal transition-colors">
                        {project.title}
                      </h3>
                    </button>

                    <p className="mt-4 type-lead text-[15px] text-ink-1">
                      {project.tagline}
                    </p>

                    <p className="mt-3 text-[13px] font-mono-spec text-ink-2">
                      {project.role}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-mono-spec text-ink-2 bg-surface-1 border border-rule hover:border-rule-strong hover:text-ink-0 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex items-center gap-5">
                      <button
                        type="button"
                        id={`open-featured-${project.id}`}
                        onClick={() => onSelectProject(project)}
                        className="group inline-flex items-center gap-2 text-xs font-mono-spec uppercase tracking-[0.08em] text-ink-0 hover:text-signal transition-colors cursor-pointer"
                      >
                        <span className="border-b border-current pb-0.5">
                          {copy.work.openCaseStudy}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono-spec uppercase text-ink-2 hover:text-ink-0 transition-colors"
                        >
                          {copy.work.liveDemo}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
