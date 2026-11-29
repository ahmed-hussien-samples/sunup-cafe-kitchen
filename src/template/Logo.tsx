import { useLang } from "../kit/i18n";

/** Sunup mark: a half-disc sun rising over a bowl-shaped half-disc on a saucer line. Two solid shapes, no text. */
export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Sunup logo" fill="none">
      <path d="M17 28a15 15 0 0 1 30 0Z" style={{ fill: "rgb(var(--sun))" }} />
      <path d="M8 33h48a24 24 0 0 1-48 0Z" fill="currentColor" />
      <rect x="18" y="60" width="28" height="4" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  const { lang } = useLang();
  return (
    <span className={"inline-flex items-center gap-2.5 " + (className || "")}>
      <Mark />
      <span className="font-display text-xl font-bold leading-none">{lang === "ar" ? "شروق" : "Sunup"}</span>
    </span>
  );
}
