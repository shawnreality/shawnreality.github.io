import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Send } from "lucide-react";
import { getPortfolioContent } from "@/data/zh";
import { useLanguage } from "@/components/language-provider";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const { lang } = useLanguage();
  const { identity, copy } = getPortfolioContent(lang);
  const t = copy.contact;

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`mailto:${identity.socials.email}`, "_self");
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const sender = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "Portfolio Inquiry").trim();
    const message = String(formData.get("message") ?? "").trim();

    window.open(
      `mailto:${identity.socials.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`${message}\n\n— Sent from ${sender}`)}`,
      "_self"
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="pt-20 sm:pt-24 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-rule"
        >
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-pixel-grid text-xl text-signal">04</span>
                <h2 className="type-section text-3xl sm:text-5xl text-ink-0">
                  {t.sectionLabel}
                </h2>
              </div>
              <p className="type-lead text-[15px] text-ink-1 max-w-[46ch]">
                {t.body}
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 border border-rule-strong bg-surface-elevated flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${identity.socials.email}`}
                  className="font-mono-spec text-base sm:text-lg text-ink-0 hover:text-signal transition-colors break-all"
                >
                  {identity.socials.email}
                </a>
                <button
                  type="button"
                  id="contact-copy-email"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono-spec uppercase border border-rule hover:border-signal bg-surface-0 text-ink-0 hover:text-signal transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t.copied : t.copy}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={identity.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 border border-rule hover:border-signal bg-surface-elevated/60 flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-mono-spec text-ink-1 group-hover:text-ink-0">
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3 w-3 text-ink-3 group-hover:text-signal" />
                </a>

                <a
                  href={identity.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 border border-rule hover:border-signal bg-surface-elevated/60 flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-mono-spec text-ink-1 group-hover:text-ink-0">
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3 w-3 text-ink-3 group-hover:text-signal" />
                </a>

                <a
                  href={identity.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 border border-rule hover:border-signal bg-surface-elevated/60 flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-mono-spec text-ink-1 group-hover:text-ink-0">
                    <FileText className="h-3.5 w-3.5" />
                    {t.resumePdf}
                  </span>
                  <ArrowUpRight className="h-3 w-3 text-ink-3 group-hover:text-signal" />
                </a>
              </div>
            </div>
          </div>

          {/* Streamlined Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="p-6 border border-rule bg-surface-elevated space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] font-mono-spec uppercase text-ink-2 mb-1.5"
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={t.emailPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-surface-0 border border-rule focus:border-signal text-ink-0 placeholder:text-ink-3 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[10px] font-mono-spec uppercase text-ink-2 mb-1.5"
                  >
                    {t.topicLabel}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder={t.topicPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-surface-0 border border-rule focus:border-signal text-ink-0 placeholder:text-ink-3 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-mono-spec uppercase text-ink-2 mb-1.5"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder={t.messagePlaceholder}
                  className="w-full px-3 py-2 text-sm bg-surface-0 border border-rule focus:border-signal text-ink-0 placeholder:text-ink-3 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                id="contact-submit"
                className="w-full py-2.5 px-5 inline-flex items-center justify-center gap-2 text-xs font-mono-spec uppercase bg-ink-0 text-surface-0 hover:bg-signal hover:text-[#0C0C0B] transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{submitted ? t.composedBtn : t.composeBtn}</span>
              </button>
            </form>
          </div>
        </motion.div>

        <footer className="pt-7 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-spec text-ink-2">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-signal inline-block" />
            <span>
              {identity.monogram} · © {new Date().getFullYear()} {identity.name}
            </span>
          </span>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-1.5 text-ink-2 hover:text-signal transition-colors cursor-pointer"
          >
            <span>{t.returnTop}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
