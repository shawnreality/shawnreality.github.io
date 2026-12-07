import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { type Project } from "@/data";
import { getPortfolioContent } from "@/data/zh";
import { useLanguage } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";
import SpatialFieldCanvas, {
  type ComputationalRenderMode,
} from "@/components/SpatialFieldCanvas";
import KineticRoleTyper from "@/components/KineticRoleTyper";
import { SCULPTURE_ORDER, type MorphSculptureId } from "@/lib/computationalMorphs";

interface HeroProps {
  onSelectProject: (project: Project) => void;
  onOpenCommand: () => void;
}

type CliOutputLine =
  | { id: string; kind: "echo"; text: string }
  | { id: string; kind: "text"; text: string; tone?: "default" | "muted" | "signal" | "ok" }
  | { id: string; kind: "meter"; label: string; filled: number; total: number; meta: string }
  | { id: string; kind: "project"; project: Project };

const EASE = [0.22, 1, 0.36, 1] as const;

const KNOWN_COMMANDS = [
  "help",
  "ls",
  "stack",
  "whoami",
  "hand",
  "xr",
  "optimus",
  "robot",
  "auto",
  "open 01",
  "open 02",
  "open 03",
  "open 04",
  "open 05",
  "mode hybrid",
  "mode ascii",
  "mode dot",
  "ascii",
  "dot",
  "hybrid",
  "cd work",
  "cd archive",
  "cd practice",
  "cd contact",
  "cv",
  "theme",
  "lang",
  "clear",
];

