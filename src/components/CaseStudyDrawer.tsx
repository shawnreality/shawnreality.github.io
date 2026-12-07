import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Play,
  Volume2,
  VolumeX,
  X,
  Youtube,
} from "lucide-react";
import { type Project } from "@/data";
import { getPortfolioContent } from "@/data/zh";
import { useLanguage } from "@/components/language-provider";

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CaseStudyDrawer({
  project,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const { lang, toggleLanguage } = useLanguage();
  const { projects, copy } = getPortfolioContent(lang);
  const t = copy.caseStudy;

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [trackedProjectId, setTrackedProjectId] = useState<string | null>(project?.id ?? null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [ytActive, setYtActive] = useState(false);
  const [mediaTab, setMediaTab] = useState<"native" | "youtube">(
    project?.video ? "native" : "youtube"
  );
  const [muted, setMuted] = useState(true);
  const [nativeVideoReady, setNativeVideoReady] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);

  if ((project?.id ?? null) !== trackedProjectId) {
    setTrackedProjectId(project?.id ?? null);
    setScrollProgress(0);
    setYtActive(false);
    setMuted(true);
    setNativeVideoReady(false);
    setLightboxSrc(null);
    setMediaTab(project?.video ? "native" : "youtube");
  }

  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null;

  useEffect(() => {
    if (project && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxSrc) {
          setLightboxSrc(null);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowRight" && nextProject && !lightboxSrc) {
        onSelectProject(nextProject);
      } else if (e.key === "ArrowLeft" && prevProject && !lightboxSrc) {
        onSelectProject(prevProject);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject, lightboxSrc]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setScrollProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !muted;
    videoRef.current.muted = nextMuted;
    setMuted(nextMuted);
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Dimmed Architectural Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Full-Viewport Editorial Monograph Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.36, ease: EASE }}
            className="relative z-10 w-full h-full bg-surface-0 text-ink-0 flex flex-col overflow-hidden"
          >
            {/* Top Continuous Reading Progress Bar */}
            <div className="h-[2px] w-full bg-[var(--rule-subtle)] shrink-0">
              <div
                className="h-full bg-signal transition-[width] duration-75"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>

            {/* Sticky Monograph Header */}
            <div className="shrink-0 h-14 sm:h-16 px-5 sm:px-8 lg:px-12 border-b border-rule bg-surface-0/95 backdrop-blur-md flex items-center justify-between gap-4">
              <button
                type="button"
                id="case-study-close"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-mono-spec uppercase tracking-[0.14em] text-ink-1 hover:text-signal transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{t.back}</span>
              </button>

              <div className="hidden md:flex items-center gap-2 text-[11px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
                <span className="text-signal">{project.index}</span>
                <span>/</span>
                <span>{String(projects.length).padStart(2, "0")}</span>
                <span className="mx-2 text-ink-3">—</span>
                <span className="text-ink-0 truncate max-w-[260px]">{project.title}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  aria-label={copy.nav.switchLangLabel}
                  className="inline-flex h-8 items-center gap-1 px-2 border border-rule hover:border-rule-strong text-[11px] font-mono-spec cursor-pointer transition-colors"
                >
                  <span className={lang === "en" ? "text-ink-0 font-semibold" : "text-ink-3"}>
                    EN
                  </span>
                  <span className="text-ink-3">/</span>
                  <span className={lang === "zh" ? "text-signal font-semibold" : "text-ink-3"}>
                    中
                  </span>
                </button>
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    aria-label={`Previous project: ${prevProject.title}`}
                    className="inline-flex h-8 px-2.5 items-center gap-1 border border-rule hover:border-rule-strong text-[11px] font-mono-spec uppercase text-ink-1 hover:text-ink-0 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span className="hidden sm:inline">{t.prev}</span>
                  </button>
                )}
                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    aria-label={`Next project: ${nextProject.title}`}
                    className="inline-flex h-8 px-2.5 items-center gap-1 border border-rule hover:border-rule-strong text-[11px] font-mono-spec uppercase text-ink-1 hover:text-ink-0 transition-colors cursor-pointer"
                  >
                    <span className="hidden sm:inline">{t.next}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-8 w-8 items-center justify-center border border-rule hover:border-rule-strong text-ink-1 hover:text-signal transition-colors cursor-pointer ml-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Editorial Body */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto"
            >
              <article className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
                {/* Title & Context Block */}
                <header className="pb-8 sm:pb-10 border-b border-rule">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-spec text-ink-2 mb-3">
                    <span className="font-pixel-grid text-base text-signal leading-none">
                      {project.index}
                    </span>
                    <span>{project.partner}</span>
                    <span className="text-ink-3">/</span>
                    <span>{project.year}</span>
                  </div>

                  <h1
                    id="case-study-title"
                    className="type-section text-[clamp(2rem,4.4vw,3.4rem)] text-ink-0"
                  >
                    {project.title}
                  </h1>

                  <p className="mt-2.5 type-lead text-base sm:text-lg text-ink-1">
                    {project.subtitle}
                  </p>

                  {/* 4-Column Architectural Specification Strip */}
                  <div className="mt-8 pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
                    <div>
                      <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-1.5">
                        {t.role}
                      </span>
                      <span className="text-ink-0 font-medium">{project.role}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-1.5">
                        {t.timeline}
                      </span>
                      <span className="text-ink-0">{project.year}</span>
                      <span className="block text-xs text-ink-2 mt-0.5">{project.partner}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-1.5">
                        {t.outcome}
                      </span>
                      <span className="text-ink-0 font-medium leading-snug block">
                        {project.outcome}
                      </span>
                    </div>
                  </div>
                </header>

                {/* Cinema Media Stage */}
                <section className="py-8 sm:py-10 border-b border-rule">
                  {project.video && project.youtubeId && (
                    <div className="flex items-center gap-2 mb-4">
                      <button
                        type="button"
                        onClick={() => setMediaTab("native")}
                        className={`px-3 py-1.5 text-[11px] font-mono-spec uppercase tracking-[0.12em] border cursor-pointer transition-colors ${
                          mediaTab === "native"
                            ? "bg-ink-0 text-surface-0 border-ink-0"
                            : "border-rule text-ink-2 hover:text-ink-0"
                        }`}
                      >
                        {t.directReel}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMediaTab("youtube")}
                        className={`px-3 py-1.5 text-[11px] font-mono-spec uppercase tracking-[0.12em] border cursor-pointer transition-colors ${
                          mediaTab === "youtube"
                            ? "bg-ink-0 text-surface-0 border-ink-0"
                            : "border-rule text-ink-2 hover:text-ink-0"
                        }`}
                      >
                        {t.youtubeWalkthrough}
                      </button>
                    </div>
                  )}

                  {project.video && (!project.youtubeId || mediaTab === "native") ? (
                    <div className="relative aspect-video bg-surface-2 border border-rule overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                          nativeVideoReady ? "opacity-0 pointer-events-none" : "opacity-100"
                        }`}
                      />
                      <video
                        ref={videoRef}
                        key={project.video}
                        src={project.video}
                        poster={project.image}
                        autoPlay
                        muted={muted}
                        loop
                        playsInline
                        controls
                        preload="auto"
                        onLoadedData={() => setNativeVideoReady(true)}
                        onPlaying={() => setNativeVideoReady(true)}
                        className={`relative z-10 w-full h-full object-contain bg-[#10100F] transition-opacity duration-500 ${
                          nativeVideoReady ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={muted ? "Unmute demo video" : "Mute demo video"}
                        className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#10100F]/85 text-[#F2EFE9] text-[10px] font-mono-spec uppercase tracking-[0.12em] border border-white/15 hover:border-signal cursor-pointer"
                      >
                        {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                        <span>{muted ? t.muted : t.soundOn}</span>
                      </button>
                    </div>
                  ) : project.youtubeId ? (
                    <div className="relative aspect-video bg-[#10100F] border border-rule overflow-hidden">
                      {ytActive ? (
                        <iframe
                          className="absolute inset-0 w-full h-full"
                          src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                          title={`${project.title} video showcase`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setYtActive(true)}
                          className="group relative w-full h-full block cursor-pointer"
                          aria-label={`Play ${project.title} YouTube video`}
                        >
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover opacity-85 group-hover:scale-[1.02] group-hover:opacity-95 transition-all duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="inline-flex items-center gap-3 px-6 py-3.5 bg-surface-0 text-ink-0 group-hover:bg-signal group-hover:text-[#FAF8F3] text-xs font-mono-spec uppercase tracking-[0.14em] transition-colors shadow-lg">
                              <Play className="h-4 w-4 fill-current" />
                              {t.playVideo}
                            </span>
                          </div>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="relative aspect-video bg-surface-2 border border-rule overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </section>

                {/* Two-Column Editorial Case Study Narrative */}
                <section className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-b border-rule">
                  {/* Left Sticky Technical & Problem Rail */}
                  <aside className="lg:col-span-4 space-y-7">
                    <div className="p-5 bg-surface-1 border border-rule">
                      <h2 className="text-[10px] font-mono-spec uppercase tracking-[0.15em] text-signal mb-2.5">
                        {t.problemFraming}
                      </h2>
                      <p className="text-[13.5px] leading-relaxed text-ink-1">
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <h2 className="text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-3">
                        {t.keyTakeaways}
                      </h2>
                      <ul className="space-y-3">
                        {project.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-1"
                          >
                            <span className="font-mono-spec text-[10px] text-signal pt-1">
                              0{idx + 1}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.hardwareStack && project.hardwareStack.length > 0 && (
                      <div className="pt-5 border-t border-rule">
                        <h2 className="flex items-center gap-1.5 text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-3">
                          <Cpu className="h-3.5 w-3.5 text-signal" />
                          {t.hardwareStack}
                        </h2>
                        <div className="flex flex-wrap gap-1.5">
                          {project.hardwareStack.map((hw) => (
                            <span
                              key={hw}
                              className="px-2.5 py-1 text-[11px] font-mono-spec text-ink-0 bg-surface-elevated border border-rule"
                            >
                              {hw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-5 border-t border-rule">
                      <h2 className="text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-3">
                        {t.techMethods}
                      </h2>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-mono-spec text-ink-1 bg-surface-1 border border-rule"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {(project.demo || project.github || project.youtubeId) && (
                      <div className="pt-5 border-t border-rule flex flex-col gap-2">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-mono-spec uppercase tracking-[0.12em] bg-ink-0 text-surface-0 hover:bg-signal hover:text-[#FAF8F3] transition-colors"
                          >
                            <span className="inline-flex items-center gap-2">
                              <ExternalLink className="h-3.5 w-3.5" />
                              {t.launchDemo}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.youtubeId && (
                          <a
                            href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-mono-spec uppercase tracking-[0.12em] border border-rule hover:border-rule-strong text-ink-0 bg-surface-elevated transition-colors"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Youtube className="h-3.5 w-3.5 text-signal" />
                              {t.watchYoutube}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-ink-2" />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-mono-spec uppercase tracking-[0.12em] border border-rule hover:border-rule-strong text-ink-0 bg-surface-elevated transition-colors"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Github className="h-3.5 w-3.5" />
                              {t.sourceRepo}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-ink-2" />
                          </a>
                        )}
                      </div>
                    )}
                  </aside>

                  {/* Right Long-Form Editorial Prose */}
                  <div className="lg:col-span-8 space-y-10 max-w-[65ch]">
                    <div>
                      <h2 className="type-project text-xl sm:text-2xl text-ink-0 mb-4">
                        {t.overviewHeading}
                      </h2>
                      <div className="space-y-4 type-body text-[15.5px] text-ink-1 whitespace-pre-line">
                        {project.description}
                      </div>
                    </div>

                    {project.contributions && (
                      <div className="pt-8 border-t border-rule">
                        <h2 className="type-project text-xl sm:text-2xl text-ink-0 mb-4">
                          {t.contributionsHeading}
                        </h2>
                        <div className="space-y-4 type-body text-[15.5px] text-ink-1 whitespace-pre-line">
                          {project.contributions}
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Process & Visual Artifacts Gallery */}
                {project.gallery && project.gallery.length > 0 && (
                  <section className="py-10 sm:py-12 border-b border-rule">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-display text-xl sm:text-2xl font-medium text-ink-0">
                        {t.artifactsHeading}
                      </h2>
                      <span className="text-[11px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
                        {t.clickZoom}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {project.gallery.map((artifact) => (
                        <figure
                          key={artifact.src}
                          className="group border border-rule bg-surface-elevated overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxSrc({ src: artifact.src, caption: artifact.caption })
                            }
                            className="block w-full aspect-[16/10] overflow-hidden bg-surface-2 cursor-zoom-in"
                          >
                            <img
                              src={artifact.src}
                              alt={artifact.caption}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                            />
                          </button>
                          <figcaption className="p-4 border-t border-rule">
                            <span className="block text-[10px] font-mono-spec uppercase tracking-[0.14em] text-signal mb-1">
                              {artifact.label}
                            </span>
                            <span className="text-xs leading-relaxed text-ink-1">
                              {artifact.caption}
                            </span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </section>
                )}

                {/* Continuous Exhibition Next-Project Handoff */}
                {nextProject && (
                  <footer className="pt-10 sm:pt-12">
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      className="w-full group p-6 sm:p-8 border border-rule hover:border-signal bg-surface-1/60 hover:bg-surface-elevated transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <span className="block text-[10px] font-mono-spec uppercase tracking-[0.16em] text-ink-2 mb-2">
                          {t.nextCaseStudy} — {nextProject.index} / {projects.length}
                        </span>
                        <span className="font-display text-2xl sm:text-3xl font-medium text-ink-0 group-hover:text-signal transition-colors">
                          {nextProject.title}
                        </span>
                        <span className="block text-sm text-ink-2 mt-1">
                          {nextProject.subtitle}
                        </span>
                      </div>
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-rule-strong group-hover:bg-signal group-hover:border-signal group-hover:text-[#FAF8F3] transition-colors">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </button>
                  </footer>
                )}
              </article>
            </div>
          </motion.div>

          {/* Artifact Lightbox Zoom */}
          <AnimatePresence>
            {lightboxSrc && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxSrc(null)}
                className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out"
              >
                <img
                  src={lightboxSrc.src}
                  alt={lightboxSrc.caption}
                  className="max-w-full max-h-[82vh] object-contain border border-white/15"
                />
                <p className="mt-4 text-xs font-mono-spec text-[#E2DED3] text-center max-w-2xl">
                  {lightboxSrc.caption}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
