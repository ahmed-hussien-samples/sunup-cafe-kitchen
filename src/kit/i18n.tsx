import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type L = { en: string; ar: string };
export type Lang = "en" | "ar";

const ui = {
  banner: {
    en: "Sample website template. Business names, prices, reviews and contact details are fictional. Photos are real and licensed (see credits).",
    ar: "قالب موقع تجريبي. أسماء الأنشطة والأسعار والآراء وبيانات التواصل كلها وهمية. الصور حقيقية ومرخّصة (راجع الحقوق).",
  },
  credits: { en: "Photo credits", ar: "حقوق الصور" },
  creditsIntro: {
    en: "All photos are from Wikimedia Commons under open licenses. Each file links to its source page.",
    ar: "كل الصور من ويكيميديا كومنز بتراخيص مفتوحة. كل ملف يرتبط بصفحة مصدره.",
  },
  toLang: { en: "العربية", ar: "English" },
  theme: { en: "Toggle dark mode", ar: "تبديل الوضع الداكن" },
  menu: { en: "Menu", ar: "القائمة" },
  sampleSent: {
    en: "Thanks. This is a sample form, so nothing was sent.",
    ar: "شكرًا. هذا نموذج تجريبي، لذلك لم يتم إرسال أي شيء.",
  },
  by: { en: "by", ar: "بواسطة" },
  license: { en: "License", ar: "الترخيص" },
  sampleFooter: { en: "Sample template, not a real business.", ar: "قالب تجريبي، وليس نشاطًا حقيقيًا." },
} satisfies Record<string, L>;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (v: L) => string; u: (k: keyof typeof ui) => string; n: (x: number) => string; dir: "ltr" | "rtl" };
const LangCtx = createContext<Ctx>(null as never);
export const useLang = () => useContext(LangCtx);

const param = (k: string) => new URLSearchParams(window.location.search).get(k);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const p = param("lang");
    if (p === "ar" || p === "en") return p;
    return (localStorage.getItem("lang") as Lang) || "en";
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);
  const value = useMemo<Ctx>(() => {
    const nf = new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US");
    return { lang, setLang, t: (v) => v[lang], u: (k) => ui[k][lang], n: (x) => nf.format(x), dir: lang === "ar" ? "rtl" : "ltr" };
  }, [lang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

type Theme = "light" | "dark";
const ThemeCtx = createContext<{ theme: Theme; toggle: () => void }>(null as never);
export const useTheme = () => useContext(ThemeCtx);
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const p = param("theme");
    if (p === "light" || p === "dark") return p;
    const s = localStorage.getItem("theme") as Theme | null;
    return s || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return <ThemeCtx.Provider value={{ theme, toggle: () => setTheme(theme === "dark" ? "light" : "dark") }}>{children}</ThemeCtx.Provider>;
}
