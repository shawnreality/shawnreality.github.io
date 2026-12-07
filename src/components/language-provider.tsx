import { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "zh";

interface LanguageProviderState {
  lang: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = "shawnreality-lang";

const LanguageContext = createContext<LanguageProviderState>({
  lang: "en",
  setLanguage: () => null,
  toggleLanguage: () => null,
});

export function LanguageProvider({
  children,
  defaultLanguage = "en",
}: {
  children: React.ReactNode;
  defaultLanguage?: Language;
}) {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === "undefined") return defaultLanguage;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "zh" || saved === "en" ? saved : defaultLanguage;
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title =
      lang === "zh"
        ? "SHAWN.REALITY — Shawn Gao | 人机交互、空间计算与具身智能"
        : "SHAWN.REALITY — Shawn Gao | HCI, Spatial Systems & Physical AI";
  }, [lang]);

  const value: LanguageProviderState = {
    lang,
    setLanguage: (next) => setLang(next),
    toggleLanguage: () => setLang((prev) => (prev === "en" ? "zh" : "en")),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
