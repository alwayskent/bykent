export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/10 py-8 dark:border-white/10">
      {/* Inner wrapper keeps the footer aligned with the page's content column
          while the border-t above spans the full viewport width. */}
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="font-mono text-sm text-gray-500 dark:text-gray-400">
          © 2026 bykent. All rights reserved.
        </p>

        <a
          href="#top"
          className="font-mono text-sm text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
