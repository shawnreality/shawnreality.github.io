import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, Send } from "lucide-react";
import { identity } from "@/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${identity.socials.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const sender = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "Portfolio Inquiry").trim();
    const message = String(formData.get("message") ?? "").trim();

    window.location.href = `mailto:${identity.socials.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(`${message}\n\n— Sent from ${sender}`)}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="pt-20 sm:pt-28 pb-10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 sm:pb-20 border-b border-rule">
          {/* Left Invitation & Direct Channels */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center gap-3 text-[11px] font-mono-spec uppercase tracking-[0.16em] text-ink-2 mb-4">
                <span className="text-signal">04</span>
                <span>Initiate Collaboration</span>
              </div>
              <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[1.03] font-medium text-ink-0">
                Let&rsquo;s build the next{" "}
                <em className="font-editorial italic font-normal text-signal">
                  meaningful
                </em>{" "}
                interface.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.72] text-ink-1 max-w-[52ch]">
                Open to conversations around HCI engineering, full-stack product design &amp;
                development, spatial computing, and Physical AI product roles.
              </p>
            </div>

            {/* Direct Email Bar with One-Click Copy */}
            <div className="space-y-4">
              <div className="p-4 sm:p-5 border border-rule-strong bg-surface-elevated flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono-spec uppercase tracking-[0.15em] text-ink-2 mb-1">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${identity.socials.email}`}
                    className="font-display text-lg sm:text-xl font-medium text-ink-0 hover:text-signal transition-colors break-all"
                  >
                    {identity.socials.email}
                  </a>
                </div>
                <button
                  type="button"
                  id="contact-copy-email"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-mono-spec uppercase tracking-[0.12em] border border-rule hover:border-[var(--signal)] bg-surface-0 text-ink-0 hover:text-signal transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Channel Links */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={identity.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3.5 border border-rule hover:border-rule-strong bg-surface-elevated/60 flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-0">
                    <Linkedin className="h-3.5 w-3.5 text-ink-2 group-hover:text-signal transition-colors" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-3 group-hover:text-signal transition-colors" />
                </a>

                <a
                  href={identity.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3.5 border border-rule hover:border-rule-strong bg-surface-elevated/60 flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-0">
                    <Github className="h-3.5 w-3.5 text-ink-2 group-hover:text-signal transition-colors" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-3 group-hover:text-signal transition-colors" />
                </a>

                <a
                  href={identity.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3.5 border border-rule hover:border-rule-strong bg-surface-elevated/60 flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-0">
                    <FileText className="h-3.5 w-3.5 text-ink-2 group-hover:text-signal transition-colors" />
                    Resume PDF
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-3 group-hover:text-signal transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Streamlined Direct Inquiry Composer */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 border border-rule bg-surface-elevated space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-rule">
                <span className="font-display text-lg font-medium text-ink-0">
                  Direct Note
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
                  <Mail className="h-3 w-3 text-signal" />
                  Opens Mail Client
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-surface-0 border border-rule focus:border-[var(--signal)] text-ink-0 placeholder:text-ink-3 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2 mb-2"
                  >
                    Topic
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Role, Project, or Collaboration"
                    className="w-full px-3.5 py-2.5 text-sm bg-surface-0 border border-rule focus:border-[var(--signal)] text-ink-0 placeholder:text-ink-3 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share context about your team, product, or idea..."
                  className="w-full px-3.5 py-2.5 text-sm bg-surface-0 border border-rule focus:border-[var(--signal)] text-ink-0 placeholder:text-ink-3 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                id="contact-submit"
                className="w-full py-3 px-5 inline-flex items-center justify-center gap-2 text-xs font-mono-spec uppercase tracking-[0.14em] bg-[var(--ink-0)] text-[var(--surface-0)] hover:bg-[var(--signal)] hover:text-[#FAF8F3] transition-colors duration-300 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{submitted ? "Draft Opened in Mail Client" : "Compose Email"}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Architectural Colophon Footer */}
        <footer className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono-spec uppercase tracking-[0.13em] text-ink-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-ink-0 font-medium">{identity.monogram}</span>
            <span className="text-ink-3">/</span>
            <span>© {new Date().getFullYear()} {identity.name}</span>
            <span className="text-ink-3">/</span>
            <span>{identity.location}</span>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-ink-1 hover:text-signal transition-colors cursor-pointer"
          >
            <span>Return to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
