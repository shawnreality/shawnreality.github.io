import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { type Project } from "@/data";
import { getPortfolioContent } from "@/data/zh";
import { useLanguage } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";
import SpatialFieldCanvas from "@/components/SpatialFieldCanvas";
import KineticRoleTyper from "@/components/KineticRoleTyper";

interface HeroProps {
  onSelectProject: (project: Project) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ onSelectProject }: HeroProps) {
  const { lang, toggleLanguage } = useLanguage();
  const { toggleTheme } = useTheme();
  const { identity, projects, copy } = getPortfolioContent(lang);

  const [cliInput, setCliInput] = useState("");
  const [cliOutput, setCliOutput] = useState<string[]>([]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    if (lower === "clear" || lower === "cls") {
      setCliOutput([]);
      return;
    }

    if (lower === "help" || lower === "?") {
      setCliOutput([
        lang === "zh"
          ? "命令: ls · open <01-10> · cv · theme · lang · contact · clear"
          : "commands: ls · open <01-10> · cv · theme · lang · contact · clear",
      ]);
      return;
    }

    if (lower === "ls" || lower === "work") {
      setCliOutput(projects.slice(0, 5).map((p) => `${p.index}  ${p.title}`));
      return;
    }

    if (lower.startsWith("open ")) {
      const arg = lower.slice(5).trim();
      const found = projects.find(
        (p) =>
          p.index === arg ||
          p.index === arg.padStart(2, "0") ||
          p.id.toLowerCase().includes(arg) ||
          p.title.toLowerCase().includes(arg)
      );
      if (found) {
        setCliOutput([`-> ${found.index} ${found.title}`]);
        onSelectProject(found);
      } else {
        setCliOutput([`not found: ${arg}`]);
      }
      return;
    }

    if (lower === "theme") {
      toggleTheme();
      setCliOutput([]);
      return;
    }

    if (lower === "lang" || lower === "zh" || lower === "en") {
      toggleLanguage();
      setCliOutput([]);
      return;
    }

    if (lower === "cv" || lower === "resume") {
      window.open(identity.cvPath, "_blank", "noopener,noreferrer");
      setCliOutput([]);
      return;
    }

    if (lower === "contact") {
      scrollToSection("contact");
      setCliOutput([]);
      return;
    }

    setCliOutput([`unknown: ${cmd} (try help)`]);
  };

  const handleCliSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(cliInput);
    setCliInput("");
  };

  const compactKeywords =
    lang === "zh"
      ? [
          { label: "VR / XR", target: "work" },
          { label: "Physical AI", target: "practice" },
          { label: "HCI / HRI", target: "work" },
          { label: "空间计算", target: "work" },
          { label: "全栈系统", target: "archive" },
        ]
      : [
          { label: "VR / XR", target: "work" },
          { label: "Physical AI", target: "practice" },
          { label: "HCI / HRI", target: "work" },
          { label: "Spatial Computing", target: "work" },
          { label: "Full-Stack", target: "archive" },
        ];

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-3.75rem)] flex items-center pt-20 pb-14 sm:pt-24 sm:pb-16 border-b border-rule"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: EASE }}
          className="border border-rule-strong bg-surface-elevated"
        >
          {/* Minimal Terminal Title Bar */}
          <div className="px-4 sm:px-6 py-2.5 border-b border-rule bg-surface-1 flex items-center justify-between text-[11px] font-mono-spec text-ink-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-signal inline-block" aria-hidden="true" />
              <span className="text-ink-0">shawn@reality</span>
              <span className="text-ink-3">~</span>
            </div>
            <span className="text-[10px] text-ink-3">{identity.location}</span>
          </div>

          {/* Clean 12-Column Split Stage */}
          <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Columns — Pure Signal Personal Identity */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center gap-2 text-xs font-mono-spec text-ink-2 mb-3">
                <span className="text-signal">❯</span>
                <span>whoami</span>
              </div>

              {/* Monumental Helvetica Neue Headline — SemiBold 600 */}
              <h1 className="type-hero text-[clamp(3.2rem,7vw,5.9rem)] text-ink-0">
                {identity.name}
                <span className="font-pixel-square text-signal">.</span>
              </h1>

              {/* Typed Role Line — Surgical Geist Pixel (EN) / Airy M Ying Hei W3-W4 (ZH) */}
              <div className="mt-5 sm:mt-6 min-h-[2.2rem] sm:min-h-[2.7rem] flex flex-wrap items-baseline gap-x-2.5 text-[clamp(1.2rem,2.3vw,1.8rem)] leading-[1.3]">
                <span className={lang === "zh" ? "type-lead text-ink-2" : "font-mono-spec text-ink-2"}>
                  {copy.hero.iamPrefix}
                </span>
                <KineticRoleTyper
                  key={lang}
                  roles={copy.hero.typedRoles}
                  className={`${
                    lang === "en"
                      ? "font-pixel-grid text-[1.08em]"
                      : "type-project text-ink-0"
                  } text-ink-0`}
                />
              </div>

              {/* Single-Line Editorial Lead (M Ying Hei W3 Light in ZH / Helvetica 400 in EN) */}
              <p className="mt-3 type-lead text-[15px] sm:text-[17px] text-ink-2 max-w-[46ch]">
                {lang === "zh"
                  ? "探索人与智能机器的交互边界。"
                  : "Designing human–machine interfaces across spatial & physical AI."}
              </p>

              {/* Compact Scannable Domain Keywords */}
              <div
                className="mt-6 flex flex-wrap items-center gap-2"
                aria-label="Core domains"
              >
                {compactKeywords.map((kw) => (
                  <button
                    key={kw.label}
                    type="button"
                    onClick={() => scrollToSection(kw.target)}
                    className="px-2.5 py-1 text-[11px] font-mono-spec text-ink-1 hover:text-ink-0 border border-rule hover:border-signal bg-surface-0 transition-colors cursor-pointer"
                  >
                    {kw.label}
                  </button>
                ))}
              </div>

              {/* Single-Line Quiet Interactive CLI */}
              <div className="mt-7 border-t border-b border-rule py-3">
                <form onSubmit={handleCliSubmit} className="flex items-center gap-2.5">
                  <span className="font-mono-spec text-xs text-signal select-none">❯</span>
                  <input
                    id="hero-cli-input"
                    type="text"
                    value={cliInput}
                    onChange={(e) => setCliInput(e.target.value)}
                    placeholder={
                      lang === "zh"
                        ? "输入命令: ls · open 02 · cv · help"
                        : "type command: ls · open 02 · cv · help"
                    }
                    aria-label="Interactive portfolio CLI"
                    className="w-full bg-transparent font-mono-spec text-xs text-ink-0 placeholder:text-ink-3 focus:outline-none"
                  />
                  {cliOutput.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCliOutput([])}
                      className="font-mono-spec text-[10px] text-ink-3 hover:text-ink-0 cursor-pointer shrink-0"
                    >
                      clear
                    </button>
                  )}
                </form>

                {cliOutput.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-rule max-h-24 overflow-y-auto space-y-1 font-mono-spec text-[11px] text-ink-1">
                    {cliOutput.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                )}
              </div>

              {/* Primary Actions & Direct Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  id="hero-cta-work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("work");
                  }}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-spec uppercase tracking-[0.06em] bg-ink-0 text-surface-0 hover:bg-signal hover:text-[#0C0C0B] transition-colors"
                >
                  <span>{copy.hero.ctaWork}</span>
                  <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={identity.cvPath}
                  id="hero-cta-cv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono-spec uppercase tracking-[0.06em] border border-rule-strong text-ink-0 hover:border-signal hover:text-signal transition-colors"
                >
                  <span>{copy.hero.ctaCv}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <div className="flex items-center gap-1.5 sm:ml-2 pl-0 sm:pl-3 sm:border-l border-rule">
                  <a
                    href={identity.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-9 w-9 items-center justify-center border border-rule hover:border-signal text-ink-2 hover:text-signal transition-colors"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={identity.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center border border-rule hover:border-signal text-ink-2 hover:text-signal transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${identity.socials.email}`}
                    aria-label="Email Shawn Gao"
                    className="inline-flex h-9 w-9 items-center justify-center border border-rule hover:border-signal text-ink-2 hover:text-signal transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right 5 Columns — Quiet 3D Spatial Field */}
            <div className="lg:col-span-5">
              <SpatialFieldCanvas />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
