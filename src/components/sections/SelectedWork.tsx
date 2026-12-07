import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { projects, type Project } from "@/data";

interface SelectedWorkProps {
  onSelectProject: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function MediaPlate({
  project,
  aspectClass = "aspect-[16/10]",
}: {
  project: Project;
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
      {/* Top Architectural Exhibition Frame Header — keeps artwork 100% unobstructed */}
      <div className="px-3.5 py-2 border-b border-rule bg-surface-elevated flex items-center justify-between gap-2 text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
        <div className="flex items-center gap-2">
          <span className="text-signal font-medium">{project.index}</span>
          <span>{project.domainLabel}</span>
        </div>
        {(project.video || project.youtubeId) && (
          <div className="inline-flex items-center gap-1.5 text-ink-1">
            <Play className="h-2.5 w-2.5 fill-current text-signal" />
            <span>
              {project.video
                ? hovered && videoReady
                  ? "Playing Preview"
                  : "Hover for Demo"
                : "Video Showcase"}
            </span>
          </div>
        )}
      </div>

      {/* Pure Unobstructed Media Viewport */}
      <div className={`relative overflow-hidden bg-surface-2 ${aspectClass}`}>
        <img
          src={project.image}
          alt={project.title}
          decoding="async"
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.025] ${
            hovered && videoReady ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Lazy-mounted silent hover preview — fades in seamlessly only once playing */}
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
    { src: project.image, label: "01 / Overview", caption: project.tagline },
  ];
  const [activeIdx, setActiveIdx] = useState(0);
  const current = artifacts[activeIdx] ?? artifacts[0];

  return (
    <div className="flex flex-col gap-3">
      {/* Interactive Process Switcher */}
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Yumebau process views">
        {artifacts.map((artifact, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={artifact.label}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx(idx);
              }}
              className={`px-3 py-1.5 text-[11px] font-mono-spec uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                active
                  ? "bg-ink-0 text-surface-0 border-ink-0"
                  : "bg-surface-elevated text-ink-2 border-rule hover:text-ink-0 hover:border-rule-strong"
              }`}
            >
              {artifact.label}
            </button>
          );
        })}
      </div>

      {/* Exhibition Frame Plate with Unobstructed Crossfade Stage */}
      <div className="exhibition-plate overflow-hidden">
        <div className="px-3.5 py-2 border-b border-rule bg-surface-elevated flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
          <div className="flex items-center gap-2">
            <span className="text-signal font-medium">{project.index}</span>
            <span>{project.domainLabel}</span>
          </div>
          <span>ARTIFACT {activeIdx + 1} / {artifacts.length}</span>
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

      <p className="text-xs font-mono-spec text-ink-2 leading-relaxed">
        {current.caption}
      </p>
    </div>
  );
}

export default function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="work" className="py-20 sm:py-28 lg:py-32 border-b border-rule">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 border-b border-rule items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-mono-spec uppercase tracking-[0.16em] text-ink-2 mb-4">
              <span className="text-signal">01</span>
              <span>Selected Exhibition</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.04] font-medium text-ink-0">
              Five flagship systems across{" "}
              <em className="font-editorial italic font-normal text-ink-1">
                spatial, tactile &amp; perceptual
              </em>{" "}
              computing.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-ink-2 max-w-md lg:ml-auto">
              Each piece examines how software architecture, hardware perception,
              and human ergonomics converge into an intuitive real-world interface.
            </p>
          </div>
        </div>

        {/* Flagship Editorial Spreads */}
        <div className="divide-y divide-[var(--rule-subtle)]">
          {featuredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isTriptych = project.spreadVariant === "triptych-process";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, ease: EASE }}
                className="py-14 sm:py-20 lg:py-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Plate Column */}
                  <div
                    onClick={() => onSelectProject(project)}
                    className={`cursor-pointer ${
                      project.spreadVariant === "cinema-wide"
                        ? "lg:col-span-7"
                        : "lg:col-span-7"
                    } ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    {isTriptych ? (
                      <YumebauTriptychPlate project={project} />
                    ) : (
                      <MediaPlate
                        project={project}
                        aspectClass={
                          project.spreadVariant === "cinema-wide"
                            ? "aspect-[16/9]"
                            : project.spreadVariant === "split-hardware"
                            ? "aspect-[16/11]"
                            : "aspect-[16/10]"
                        }
                      />
                    )}
                  </div>

                  {/* Narrative & Specification Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-spec uppercase tracking-[0.14em] text-ink-2 mb-4">
                      <span>{project.partner}</span>
                      <span>{project.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left group cursor-pointer"
                    >
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.1] font-medium text-ink-0 group-hover:text-signal transition-colors duration-300">
                        {project.title}
                      </h3>
                    </button>

                    <p className="mt-2 font-editorial italic text-lg sm:text-xl text-ink-1">
                      {project.subtitle}
                    </p>

                    <p className="mt-5 text-[14.5px] leading-[1.7] text-ink-1">
                      {project.tagline}
                    </p>

                    {/* Role & Verified Outcome Box */}
                    <div className="mt-6 pt-5 border-t border-rule grid grid-cols-1 gap-3.5 text-[13px]">
                      <div>
                        <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-1">
                          Role
                        </span>
                        <span className="text-ink-0 font-medium">{project.role}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-1">
                          Verified Outcome
                        </span>
                        <span className="text-ink-0 leading-snug block">
                          {project.outcome}
                        </span>
                      </div>
                    </div>

                    {/* Core Stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[11px] font-mono-spec text-ink-1 bg-surface-1 border border-rule"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Open Case Study Action */}
                    <div className="mt-7 flex items-center gap-5">
                      <button
                        type="button"
                        id={`open-featured-${project.id}`}
                        onClick={() => onSelectProject(project)}
                        className="group inline-flex items-center gap-2 text-xs font-mono-spec uppercase tracking-[0.14em] text-ink-0 hover:text-signal transition-colors cursor-pointer"
                      >
                        <span className="border-b border-current pb-0.5">
                          Open Case Study
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono-spec uppercase tracking-[0.14em] text-ink-2 hover:text-ink-0 transition-colors"
                        >
                          Live Demo ↗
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
