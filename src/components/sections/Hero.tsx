import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { identity } from "@/data";
import SpatialFieldCanvas from "@/components/SpatialFieldCanvas";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("work");
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 border-b border-rule"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Architectural Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-y-2 gap-x-6 pb-6 mb-8 sm:mb-12 border-b border-rule text-[11px] font-mono-spec uppercase tracking-[0.14em] text-ink-2"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-ink-0 font-medium">{identity.name}</span>
            <span className="text-ink-3">/</span>
            <span>{identity.disciplines.join(" · ")}</span>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span>{identity.coordinates}</span>
            <span className="text-ink-3">—</span>
            <span className="text-ink-0">PORTFOLIO ARCHIVE 2022–2025</span>
          </div>
        </motion.div>

        {/* Main 12-Column Swiss Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-start">
          {/* Left Column — Monumental Typography & Positioning */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="font-display text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[1.01] font-medium text-ink-0"
            >
              {identity.headlineLead}{" "}
              <em className="font-editorial italic font-normal text-signal pr-1">
                {identity.headlineAccent}
              </em>{" "}
              {identity.headlineTail}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
              className="mt-7 sm:mt-9 max-w-[58ch] text-[15px] sm:text-[17px] leading-[1.68] text-ink-1 font-normal"
            >
              {identity.statement}
            </motion.p>

            {/* Primary Actions & Direct Channels */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                id="hero-cta-work"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-2.5 px-5 py-3 text-xs font-mono-spec uppercase tracking-[0.14em] bg-[var(--ink-0)] text-[var(--surface-0)] hover:bg-[var(--signal)] hover:text-[#FAF8F3] transition-colors duration-300"
              >
                Explore Selected Work
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href={identity.cvPath}
                id="hero-cta-cv"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-spec uppercase tracking-[0.14em] border border-rule-strong text-ink-0 hover:border-[var(--signal)] hover:text-signal bg-surface-elevated/60 transition-colors duration-300"
              >
                Curriculum Vitae
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="flex items-center gap-1.5 sm:ml-2 pl-0 sm:pl-3 sm:border-l border-rule">
                <a
                  href={identity.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center border border-rule hover:border-rule-strong text-ink-1 hover:text-ink-0 bg-surface-elevated/50 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={identity.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center border border-rule hover:border-rule-strong text-ink-1 hover:text-ink-0 bg-surface-elevated/50 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${identity.socials.email}`}
                  aria-label="Email Shawn Gao"
                  className="inline-flex h-10 w-10 items-center justify-center border border-rule hover:border-rule-strong text-ink-1 hover:text-ink-0 bg-surface-elevated/50 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column — Interactive 3D Kinematic Spatial Instrument */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
            className="lg:col-span-5"
          >
            <SpatialFieldCanvas />
          </motion.div>
        </div>

        {/* Bottom 3-Pillar Interdisciplinary Practice Rail */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: EASE }}
          className="mt-14 sm:mt-16 lg:mt-20 pt-8 border-t border-rule grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {identity.pillars.map((pillar) => (
            <div key={pillar.index} className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5 text-[11px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
                <span className="text-signal">{pillar.index}</span>
                <span className="h-px flex-1 bg-[var(--rule-subtle)]" />
              </div>
              <h2 className="font-display text-base font-medium text-ink-0">
                {pillar.title}
              </h2>
              <p className="text-[13.5px] leading-relaxed text-ink-2">
                {pillar.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
