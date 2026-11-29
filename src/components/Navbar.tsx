"use client";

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

// Shared hit area for everything clickable inside the cards — the three nav
// links and the EN/ID buttons — so all five highlight with the same gray
// rectangle. Deliberately carries NO `transition-*`: each consumer needs a
// different one (the links and active language animate colour, the idle
// language must animate opacity too), and two competing `transition-property`
// rules on one element cancel each other out. `py-1`, not py-2, is what holds
// the pill at 42px: 24 line-height + 8 link + 8 container + 2 border.
const TAB =
  "rounded-md px-4 py-1 hover:bg-gray-200 dark:hover:bg-gray-800";

// Active language: gray-900 (white in dark) + bold + underlined, so the
// current choice is unmistakable. Inactive: muted by opacity, brightening on
// hover.
const ACTIVE_LANG =
  TAB +
  " text-gray-900 font-bold underline underline-offset-4 " +
  "transition-colors dark:text-white";
const IDLE_LANG =
  TAB + " text-gray-900 opacity-40 transition-all hover:opacity-70 dark:text-white";

// Card treatment shared by the centre pill and the language toggle, so the two
// can never drift apart — "the same card, sized for its own contents". Sizing
// and gaps stay per-component below.
// Resting `shadow-sm` lifts to `shadow-md` on hover, so the whole chip reads
// as interactive. The transition itself lives on each card below rather than
// here: the pill and toggle only animate box-shadow, while the hamburger also
// fades opacity — one shared `transition-property` couldn't serve both.
const CARD =
  "rounded-lg border border-black/10 bg-white shadow-sm hover:shadow-md " +
  "dark:border-white/10 dark:bg-[#1c1c1b]";

// Floating card for the section links. `hidden md:flex` supplies the display
// (a bare `flex` would fight `hidden` — the breakpoint decides, not both).
// Height: the links carry their own py-1 (24 line-height + 8 = 32) and the
// container adds py-1 (8) + 2 border = 42px — identical to the toggle, so the
// two cards sit flush. Container padding stays tight (px-3, gap-2) on purpose:
// the links' own px-4 boxes do the spacing, which is what makes them read as
// separate tabs instead of one solid bar.
const PILL =
  "absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 " +
  "items-center gap-2 px-3 py-1 text-base transition-shadow duration-300 md:flex " +
  CARD;

// Toggle card: same treatment — and the same 42px box — as the pill, one
// instance serving both views. No md: sizing variants left: `px-3 py-1` holds
// the same shape at every width, so mobile and desktop chips match exactly.
const LANG_CARD =
  "flex items-center justify-center gap-2 px-3 py-1 text-base font-medium " +
  "tracking-wide transition-shadow duration-300 " +
  CARD;

// Hamburger: `md:hidden` so it never competes with the centre pill. The icon
// is a fixed h-6 stack and py-2 brings the button to exactly 42px — the same
// height as the toggle, so the two line up without nudging. `transition-all`
// covers both its opacity fade and the card's shadow lift; `bg-current`
// inherits the navbar's ink and so flips with the theme for free.
const HAMBURGER =
  "flex items-center justify-center px-3 py-2 transition-all duration-300 " +
  "hover:opacity-70 md:hidden " +
  CARD;

// Nav links: gray-900 at rest (white in dark). The gray rectangle is the only
// hover feedback — the text stays dark, so contrast never dips.
const NAV_LINK = TAB + " text-gray-900 transition-colors dark:text-white";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-transparent">
      {/* Deliberately naked: no fill, no backdrop-blur, no border. The two
          white pills below carry all the structure, so the navbar reads as
          floating straight over the halftone canvas instead of sitting in a
          bar. `z-50` is unchanged — it still has to stack above page content. */}
      {/* `relative` anchors the absolutely-centred pill to this nav, and
          `justify-between` pins "Kent" and the toggle to the two edges. */}
      <nav className="relative flex items-center justify-between gap-4 px-4 py-3 font-mono sm:px-6">
        {/* Left: wordmark. `href="#top"` targets the Hero's id, so clicking it
            glides back to the true top — scroll-mt-20 equals the wrapper's
            pt-20, so the computed position lands exactly at 0. */}
        <a href="#top" className="text-xl font-bold tracking-tight">
          Kent
        </a>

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

        {/* Right group. One wrapper serves both views: the toggle is always
            present, and the hamburger joins it below md — giving mobile
            [Kent] ... [EN / ID] [☰] and desktop [Kent] ... [EN / ID].
            Sharing ONE language control instead of rendering a second
            md:hidden copy keeps it to a single tab stop and a single
            aria-pressed owner. `gap-4` spaces the hamburger from the toggle. */}
        <div className="flex items-center gap-4">
          {/* Language toggle — two buttons sharing global state.
              Same card as the pill; `gap-2` spaces EN / ID around the slash. */}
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

          {/* Visual affordance only — the mobile menu doesn't exist yet.
              Deliberately no aria-expanded/aria-controls: claiming a
              disclosure state with nothing to disclose would be a lie. */}
          <button type="button" aria-label="Menu" className={HAMBURGER}>
            <span className="flex h-6 w-4 flex-col justify-between">
              <span className="h-0.5 w-full bg-current" />
              <span className="h-0.5 w-full bg-current" />
              <span className="h-0.5 w-full bg-current" />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
