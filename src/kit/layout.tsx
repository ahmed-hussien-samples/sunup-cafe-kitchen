import React, { useState } from "react";
import { Menu, Moon, Sun, X, Info } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "./lib/utils";
import { useLang, useTheme, type L } from "./i18n";
import credits from "../credits.json";

export function SampleBanner() {
  const { u } = useLang();
  return (
    <div className="bg-foreground text-background" role="note">
      <div className="container flex items-start gap-2 py-2 text-xs leading-relaxed sm:items-center sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden />
        <p>
          {u("banner")}{" "}
          <a href="#credits" className="font-semibold underline underline-offset-2">{u("credits")}</a>
        </p>
      </div>
    </div>
  );
}

export type NavItem = { id: string; label: L };

export function Header({ logo, nav, cta }: { logo: React.ReactNode; nav: NavItem[]; cta: { label: L; href: string } }) {
  const { t, u, lang, setLang } = useLang();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container flex h-16 items-center justify-between gap-3">
        <a href="#top" className="shrink-0" aria-label="Home">{logo}</a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-sm font-semibold hover:text-primary">{t(n.label)}</a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" onClick={() => setLang(lang === "en" ? "ar" : "en")} aria-label="Language">{u("toLang")}</Button>
          <Button variant="ghost" size="icon" onClick={toggle} aria-label={u("theme")}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button asChild className="hidden sm:inline-flex"><a href={cta.href}>{t(cta.label)}</a></Button>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label={u("menu")} aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background lg:hidden" aria-label="Mobile">
          <div className="container flex flex-col py-2">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="border-b border-border py-3 font-semibold last:border-0">{t(n.label)}</a>
            ))}
            <Button asChild className="my-3"><a href={cta.href} onClick={() => setOpen(false)}>{t(cta.label)}</a></Button>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Section({ id, className, children, tone = "default" }: { id?: string; className?: string; children: React.ReactNode; tone?: "default" | "muted" | "inverse" | "primary" }) {
  const tones = {
    default: "bg-background text-foreground",
    muted: "bg-muted text-foreground",
    inverse: "bg-foreground text-background",
    primary: "bg-primary text-primary-foreground",
  };
  return (
    <section id={id} className={cn("scroll-mt-16 py-14 sm:py-20", tones[tone], className)}>
      <div className="container">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, intro, center }: { eyebrow?: L; title: L; intro?: L; center?: boolean }) {
  const { t } = useLang();
  return (
    <div className={cn("mb-8 max-w-2xl sm:mb-12", center && "mx-auto text-center")}>
      {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">{t(eyebrow)}</p>}
      <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{t(title)}</h2>
      {intro && <p className="mt-3 text-base opacity-80 sm:text-lg">{t(intro)}</p>}
    </div>
  );
}

export function Credits() {
  const { t, u } = useLang();
  return (
    <section id="credits" className="scroll-mt-16 border-t border-border bg-muted py-10">
      <div className="container">
        <h2 className="font-display text-xl font-bold">{u("credits")}</h2>
        <p className="mt-1 text-sm opacity-80">{u("creditsIntro")}</p>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {credits.map((c) => (
            <li key={c.key} className="rounded-md border border-border bg-card p-3" dir="ltr">
              <a className="font-semibold underline underline-offset-2" href={c.source} target="_blank" rel="noreferrer">{c.title}</a>
              <div className="opacity-80">{c.author} · <a className="underline" href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a></div>
            </li>
          ))}
        </ul>
        <p className="sr-only">{t({ en: "", ar: "" })}</p>
      </div>
    </section>
  );
}

export function Footer({ logo, tagline, columns }: { logo: React.ReactNode; tagline: L; columns: { title: L; items: L[] }[] }) {
  const { t, u } = useLang();
  return (
    <footer className="bg-foreground py-12 text-background">
      <div className="container grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="text-background" style={{ "--mk2": "var(--background)" } as React.CSSProperties}>{logo}</div>
          <p className="mt-3 max-w-xs text-sm opacity-80">{t(tagline)}</p>
        </div>
        {columns.map((c, i) => (
          <div key={i}>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider opacity-70">{t(c.title)}</h3>
            <ul className="space-y-1.5 text-sm">
              {c.items.map((it, j) => <li key={j} dir="auto">{t(it)}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="container mt-10 border-t border-background/20 pt-5 text-xs opacity-80">
        {u("sampleFooter")} <a href="#credits" className="underline">{u("credits")}</a>
      </div>
    </footer>
  );
}
