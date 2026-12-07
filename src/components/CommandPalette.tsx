import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { type Project } from "@/data";
import { getPortfolioContent } from "@/data/zh";
import { useTheme } from "./theme-provider";
import { useLanguage } from "./language-provider";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang } = useLanguage();
  const { identity, navLinks, projects, copy } = getPortfolioContent(lang);
  const t = copy.command;

  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setQuery("");
    }
  }

  useEffect(() => {
    if (isOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = !normalizedQuery
    ? projects
    : projects.filter(
        (p) =>
          p.title.toLowerCase().includes(normalizedQuery) ||
          p.subtitle.toLowerCase().includes(normalizedQuery) ||
          p.domainLabel.toLowerCase().includes(normalizedQuery) ||
          p.partner.toLowerCase().includes(normalizedQuery) ||
          p.stack.some((s) => s.toLowerCase().includes(normalizedQuery))
      );

  const jumpToSection = (id: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 60);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(`mailto:${identity.socials.email}`, "_self");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Quick Index"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-surface-elevated border border-rule-strong shadow-2xl overflow-hidden"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-rule">
              <Search className="h-4 w-4 text-ink-2 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.placeholder}
                className="w-full bg-transparent text-sm text-ink-0 placeholder:text-ink-3 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close palette"
                className="p-1 text-ink-2 hover:text-ink-0 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto divide-y divide-[var(--rule-subtle)]">
              {/* Quick Actions */}
              {!query.trim() && (
                <div className="p-3">
                  <div className="px-2 pb-2 text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
                    {t.sectionsHeader}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-2">
                    {navLinks.map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => jumpToSection(link.id)}
                        className="px-3 py-2 text-left text-xs font-medium text-ink-1 hover:text-ink-0 hover:bg-surface-1 border border-rule transition-colors cursor-pointer"
                      >
                        {link.name}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                    <a
                      href={identity.cvPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3 py-2 text-xs text-ink-1 hover:text-ink-0 hover:bg-surface-1 border border-rule transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText className="h-3.5 w-3.5 text-signal" />
                        {t.downloadResume}
                      </span>
                      <ArrowUpRight className="h-3 w-3 text-ink-3" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex items-center justify-between px-3 py-2 text-xs text-ink-1 hover:text-ink-0 hover:bg-surface-1 border border-rule transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-signal" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-ink-2" />
                        )}
                        {copied ? t.emailCopied : t.copyEmail}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="flex items-center justify-between px-3 py-2 text-xs text-ink-1 hover:text-ink-0 hover:bg-surface-1 border border-rule transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        {theme === "light" ? (
                          <Moon className="h-3.5 w-3.5 text-ink-2" />
                        ) : (
                          <Sun className="h-3.5 w-3.5 text-ink-2" />
                        )}
                        {theme === "light" ? t.darkSurface : t.lightSurface}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Projects List */}
              <div className="p-3">
                <div className="px-2 pb-2 flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
                  <span>{t.caseStudiesHeader}</span>
                  <span>
                    {filteredProjects.length} / {projects.length}
                  </span>
                </div>
                {filteredProjects.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-ink-2">
                    {t.noMatchPrefix} &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  <div className="space-y-1">
                    {filteredProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        className="w-full group flex items-center justify-between gap-4 px-3 py-2.5 text-left hover:bg-surface-1 transition-colors cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span className="font-mono-spec text-[11px] text-ink-3 group-hover:text-signal transition-colors">
                            {project.index}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-ink-0 truncate">
                              {project.title}
                            </div>
                            <div className="text-xs text-ink-2 truncate">
                              {project.partner} · {project.stack.slice(0, 3).join(", ")}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline font-mono-spec text-[10px] uppercase tracking-[0.12em] text-ink-2">
                            {project.domainLabel}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-ink-3 group-hover:text-signal group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="px-5 py-2.5 bg-surface-1/70 border-t border-rule flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.12em] text-ink-2">
              <span>{t.footerTitle}</span>
              <span>{t.footerEsc}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
