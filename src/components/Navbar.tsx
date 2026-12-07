import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { getPortfolioContent } from "@/data/zh";
import { useTheme } from "./theme-provider";
import { useLanguage } from "./language-provider";

interface NavbarProps {
  onOpenCommand: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLanguage } = useLanguage();
  const { navLinks, identity, copy } = getPortfolioContent(lang);
  const prefersReducedMotion = useReducedMotion();

  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Calibrated page-reading progress hairline along the Navbar bottom edge
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroEl = document.getElementById("top");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const threshold = Math.max(260, heroHeight * 0.58);
      const pastHero = y >= threshold;

      setVisible(pastHero);
      if (!pastHero) {
        setActiveSection("");
        setMobileOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ["work", "archive", "practice", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const heroEl = document.getElementById("top");
        const threshold = heroEl ? heroEl.offsetHeight * 0.52 : 340;
        if (window.scrollY < threshold) {
          setActiveSection("");
          return;
        }
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]?.target.id) {
          setActiveSection(visibleEntries[0].target.id);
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
      const top = el.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={
          visible
            ? { y: 0, opacity: 1 }
            : { y: prefersReducedMotion ? 0 : -16, opacity: 0 }
        }
        transition={{ duration: 0.3, ease: EASE }}
        aria-hidden={!visible}
        className={`fixed top-0 inset-x-0 z-40 bg-surface-0/94 backdrop-blur-md border-b border-rule ${
          visible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            {/* Return-to-CLI Monogram Anchor */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              tabIndex={visible ? 0 : -1}
              aria-label="Return to full-page CLI hero"
              className="group inline-flex items-center gap-2 text-[11px] font-mono-spec text-ink-1 hover:text-ink-0 transition-colors cursor-pointer shrink-0"
            >
              <span className="h-2 w-2 bg-signal inline-block transition-transform duration-200 group-hover:scale-110" />
              <span className="tracking-[0.06em]">{identity.monogram}</span>
              <span className="hidden xl:inline text-ink-3">~/</span>
            </button>

            {/* Quiet Departure Mono Navigation */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-1 pl-4 border-l border-rule"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    tabIndex={visible ? 0 : -1}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-3 py-1.5 text-[12px] font-mono-spec uppercase tracking-[0.06em] transition-colors ${
                      isActive ? "text-ink-0" : "text-ink-2 hover:text-ink-0"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-signal"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Streamlined Right Controls: ⌘K, CV, EN/中, Theme */}
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              tabIndex={visible ? 0 : -1}
              aria-label="Open quick index"
              className="hidden lg:inline-flex h-8 items-center gap-1.5 px-2.5 border border-rule hover:border-rule-strong text-[11px] font-mono-spec text-ink-2 hover:text-ink-0 transition-colors cursor-pointer"
            >
              <span>⌘K</span>
            </button>

            <a
              href={identity.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={visible ? 0 : -1}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 h-8 text-[11px] font-mono-spec uppercase text-ink-1 hover:text-ink-0 border border-rule hover:border-rule-strong transition-colors"
            >
              {copy.nav.cvBtn}
              <ArrowUpRight className="h-3 w-3 text-signal" />
            </a>

            <button
              type="button"
              id="nav-lang-toggle"
              tabIndex={visible ? 0 : -1}
              onClick={toggleLanguage}
              aria-label={copy.nav.switchLangLabel}
              title={copy.nav.switchLangLabel}
              className="inline-flex h-8 items-center gap-1 px-2.5 border border-rule hover:border-rule-strong text-[11px] font-mono-spec tracking-[0.05em] transition-colors cursor-pointer"
            >
              <span className={lang === "en" ? "text-ink-0" : "text-ink-3"}>EN</span>
              <span className="text-ink-3">/</span>
              <span className={lang === "zh" ? "text-signal" : "text-ink-3"}>中</span>
            </button>

            <button
              type="button"
              id="nav-theme-toggle"
              tabIndex={visible ? 0 : -1}
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? copy.nav.switchToDark : copy.nav.switchToLight
              }
              className="inline-flex h-8 w-8 items-center justify-center border border-rule hover:border-rule-strong text-ink-1 hover:text-ink-0 transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              id="nav-mobile-toggle"
              tabIndex={visible ? 0 : -1}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex h-8 w-8 items-center justify-center border border-rule text-ink-0 cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Calibrated Reading Progress Hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[1.5px] w-full bg-signal origin-left"
        />
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {visible && mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-15 z-30 bg-surface-0 border-b border-rule md:hidden px-5 py-5 shadow-xl"
          >
            <nav className="flex flex-col divide-y divide-[var(--rule-subtle)]">
              {navLinks.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-3 flex items-center justify-between text-sm font-mono-spec uppercase text-ink-0"
                >
                  <span>{link.name}</span>
                  <span className="font-pixel-grid text-xs text-signal">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-rule flex items-center gap-2.5">
              <a
                href={identity.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono-spec uppercase bg-ink-0 text-surface-0"
              >
                {copy.nav.resumePdf}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="px-3.5 py-2.5 text-xs font-mono-spec uppercase border border-rule text-ink-1"
              >
                ⌘K
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
