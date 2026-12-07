"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import german from "@/content/german.json";
type Language = "de" | "en";
const Context = createContext<{ language: Language; setLanguage: (value: Language) => void }>({ language: "de", setLanguage: () => {} });
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setState] = useState<Language>("de");
  useEffect(() => { if (localStorage.getItem("portfolio-language") === "en") setState("en"); }, []);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function setLanguage(value: Language) {
    if (value === language) return;
    const update = () => { setState(value); localStorage.setItem("portfolio-language", value); };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => flushSync(update));
    } else {
      update();
    }
  }
  return <Context.Provider value={{ language, setLanguage }}>{children}</Context.Provider>;
}
export function useLanguage() { return useContext(Context); }
export function useTranslation() {
  const { language } = useLanguage();
  return (text: string) => language === "de" ? ((german as Record<string, string>)[text.trim().replace(/\s+/g, " ")] || text) : text;
}
export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return <div className="language-toggle" role="group" aria-label="Sprache / Language" data-language={language}>{(["de", "en"] as const).map(value => <button key={value} type="button" lang={value} aria-pressed={language === value} onClick={() => setLanguage(value)}>{value.toUpperCase()}</button>)}</div>;
}
