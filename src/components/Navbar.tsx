"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

// Placeholder routes: single-page anchors for now. "Resume" stays a stub
// until we have a real file to link to.
const LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#" },
] as const;

// Active language: bold + underlined. Inactive: muted, brightening on hover.
const ACTIVE_LANG = "font-bold underline underline-offset-4";
const IDLE_LANG = "opacity-40 transition-opacity hover:opacity-70";

// Floating card for the section links. `hidden md:flex` supplies the display
// (a bare `flex` would fight `hidden` — the breakpoint decides, not both).
// The custom shadow is deliberately softer/diffuse than `shadow-md` so the
// card reads as floating rather than lifted; it's also near-invisible in dark
// mode, where the border + lighter fill do the separating instead.
const PILL =
  "absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 " +
  "items-center gap-6 rounded-lg border border-black/10 bg-white px-8 py-3 " +
  "text-sm shadow-[0_4px_14px_0_rgba(0,0,0,0.05)] md:flex " +
  "dark:border-white/10 dark:bg-[#1c1c1b]";

// Links: dark gray at rest, black on hover (mirrors the footer link treatment).
const NAV_LINK =
  "text-gray-600 transition-colors hover:text-black " +
  "dark:text-gray-400 dark:hover:text-white";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-black/10 bg-white/30 backdrop-blur-md dark:border-white/10 dark:bg-black/30">
      {/* `relative` anchors the absolutely-centred pill to this nav, and
          `justify-between` pins "Kent" and the toggle to the two edges. */}
      <nav className="relative flex items-center justify-between gap-4 px-4 py-3 font-mono sm:px-6">
        {/* Left: wordmark */}
        <Link href="/" className="text-lg font-bold tracking-tight">
          Kent
        </Link>

        {/* Middle: floating pill, dead-centre regardless of how wide the
            left and right elements are (absolute positioning takes it out of
            the flex flow, so justify-between only distributes the other two). */}
        <div className={PILL}>
          {LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={NAV_LINK}>
              {label}
            </a>
          ))}
        </div>

        {/* Right: language toggle — two buttons sharing global state */}
        <div className="flex items-center gap-1 rounded-full border border-black/15 px-2.5 py-1 text-xs font-medium tracking-wide dark:border-white/15">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            aria-label="English"
            aria-pressed={language === "en"}
            className={language === "en" ? ACTIVE_LANG : IDLE_LANG}
          >
            EN
          </button>

          <span aria-hidden="true" className="opacity-40">
            /
          </span>

          <button
            type="button"
            onClick={() => setLanguage("id")}
            aria-label="Bahasa Indonesia"
            aria-pressed={language === "id"}
            className={language === "id" ? ACTIVE_LANG : IDLE_LANG}
          >
            ID
          </button>
        </div>
      </nav>
    </header>
  );
}