export default function Hero({ onSelectProject, onOpenCommand }: HeroProps) {
  const { lang, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { identity, projects, navLinks, capabilityPillars, copy } =
    getPortfolioContent(lang);
  const prefersReducedMotion = useReducedMotion();

  const heroRef = useRef<HTMLElement | null>(null);
  const shellContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const cmdSeqRef = useRef<number>(0);

  const [cliInput, setCliInput] = useState("");
  const [cliLines, setCliLines] = useState<CliOutputLine[]>([]);
  const [shellDisclosed, setShellDisclosed] = useState(false);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [renderMode, setRenderMode] = useState<ComputationalRenderMode>("hybrid");
  const [activeRoleIdx, setActiveRoleIdx] = useState<number>(0);
  const [lockedSculpture, setLockedSculpture] = useState<MorphSculptureId | null>(null);
  const [pulseNonce, setPulseNonce] = useState(0);

  const activeSculpture: MorphSculptureId =
    lockedSculpture ?? SCULPTURE_ORDER[activeRoleIdx % SCULPTURE_ORDER.length];

  const handleRoleChange = useCallback((idx: number) => {
    setActiveRoleIdx(idx);
  }, []);

  // Subtle scroll-linked calibration as the full-page CLI transitions into the webpage
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.986]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.74, 0.42]);
  const bridgeProgress = useTransform(scrollYProgress, [0, 0.7], [0.18, 1]);

  // Reset output scroll to top on fresh command output
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = 0;
    }
  }, [cliLines]);

  // Global "/" shortcut to focus & progressively disclose the CLI when at top of page
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "/" && !isTyping && window.scrollY < window.innerHeight * 0.65) {
        e.preventDefault();
        setShellDisclosed(true);
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  // Collapse starter hint bar when clicking outside if no output is active
  useEffect(() => {
    if (!shellDisclosed || cliLines.length > 0) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        shellContainerRef.current &&
        !shellContainerRef.current.contains(e.target as Node) &&
        !cliInput.trim()
      ) {
        setShellDisclosed(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [shellDisclosed, cliLines.length, cliInput]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const ghostSuggestion = useMemo(() => {
    const trimmed = cliInput.trimStart().toLowerCase();
    if (!trimmed) return "";
    const match = KNOWN_COMMANDS.find(
      (c) => c.startsWith(trimmed) && c !== trimmed
    );
    return match ? match.slice(trimmed.length) : "";
  }, [cliInput]);

  const dismissShell = () => {
    setCliLines([]);
    setCliInput("");
    setShellDisclosed(false);
    inputRef.current?.blur();
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    cmdSeqRef.current += 1;
    const uid = `cmd-${cmdSeqRef.current}`;
    const echo: CliOutputLine = { id: `${uid}-echo`, kind: "echo", text: cmd };

    setShellDisclosed(true);
    setCmdHistory((prev) => [cmd, ...prev.slice(0, 24)]);
    setHistoryIdx(-1);
    setPulseNonce((n) => n + 1);

    if (lower === "clear" || lower === "cls") {
      setCliLines([]);
      return;
    }

    if (lower === "help" || lower === "?") {
      const helpLines: CliOutputLine[] =
        lang === "zh"
          ? [
              echo,
              { id: `${uid}-h1`, kind: "text", text: "ls              列出全部 10 项作品（点击可打开）" },
              { id: `${uid}-h2`, kind: "text", text: "open <01-10>    打开对应编号案例研究" },
              { id: `${uid}-h3`, kind: "text", text: "stack           点阵矩阵展示核心能力与技术栈" },
              { id: `${uid}-h4`, kind: "text", text: "whoami          显示个人坐标、学历与跨学科定位" },
              { id: `${uid}-h5`, kind: "text", text: "hand · xr · optimus · auto   切换/同步右侧 3D 形态" },
              { id: `${uid}-h6`, kind: "text", text: "ascii · dot · hybrid         切换右侧计算图形渲染模式" },
              { id: `${uid}-h7`, kind: "text", text: "cd <work|archive|practice|contact> · cv · theme · lang", tone: "muted" },
            ]
          : [
              echo,
              { id: `${uid}-h1`, kind: "text", text: "ls              index all 10 works (clickable)" },
              { id: `${uid}-h2`, kind: "text", text: "open <01-10>    launch project case study" },
              { id: `${uid}-h3`, kind: "text", text: "stack           dot-matrix capability overview" },
              { id: `${uid}-h4`, kind: "text", text: "whoami          identity, degrees & coordinates" },
              { id: `${uid}-h5`, kind: "text", text: "hand · xr · optimus · auto   morph 3D sculpture form" },
              { id: `${uid}-h6`, kind: "text", text: "ascii · dot · hybrid         switch 3D field renderer" },
              { id: `${uid}-h7`, kind: "text", text: "cd <work|archive|practice|contact> · cv · theme · lang", tone: "muted" },
            ];
      setCliLines(helpLines);
      return;
    }

    if (lower === "ls" || lower === "dir") {
      setCliLines([
        echo,
        {
          id: `${uid}-ls-hdr`,
          kind: "text",
          text:
            lang === "zh"
              ? "编号  项目名称                              年份"
              : "NO.   PROJECT                               YEAR",
          tone: "muted",
        },
        ...projects.map((p): CliOutputLine => ({
          id: `${uid}-p-${p.id}`,
          kind: "project",
          project: p,
        })),
      ]);
      return;
    }

    if (lower === "whoami" || lower === "about") {
      setCliLines([
        echo,
        {
          id: `${uid}-w0`,
          kind: "text",
          text: `${identity.monogram} // ${identity.coordinates} · ${identity.location}`,
          tone: "signal",
        },
        {
          id: `${uid}-w1`,
          kind: "text",
          text: identity.disciplines.join("  ·  "),
        },
        {
          id: `${uid}-w2`,
          kind: "text",
          text:
            lang === "zh"
              ? "数字媒体硕士 (CDM: UBC/SFU/ECUAD/BCIT) · 计算机工学学士 (合肥工业大学)"
              : "MDM (CDM: UBC/SFU/ECUAD/BCIT) · B.Eng. CS (Hefei Univ. of Tech.)",
          tone: "muted",
        },
        {
          id: `${uid}-w3`,
          kind: "text",
          text:
            lang === "zh"
              ? "领域：VR/XR · Physical AI · HCI/HRI · 空间计算 · 全栈系统"
              : "DOMAINS: VR/XR · Physical AI · HCI/HRI · Spatial Computing · Full-Stack",
          tone: "ok",
        },
      ]);
      return;
    }

    if (lower === "stack" || lower === "skills") {
      const ratings = [7, 7, 6, 7];
      const conciseTitles =
        lang === "zh"
          ? [
              "01 空间计算与渲染引擎",
              "02 全栈软件与系统架构",
              "03 感知硬件与 Physical AI",
              "04 产品策略与交互设计",
            ]
          : [
              "01 Spatial & XR Engines",
              "02 Full-Stack & Systems",
              "03 Perception & Physical AI",
              "04 Product Strategy & UX",
            ];
      const conciseMeta = [
        "Unity · visionOS · RealityKit",
        "C# · TypeScript · Swift",
        "Python · YOLO-v5 · ESP32",
        "Figma · UX · Agile",
      ];
      setCliLines([
        echo,
        ...capabilityPillars.map((pillar, i): CliOutputLine => ({
          id: `${uid}-m-${pillar.id}`,
          kind: "meter",
          label: conciseTitles[i] ?? `${pillar.index} ${pillar.title}`,
          filled: ratings[i] ?? 6,
          total: 8,
          meta: conciseMeta[i] ?? pillar.tools.slice(0, 3).join(" · "),
        })),
      ]);
      return;
    }

    if (
      lower === "hand" ||
      lower === "morph hand" ||
      lower === "xr" ||
      lower === "vr" ||
      lower === "morph xr" ||
      lower === "optimus" ||
      lower === "robot" ||
      lower === "morph optimus" ||
      lower === "morph robot" ||
      lower === "auto" ||
      lower === "sync" ||
      lower === "morph auto"
    ) {
      if (lower.includes("auto") || lower.includes("sync")) {
        setLockedSculpture(null);
        setCliLines([
          echo,
          {
            id: `${uid}-morph-auto`,
            kind: "text",
            text: "[OK] MORPH -> AUTO-SYNC WITH ROLE TYPER",
            tone: "ok",
          },
        ]);
      } else {
        const nextForm: MorphSculptureId = lower.includes("hand")
          ? "hand"
          : lower.includes("xr") || lower.includes("vr")
            ? "xr"
            : "optimus";
        setLockedSculpture(nextForm);
        setCliLines([
          echo,
          {
            id: `${uid}-morph`,
            kind: "text",
            text: `[OK] MORPH -> ${nextForm.toUpperCase()} (LOCKED · TYPE 'auto' TO SYNC)`,
            tone: "ok",
          },
        ]);
      }
      return;
    }

    if (
      lower === "ascii" ||
      lower === "mode ascii" ||
      lower === "dot" ||
      lower === "matrix" ||
      lower === "mode dot" ||
      lower === "mode matrix" ||
      lower === "hybrid" ||
      lower === "mode hybrid"
    ) {
      const nextMode: ComputationalRenderMode =
        lower.includes("ascii")
          ? "ascii"
          : lower.includes("dot") || lower.includes("matrix")
            ? "dot"
            : "hybrid";
      setRenderMode(nextMode);
      setCliLines([
        echo,
        {
          id: `${uid}-mode`,
          kind: "text",
          text: `[OK] FIELD.RENDERER -> ${nextMode.toUpperCase()}`,
          tone: "ok",
        },
      ]);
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
        setCliLines([
          echo,
          {
            id: `${uid}-open-ok`,
            kind: "text",
            text: `[OK] OPENING ${found.index} // ${found.title}`,
            tone: "ok",
          },
        ]);
        onSelectProject(found);
      } else {
        setCliLines([
          echo,
          {
            id: `${uid}-open-err`,
            kind: "text",
            text: `[ERR] project not found: "${arg}" — try 'ls'`,
            tone: "signal",
          },
        ]);
      }
      return;
    }

    if (
      lower.startsWith("cd ") ||
      lower === "work" ||
      lower === "archive" ||
      lower === "practice" ||
      lower === "contact"
    ) {
      const target = lower.startsWith("cd ")
        ? lower.slice(3).trim().replace(/^(\.\/|#)/, "")
        : lower;
      const validIds = ["work", "archive", "practice", "contact"];
      const matched = validIds.find((id) => target.includes(id));
      if (matched) {
        setCliLines([
          echo,
          {
            id: `${uid}-cd`,
            kind: "text",
            text: `[NAV] -> ./${matched}`,
            tone: "ok",
          },
        ]);
        scrollToSection(matched);
      } else {
        setCliLines([
          echo,
          {
            id: `${uid}-cd-err`,
            kind: "text",
            text: `[ERR] unknown route: ${target} (work | archive | practice | contact)`,
            tone: "signal",
          },
        ]);
      }
      return;
    }

    if (lower === "theme") {
      toggleTheme();
      setCliLines([
        echo,
        {
          id: `${uid}-theme`,
          kind: "text",
          text: `[OK] SURFACE -> ${theme === "dark" ? "ARCHIVAL STONE" : "OPTICAL CARBON"}`,
          tone: "ok",
        },
      ]);
      return;
    }

    if (lower === "lang" || lower === "zh" || lower === "en") {
      toggleLanguage();
      setCliLines([
        echo,
        {
          id: `${uid}-lang`,
          kind: "text",
          text: `[OK] LOCALE -> ${lang === "en" ? "ZH-CN" : "EN-US"}`,
          tone: "ok",
        },
      ]);
      return;
    }

    if (lower === "cv" || lower === "resume") {
      window.open(identity.cvPath, "_blank", "noopener,noreferrer");
      setCliLines([
        echo,
        {
          id: `${uid}-cv`,
          kind: "text",
          text: "[OK] LAUNCHED Shawn_Gao_CV.pdf",
          tone: "ok",
        },
      ]);
      return;
    }

    setCliLines([
      echo,
      {
        id: `${uid}-unk`,
        kind: "text",
        text: `[ERR] unknown command "${cmd}" — try 'help'`,
        tone: "signal",
      },
    ]);
  };

  const handleCliSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(cliInput);
    setCliInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      dismissShell();
    } else if (e.key === "Tab" && ghostSuggestion) {
      e.preventDefault();
      setCliInput((prev) => prev + ghostSuggestion);
    } else if (e.key === "ArrowUp") {
      if (cmdHistory.length === 0) return;
      e.preventDefault();
      const nextIdx = Math.min(cmdHistory.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setCliInput(cmdHistory[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setCliInput("");
      } else {
        e.preventDefault();
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setCliInput(cmdHistory[nextIdx] ?? "");
      }
    }
  };

  const starterCommands = ["ls", "stack", "whoami", "ascii", "dot"];
  const hasOutput = cliLines.length > 0;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative bg-surface-0 border-b border-rule overflow-x-clip"
    >
      {/* Full-Viewport Seamless CLI Environment */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: stageY, scale: stageScale, opacity: stageOpacity }
        }
        className="min-h-[100svh] flex flex-col justify-between will-change-transform"
      >
        {/* BAND A — Whisper-Quiet Integrated CLI Top Rail */}
        <div className="w-full border-b border-rule bg-surface-0/95">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-12 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setShellDisclosed(true);
                inputRef.current?.focus();
              }}
              className="flex items-center gap-2.5 text-[11px] font-mono-spec text-ink-2 hover:text-ink-0 transition-colors cursor-pointer shrink-0"
            >
              <span className="h-2 w-2 bg-signal inline-block" aria-hidden="true" />
              <span className="text-ink-0">shawn@reality</span>
              <span className="text-ink-3 hidden sm:inline">~</span>
            </button>

            <nav
              aria-label="Terminal quick navigation"
              className="hidden md:flex items-center gap-2"
            >
              {navLinks.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="group px-2.5 py-1 text-[11px] font-mono-spec text-ink-2 hover:text-ink-0 transition-colors inline-flex items-center gap-1"
                >
                  <span className="text-ink-3 group-hover:text-signal transition-colors">
                    0{idx + 1}/
                  </span>
                  <span className="uppercase tracking-[0.05em]">{link.name}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open quick index"
                className="hidden sm:inline-flex h-7 items-center px-2 text-[10.5px] font-mono-spec text-ink-3 hover:text-ink-0 transition-colors cursor-pointer"
              >
                ⌘K
              </button>

              <button
                type="button"
                id="hero-lang-toggle"
                onClick={toggleLanguage}
                aria-label={copy.nav.switchLangLabel}
                title={copy.nav.switchLangLabel}
                className="inline-flex h-7 items-center gap-1 px-2 border border-rule hover:border-rule-strong text-[10.5px] font-mono-spec tracking-[0.05em] transition-colors cursor-pointer"
              >
                <span className={lang === "en" ? "text-ink-0" : "text-ink-3"}>EN</span>
                <span className="text-ink-3">/</span>
                <span className={lang === "zh" ? "text-signal" : "text-ink-3"}>中</span>
              </button>

              <button
                type="button"
                id="hero-theme-toggle"
                onClick={toggleTheme}
                aria-label={
                  theme === "light" ? copy.nav.switchToDark : copy.nav.switchToLight
                }
                className="inline-flex h-7 w-7 items-center justify-center border border-rule hover:border-rule-strong text-ink-1 hover:text-ink-0 transition-colors cursor-pointer"
              >
                {theme === "light" ? (
                  <Moon className="h-3.5 w-3.5" />
                ) : (
                  <Sun className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* BAND B — Spacious Full-Page Swiss 12-Column Integrated CLI Stage */}
        <div className="flex-1 w-full flex">
          <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[var(--rule-subtle)]">
            {/* LEFT 7 COLUMNS — Calm Editorial Monument + Progressively Disclosed CLI */}
            <div className="lg:col-span-7 px-5 sm:px-10 lg:px-14 xl:px-16 py-10 sm:py-14 lg:py-16 flex flex-col justify-center">
              <div className="max-w-[600px] w-full">
                {/* 1. Minimal Typographic Identity Anchor */}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, ease: EASE }}
                  className="flex items-center gap-2 text-[11px] font-mono-spec text-ink-3 mb-4"
                >
                  <span className="text-signal">❯</span>
                  <span>whoami</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.05, ease: EASE }}
                  className="type-hero text-[clamp(3.3rem,6.8vw,6rem)] text-ink-0"
                >
                  {identity.name}
                  <span className="font-pixel-square text-signal">.</span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: 0.12, ease: EASE }}
                  className={`mt-5 sm:mt-6 min-h-[2.2rem] sm:min-h-[2.6rem] flex flex-wrap items-baseline leading-[1.3] ${
                    lang === "en"
                      ? "font-pixel-grid text-[clamp(1.22rem,2.3vw,1.88rem)] tracking-[0.02em] [word-spacing:0.1em] gap-x-[0.38em]"
                      : "text-[clamp(1.2rem,2.2vw,1.78rem)] gap-x-[0.24em]"
                  }`}
                >
                  <span
                    className={
                      lang === "zh"
                        ? "type-lead tracking-[0.02em] text-ink-2"
                        : "text-ink-2"
                    }
                  >
                    {copy.hero.iamPrefix}
                  </span>
                  <KineticRoleTyper
                    key={lang}
                    roles={copy.hero.typedRoles}
                    onRoleChange={handleRoleChange}
                    className={
                      lang === "en"
                        ? "text-ink-0"
                        : "type-project tracking-[0.015em] [word-spacing:0.08em] text-ink-0"
                    }
                  />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
                  className="mt-4 type-lead text-[15px] sm:text-[16.5px] text-ink-2 max-w-[46ch]"
                >
                  {lang === "zh"
                    ? "探索人与空间计算、具身智能机器的交互边界。"
                    : "Designing human–machine interfaces across spatial computing & physical AI."}
                </motion.p>

                {/* 2. Progressively Disclosed Borderless CLI Shell */}
                <motion.div
                  ref={shellContainerRef}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.46, delay: 0.24, ease: EASE }}
                  className="mt-10 sm:mt-12"
                >
                  {/* Single Calm Hairline Prompt */}
                  <form
                    onSubmit={handleCliSubmit}
                    onClick={() => {
                      setShellDisclosed(true);
                      inputRef.current?.focus();
                    }}
                    className={`flex items-center gap-3 pb-3 border-b transition-colors cursor-text ${
                      shellDisclosed || hasOutput
                        ? "border-signal"
                        : "border-rule-strong hover:border-ink-2"
                    }`}
                  >
                    <span className="font-mono-spec text-xs text-signal select-none shrink-0">
                      ❯
                    </span>

                    <div className="relative flex-1 min-w-0 flex items-center">
                      <input
                        ref={inputRef}
                        id="hero-cli-input"
                        type="text"
                        value={cliInput}
                        onFocus={() => setShellDisclosed(true)}
                        onChange={(e) => {
                          setCliInput(e.target.value);
                          if (!shellDisclosed) setShellDisclosed(true);
                        }}
                        onKeyDown={handleKeyDown}
                        spellCheck={false}
                        autoComplete="off"
                        autoCapitalize="off"
                        placeholder={copy.hero.cliPlaceholder}
                        aria-label="Interactive portfolio CLI"
                        className="w-full bg-transparent font-mono-spec text-[12.5px] text-ink-0 placeholder:text-ink-3 focus:outline-none"
                      />
                      {ghostSuggestion && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 top-0 bottom-0 flex items-center font-mono-spec text-[12.5px] whitespace-pre"
                        >
                          <span className="invisible">{cliInput}</span>
                          <span className="text-ink-3">{ghostSuggestion}</span>
                          <span className="ml-2 text-[9px] px-1 border border-rule text-ink-3 uppercase">
                            TAB
                          </span>
                        </span>
                      )}
                    </div>

                    {hasOutput ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          dismissShell();
                        }}
                        aria-label="Clear terminal output"
                        className="inline-flex items-center gap-1 font-mono-spec text-[10px] uppercase tracking-[0.08em] text-ink-3 hover:text-ink-0 transition-colors cursor-pointer shrink-0"
                      >
                        <span>clear</span>
                        <X className="h-3 w-3" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (shellDisclosed) {
                            runCommand("help");
                          } else {
                            setShellDisclosed(true);
                            inputRef.current?.focus();
                          }
                        }}
                        className="font-mono-spec text-[10.5px] tracking-[0.06em] text-ink-3 hover:text-signal transition-colors cursor-pointer shrink-0"
                      >
                        {shellDisclosed ? "help" : "shell ▾"}
                      </button>
                    )}
                  </form>

                  {/* Stage 1 Disclosure: Whisper-Quiet Inline Starter Commands (only when focused/expanded) */}
                  <AnimatePresence initial={false}>
                    {(shellDisclosed || hasOutput) && (
                      <motion.div
                        key="cli-disclosure"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-spec">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-3">
                            {starterCommands.map((cmd, idx) => (
                              <span key={cmd} className="inline-flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => runCommand(cmd)}
                                  className="text-ink-2 hover:text-signal transition-colors cursor-pointer"
                                >
                                  {cmd}
                                </button>
                                {idx < starterCommands.length - 1 && (
                                  <span aria-hidden="true" className="text-ink-3/50">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                          <span className="hidden sm:inline text-[10px] text-ink-3 uppercase tracking-[0.08em]">
                            ESC
                          </span>
                        </div>

                        {/* Stage 2 Disclosure: Clean Terminal Output Drawer (only after running a command) */}
                        <AnimatePresence initial={false}>
                          {hasOutput && (
                            <motion.div
                              key="cli-output-panel"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.26, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <div
                                ref={outputRef}
                                className="mt-3.5 pt-3.5 border-t border-rule max-h-[196px] overflow-y-auto font-mono-spec text-[11.5px] leading-[1.7] space-y-1 pr-1"
                              >
                                {cliLines.map((line) => {
                                  if (line.kind === "echo") {
                                    return (
                                      <div
                                        key={line.id}
                                        className="flex items-center gap-2 text-ink-2 pb-1"
                                      >
                                        <span className="text-signal">❯</span>
                                        <span className="text-ink-0">{line.text}</span>
                                      </div>
                                    );
                                  }

                                  if (line.kind === "project") {
                                    return (
                                      <button
                                        key={line.id}
                                        type="button"
                                        onClick={() => onSelectProject(line.project)}
                                        className="w-full text-left flex items-center justify-between gap-3 py-0.5 px-1.5 -mx-1.5 hover:bg-surface-1 text-ink-1 hover:text-ink-0 transition-colors cursor-pointer group"
                                      >
                                        <span className="flex items-center gap-3 min-w-0">
                                          <span className="text-signal shrink-0">
                                            {line.project.index}
                                          </span>
                                          <span className="truncate group-hover:text-signal transition-colors">
                                            {line.project.title}
                                          </span>
                                        </span>
                                        <span className="text-[10.5px] text-ink-3 shrink-0 flex items-center gap-1.5">
                                          <span className="hidden sm:inline">
                                            {line.project.year}
                                          </span>
                                          <ArrowUpRight className="h-3 w-3 text-ink-3 group-hover:text-signal" />
                                        </span>
                                      </button>
                                    );
                                  }

                                  if (line.kind === "meter") {
                                    const filledDots = "●".repeat(line.filled);
                                    const emptyDots = "○".repeat(
                                      Math.max(0, line.total - line.filled)
                                    );
                                    return (
                                      <div
                                        key={line.id}
                                        className="grid grid-cols-12 gap-2 items-center py-0.5"
                                      >
                                        <span className="col-span-5 text-ink-0 truncate">
                                          {line.label}
                                        </span>
                                        <span className="col-span-3 tracking-[0.14em] text-[10px]">
                                          <span className="text-signal">{filledDots}</span>
                                          <span className="text-ink-3">{emptyDots}</span>
                                        </span>
                                        <span className="col-span-4 text-[10px] text-ink-2 truncate text-right">
                                          {line.meta}
                                        </span>
                                      </div>
                                    );
                                  }

                                  const toneClass =
                                    line.tone === "signal"
                                      ? "text-signal"
                                      : line.tone === "ok"
                                        ? "text-terminal-ok"
                                        : line.tone === "muted"
                                          ? "text-ink-3"
                                          : "text-ink-1";
                                  return (
                                    <div
                                      key={line.id}
                                      className={`whitespace-pre-wrap break-words ${toneClass}`}
                                    >
                                      {line.text}
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* 3. Uncluttered Primary Actions (Single Strong CTA + Quiet Editorial Links) */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
                  className="mt-10 sm:mt-12 flex flex-wrap items-center gap-6"
                >
                  <a
                    href="#work"
                    id="hero-cta-work"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("work");
                    }}
                    className="group inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-mono-spec uppercase tracking-[0.07em] bg-ink-0 text-surface-0 hover:bg-signal hover:text-[#0C0C0B] transition-colors"
                  >
                    <span>{copy.hero.ctaWork}</span>
                    <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={identity.cvPath}
                    id="hero-cta-cv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial text-xs font-mono-spec uppercase tracking-[0.07em] text-ink-1 hover:text-signal transition-colors"
                  >
                    <span>{copy.hero.ctaCv}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <div className="flex items-center gap-3.5 sm:ml-auto text-ink-3">
                    <a
                      href={identity.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="hover:text-ink-0 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={identity.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="hover:text-ink-0 transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={`mailto:${identity.socials.email}`}
                      aria-label="Email Shawn Gao"
                      className="hover:text-ink-0 transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* RIGHT 5 COLUMNS — Full-Height Computational ASCII × Dot Matrix Instrument */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="lg:col-span-5 p-5 sm:p-8 lg:p-9 flex flex-col border-t lg:border-t-0 border-rule bg-surface-1/20"
            >
              <SpatialFieldCanvas
                sculpture={activeSculpture}
                isAutoSync={lockedSculpture === null}
                onSelectSculpture={(id) => {
                  setLockedSculpture((prev) => (prev === id ? null : id));
                }}
                onResumeAutoSync={() => setLockedSculpture(null)}
                mode={renderMode}
                onModeChange={setRenderMode}
                pulseNonce={pulseNonce}
                className="flex-1"
              />
            </motion.div>
          </div>
        </div>

        {/* BAND C — Minimal Bottom Datum & Scroll Handoff Bar */}
        <div className="w-full border-t border-rule bg-surface-0/95">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-11 flex items-center justify-between gap-4 text-[10px] font-mono-spec text-ink-2">
            <span className="hidden sm:inline-flex items-center gap-2 text-ink-3 tracking-[0.08em]">
              <span className="h-1.5 w-1.5 bg-terminal-ok inline-block" aria-hidden="true" />
              <span>{identity.location}</span>
            </span>

            <button
              type="button"
              onClick={() => scrollToSection("work")}
              className="mx-auto sm:mx-0 group inline-flex items-center gap-2 text-ink-2 hover:text-signal uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <span>{copy.hero.scrollCue}</span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex"
              >
                <ArrowDown className="h-3 w-3 text-signal" />
              </motion.span>
            </button>

            <span className="hidden md:inline text-ink-3 tracking-[0.08em]">
              {identity.coordinates}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Scroll Handoff Architectural Datum Bridge (CLI -> Editorial Exhibition) */}
      <div className="relative w-full border-t border-rule bg-surface-1/45 dot-matrix-fine overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-2.5 flex items-center justify-between gap-4 text-[10px] font-mono-spec text-ink-3 uppercase tracking-[0.12em]">
          <div className="flex items-center gap-2.5">
            <span className="font-pixel-grid text-xs text-signal">00</span>
            <span>──▶</span>
            <span className="font-pixel-grid text-xs text-ink-0">01</span>
            <span className="hidden sm:inline text-ink-2 ml-2">
              {copy.hero.transitionBridge}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline">10 WORKS · 2022–2025</span>
            <div className="w-20 sm:w-28 h-[2px] bg-[var(--rule-subtle)] overflow-hidden">
              <motion.div
                style={prefersReducedMotion ? undefined : { scaleX: bridgeProgress }}
                className="h-full bg-signal origin-left"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
