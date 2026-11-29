"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

// Single-page anchors. These stay plain `<a>` tags on purpose: a Next.js
// <Link> would run them through the router instead of the browser's native
// fragment navigation, and the smooth scroll lives in globals.css on that
// native path.
const LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

// Shared hit area for the nav links (About, Work, Contact).
const TAB =
  "rounded-md px-4 py-1.5 transition-colors hover:bg-gray-200 dark:hover:bg-gray-800";

// Smaller hit area for the EN/ID buttons so the language pill stays compact.
const LANG_TAB =
  "rounded-md px-2.5 py-1.5 transition-colors hover:bg-gray-200 dark:hover:bg-gray-800";

// Active language: gray-900 (white in dark) + bold + underlined, so the
// current choice is unmistakable. Inactive: muted by opacity, brightening on
// hover.
const ACTIVE_LANG =
  LANG_TAB +
  " text-gray-900 font-bold underline underline-offset-4 " +
  "transition-colors dark:text-white";
const IDLE_LANG =
  LANG_TAB + " text-gray-900 opacity-40 transition-all hover:opacity-70 dark:text-white";

// Card treatment shared by the centre pill and the language toggle.
// Resting `shadow-sm` lifts to `shadow-md` on hover.
const CARD =
  "rounded-lg border border-black/10 bg-white shadow-sm hover:shadow-md " +
  "dark:border-white/10 dark:bg-[#1c1c1b]";

// Floating card for the section links (desktop only).
const PILL =
  "absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 " +
  "items-center gap-2 px-3 py-1 text-base transition-shadow duration-300 md:flex " +
  CARD;

// Toggle card: compact gap and padding so the EN/ID pill stays narrow.
// Fixed `h-10` to match the hamburger height exactly.
const LANG_CARD =
  "flex h-10 items-center justify-center gap-1 px-2 text-base font-medium " +
  "tracking-wide transition-shadow duration-300 " +
  CARD;

// Hamburger: `md:hidden` so it never competes with the centre pill.
// Fixed `h-10 w-10` square to match the language pill height exactly.
const HAMBURGER =
  "flex h-10 w-10 items-center justify-center transition-all duration-300 " +
  "hover:opacity-70 md:hidden " +
  CARD;

// Nav links: gray-900 at rest (white in dark). The gray rectangle is the only
// hover feedback — the text stays dark, so contrast never dips.
const NAV_LINK = TAB + " text-gray-900 transition-colors dark:text-white";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  // ── Hide navbar on scroll down, show on scroll up (mobile only) ──
  useEffect(() => {
    const onScroll = () => {
      // Only apply hide behaviour on mobile (< md breakpoint)
      if (window.innerWidth >= 768) {
        setHidden(false);
        return;
      }

      const currentY = window.scrollY;

      if (currentY > 50 && currentY > lastScrollY.current) {
        // Scrolling down past threshold → hide
        setHidden(true);
        // Also close mobile menu if open
        setMenuOpen(false);
      } else {
        // Scrolling up → show
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full bg-transparent transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="relative flex items-center justify-between gap-4 px-4 py-3 font-mono sm:px-6">
        {/* Left: wordmark */}
        <a href="#top" className="text-xl font-bold tracking-tight">
          Kent
        </a>

        {/* Middle: floating pill (desktop only) */}
        <div className={PILL}>
          {LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={NAV_LINK}>
              {label}
            </a>
          ))}
        </div>

        {/* Right group: language toggle + hamburger */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Language toggle */}
          <div className={LANG_CARD}>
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

          {/* Hamburger / Close button (mobile only) */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={HAMBURGER}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              /* X icon when open */
              <span className="flex h-5 w-4 items-center justify-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <line x1="2" y1="2" x2="14" y2="14" />
                  <line x1="14" y1="2" x2="2" y2="14" />
                </svg>
              </span>
            ) : (
              /* Two-line hamburger icon */
              <span className="flex h-5 w-4 flex-col justify-center gap-1.5">
                <span className="h-0.5 w-full bg-current" />
                <span className="h-0.5 w-full bg-current" />
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu overlay ── */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mb-3 flex flex-col gap-1 rounded-lg border border-black/10 bg-white p-3 font-mono shadow-md dark:border-white/10 dark:bg-[#1c1c1b]">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-4 py-2.5 text-base text-gray-900 transition-colors hover:bg-gray-200 dark:text-white dark:hover:bg-gray-800"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
