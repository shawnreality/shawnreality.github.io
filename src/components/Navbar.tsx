import { useEffect, useState } from "react";
import { ArrowUpRight, Command, Menu, Moon, Sun, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { identity, navLinks } from "@/data";
import { useTheme } from "./theme-provider";

interface NavbarProps {
  onOpenCommand: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 260) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) {
          setActiveSection("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-surface-0/95 backdrop-blur-md border-b border-rule"
            : "bg-surface-0/80 backdrop-blur-xs border-b border-transparent"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Brand Monogram & Spatial Coordinates */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 group"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-signal transition-transform duration-300 group-hover:scale-125" />
            <span className="font-display text-sm font-semibold tracking-[0.04em] text-ink-0">
              {identity.monogram}
            </span>
            <span className="hidden xl:inline-block text-[11px] font-mono-spec text-ink-2 border-l border-rule pl-3">
              {identity.location}
            </span>
          </a>

          {/* Primary Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive ? "text-ink-0" : "text-ink-2 hover:text-ink-0"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute left-3.5 right-3.5 -bottom-0.5 h-[1.5px] bg-signal"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Utility Instruments */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="nav-command-trigger"
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-mono-spec text-ink-2 hover:text-ink-0 border border-rule hover:border-rule-strong bg-surface-elevated/70 transition-colors cursor-pointer"
              aria-label="Open quick navigation palette"
            >
              <Command className="h-3 w-3" />
              <span>Index</span>
              <kbd className="text-[10px] text-ink-3 border-l border-rule pl-1.5">⌘K</kbd>
            </button>

            <a
              href={identity.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-ink-0 border border-rule hover:border-rule-strong bg-surface-elevated/70 hover:bg-surface-1 transition-colors"
            >
              CV
              <ArrowUpRight className="h-3.5 w-3.5 text-signal" />
            </a>

            <button
              type="button"
              id="nav-theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark surface" : "Switch to light surface"}
              className="inline-flex h-8 w-8 items-center justify-center border border-rule hover:border-rule-strong text-ink-1 hover:text-ink-0 bg-surface-elevated/70 transition-colors cursor-pointer"
            >
              {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              id="nav-mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex h-8 w-8 items-center justify-center border border-rule text-ink-0 bg-surface-elevated/70 cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Width Architectural Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-30 bg-surface-0 border-b border-rule md:hidden px-5 py-6 shadow-xl"
          >
            <nav className="flex flex-col divide-y divide-[var(--rule-subtle)]">
              {navLinks.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-3.5 flex items-center justify-between text-base font-display text-ink-0"
                >
                  <span>{link.name}</span>
                  <span className="font-mono-spec text-xs text-ink-2">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="mt-5 pt-4 border-t border-rule flex items-center gap-3">
              <a
                href={identity.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono-spec uppercase tracking-[0.12em] bg-ink-0 text-[var(--surface-0)]"
              >
                Resume PDF
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="px-4 py-2.5 text-xs font-mono-spec uppercase tracking-[0.12em] border border-rule text-ink-1"
              >
                Index
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
