"use client";

import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

// Shared pill styling for skill/project tags.
const PILL =
  "rounded-full border border-black/10 bg-black/5 px-3 py-1 font-mono text-xs text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-400";


// Project descriptions live in `translations` (keyed by title) so this array
// only carries the language-neutral parts.
const PROJECTS = [
  {
    title: "Altair Hospital",
    tags: ["[ Next.js ]", "[ TypeScript ]", "[ Tailwind ]"],
    liveUrl: "https://altair-hospital.vercel.app/",
  },
  {
    title: "ZorrexTour",
    tags: ["[ React ]", "[ Node.js ]", "[ MongoDB ]"],
    liveUrl: "https://zorrextour-worldtrip.vercel.app/",
  },
  {
    title: "Project Three",
    tags: ["[ Figma ]", "[ UI/UX ]"],
    liveUrl: null,
  },
  {
    title: "Project Four",
    tags: ["[ Python ]", "[ Data ]"],
    liveUrl: null,
  },
] as const;

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/alwayskent" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/keyntra-kariim-175b16452/" },
  { label: "Instagram", href: "https://www.instagram.com/wannabekent?jplx=MWsxNXg5ajNqczZqbw==" },
];

export default function Home() {
  const { language } = useLanguage();

  const translations = {
    en: {
      heroTitle: "bykent",
      heroSubtitle: "Digital experiences & interfaces.",
      heroCtaWork: "View Work",
      heroCtaContact: "Get in Touch",
      aboutTitle: "About",
      aboutName: "I\u2019m Keyntra Mulia Kariim",
      aboutBio:
        "Hello there, I\u2019m a junior front-end developer and designer based in Indonesia. I specialize in building clean, functional, and user-friendly digital experiences. I love bridging the gap between design and code to create things that look great and work flawlessly.",
      aboutPhoto: "Photo Incoming",
      workTitle: "Selected Work",
      projectDescriptions: {
        "Altair Hospital": "A modern healthcare platform for patient management.",
        ZorrexTour: "A travel and tour booking experience.",
        "Project Three": "Placeholder description for your third project.",
        "Project Four": "Placeholder description for your fourth project.",
      },
      contactTitle: "Let\u2019s Connect",
      contactSubtitle:
        "Currently open for freelance opportunities. Whether you have a question or just want to say hi, I\u2019ll try my best to get back to you!",
      formTitle: "Ask me anything",
      formName: "What should I call you?",
      formNamePlaceholder: "A Human Being",
      formEmail: "Where can I reach you?",
      formEmailPlaceholder: "you@somewhere.com",
      formMessage:
        "A wild idea? A tiny question? A big mess? Bring it on.",
      formMessagePlaceholder: "Spill the details\u2026",
      formSubmit: "Ship it",
    },
    id: {
      heroTitle: "bykent",
      heroSubtitle: "Pengalaman & antarmuka digital.",
      heroCtaWork: "Lihat Karya",
      heroCtaContact: "Hubungi Saya",
      aboutTitle: "Tentang",
      aboutName: "Saya Keyntra Mulia Kariim",
      aboutBio:
        "Halo, saya adalah junior front-end developer dan desainer yang berbasis di Indonesia. Saya berspesialisasi dalam membangun pengalaman digital yang bersih, fungsional, dan ramah pengguna. Saya suka menjembatani kesenjangan antara desain dan kode untuk menciptakan hal-hal yang terlihat bagus dan berfungsi sempurna.",
      aboutPhoto: "Foto Menyusul",
      workTitle: "Karya Terpilih",
      projectDescriptions: {
        "Altair Hospital": "Platform kesehatan modern untuk manajemen pasien.",
        ZorrexTour: "Pengalaman pemesanan perjalanan dan tur.",
        "Project Three": "Deskripsi placeholder untuk proyek ketiga Anda.",
        "Project Four": "Deskripsi placeholder untuk proyek keempat Anda.",
      },
      contactTitle: "Ayo Terhubung",
      contactSubtitle:
        "Saat ini terbuka untuk peluang freelance. Jika Anda memiliki pertanyaan atau sekadar ingin menyapa, saya akan berusaha membalas secepatnya!",
      formTitle: "Tanyakan apa saja",
      formName: "Apa panggilan Anda?",
      formNamePlaceholder: "Seorang Manusia",
      formEmail: "Di mana saya bisa menghubungi Anda?",
      formEmailPlaceholder: "anda@suatu-tempat.com",
      formMessage:
        "Ide liar? Pertanyaan kecil? Masalah besar? Sampaikan saja.",
      formMessagePlaceholder: "Ceritakan detailnya\u2026",
      formSubmit: "Kirim",
    },
  };

  const t = translations[language];

  return (
    <>
      {/* id="top" is the footer's "Back to top" target. scroll-mt-20 equals
          the wrapper's pt-20, so the hero's 80px offsetTop minus the 80px
          scroll-margin lands exactly at 0 — the true top, not 80px short. */}
      <section
        id="top"
        className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center scroll-mt-20 px-4 text-center"
      >
        <h1 className="text-6xl font-bold tracking-tighter md:text-8xl">
          {t.heroTitle}
        </h1>

        <p className="mt-6 font-mono text-xl text-gray-600 dark:text-gray-400 md:text-2xl">
          Digital experiences &amp; interfaces.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="#work"
            className="rounded-full bg-black px-8 py-3 font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black"
          >
            {t.heroCtaWork}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-black px-8 py-3 font-medium transition hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
          >
            {t.heroCtaContact}
          </a>
        </div>
      </section>

      <section
        id="about"
        className="relative z-10 mx-auto max-w-5xl scroll-mt-20 px-6 py-24"
      >
        <div className="relative rounded-sm border border-black/20 bg-[#f4f4f0] p-8 shadow-[6px_6px_0px_0px_rgba(43,43,43,0.2)] md:p-12 dark:border-white/20 dark:bg-[#1a1a1a] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.1)]">
          {/* Paper grain */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-multiply dark:mix-blend-soft-light" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }} />

          {/* Content */}
          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row md:gap-16">
            {/* Left: Text & Resume */}
            <div className="flex-1">
              <h2 className="font-mono text-3xl font-bold tracking-tighter text-[#2b2b2b] md:text-4xl dark:text-gray-100">
                {t.aboutTitle}
              </h2>

              <p className="mt-3 text-lg font-bold text-[#2b2b2b] dark:text-gray-200">
                {t.aboutName}
              </p>

              <p className="mt-4 leading-relaxed text-[#2b2b2b]/80 dark:text-gray-400">
                {t.aboutBio}
              </p>

              {/* Resume Notary Stamp */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block -rotate-3 border-[3px] border-black/80 px-4 py-2 font-black uppercase tracking-widest text-xl text-black/80 opacity-80 mix-blend-multiply transition-transform hover:scale-105 dark:border-white/80 dark:text-white/80 dark:mix-blend-normal"
              >
                Résumé
              </a>
            </div>

            {/* Right: Photo Stamp */}
            <div className="relative w-64 shrink-0 md:w-72">
              <div className="rotate-2 border-[6px] border-white bg-white p-3 shadow-md dark:border-gray-700 dark:bg-gray-800">
                <div className="relative bg-[#e8e8e3] dark:bg-[#333]">
                  <img
                    src="/profile.jpg"
                    alt="Keyntra Mulia Kariim"
                    className="w-full h-auto object-cover grayscale"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                    }}
                  />
                  <span className="absolute inset-0 hidden items-center justify-center font-mono text-xs text-gray-500 dark:text-gray-400">
                    Photo
                  </span>
                </div>
              </div>

              {/* Postmark overlay */}
              <svg
                className="pointer-events-none absolute -top-4 -right-4 h-28 w-28 opacity-25 dark:opacity-15"
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="60" cy="60" r="50" stroke="#2b2b2b" strokeWidth="2" strokeDasharray="6 4" />
                <circle cx="60" cy="60" r="38" stroke="#2b2b2b" strokeWidth="1.5" />
                <line x1="20" y1="60" x2="100" y2="60" stroke="#2b2b2b" strokeWidth="1.5" />
                <text x="60" y="52" textAnchor="middle" fill="#2b2b2b" fontSize="8" fontFamily="monospace" fontWeight="bold">
                  INDONESIA
                </text>
                <text x="60" y="74" textAnchor="middle" fill="#2b2b2b" fontSize="7" fontFamily="monospace">
                  2025.01.01
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="relative z-10 mx-auto max-w-5xl scroll-mt-20 px-6 py-24"
      >
        <h2 className="mb-12 font-mono text-3xl font-bold tracking-tighter md:text-4xl">
          Selected Work
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="flex flex-col rounded-2xl border border-black/10 bg-white/50 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-black/50"
            >
              <h3 className="mb-2 text-2xl font-bold">{project.title}</h3>

              <p className="mb-6 text-gray-600 dark:text-gray-400">
                {t.projectDescriptions[project.title]}
              </p>

              {/* mt-auto pins tags + links to the card bottom so cards of
                  differing description lengths still line up */}
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className={PILL}>
                    {tag}
                  </span>
                ))}
              </div>

              {project.liveUrl && (
                <div className="mt-5 flex items-center justify-end gap-4 font-mono text-sm">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
                  >
                    Live ↗
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 mx-auto max-w-5xl scroll-mt-20 px-6 py-32"
      >
        <div className="relative overflow-hidden rounded-sm border border-[#2b2b2b]/30 bg-[#e8e8e3] shadow-sm dark:border-white/20 dark:bg-[#1a1a1a]">
          {/* Paper grain overlay */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-multiply dark:mix-blend-soft-light" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }} />

          <div className="grid gap-12 p-8 md:grid-cols-2 md:p-12">
            {/* ── Left: Links & Email ── */}
            <div className="flex flex-col justify-center">
              <h2 className="font-mono text-3xl font-bold tracking-tighter text-[#2b2b2b] md:text-4xl dark:text-gray-100">
                {t.contactTitle}
              </h2>

              <p className="mt-4 text-[#2b2b2b]/80 dark:text-gray-400">
                {t.contactSubtitle}
              </p>

              {/* Stacked Links */}
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="mailto:kariimmulia@gmail.com"
                  className="group inline-flex items-center text-xl font-bold text-[#2b2b2b] transition-transform hover:-translate-y-0.5 hover:underline dark:text-gray-100"
                >
                  Gmail
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/wannabekent?jplx=MWsxNXg5ajNqczZqbw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center text-xl font-bold text-[#2b2b2b] transition-transform hover:-translate-y-0.5 hover:underline dark:text-gray-100"
                >
                  Instagram
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/keyntra-kariim-175b16452/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center text-xl font-bold text-[#2b2b2b] transition-transform hover:-translate-y-0.5 hover:underline dark:text-gray-100"
                >
                  LinkedIn
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                <a
                  href="https://github.com/alwayskent"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center text-xl font-bold text-[#2b2b2b] transition-transform hover:-translate-y-0.5 hover:underline dark:text-gray-100"
                >
                  GitHub
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </div>
            </div>

            {/* ── Right: Ask me anything form ── */}
            <div className="flex flex-col justify-center">
              <h3 className="font-mono text-2xl font-bold tracking-tighter text-[#2b2b2b] md:text-3xl dark:text-gray-100">
                {t.formTitle}
              </h3>

              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                className="mt-6 flex flex-col gap-5"
              >
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs font-medium text-[#2b2b2b]/70 dark:text-gray-400">
                    {t.formName}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder={t.formNamePlaceholder}
                    className="w-full rounded-sm border border-[#2b2b2b]/20 bg-white/60 px-4 py-2.5 font-mono text-sm text-[#2b2b2b] placeholder:text-[#2b2b2b]/30 focus:border-[#2b2b2b]/50 focus:outline-none dark:border-white/20 dark:bg-white/5 dark:text-gray-100 dark:placeholder:text-gray-600"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs font-medium text-[#2b2b2b]/70 dark:text-gray-400">
                    {t.formEmail}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={t.formEmailPlaceholder}
                    className="w-full rounded-sm border border-[#2b2b2b]/20 bg-white/60 px-4 py-2.5 font-mono text-sm text-[#2b2b2b] placeholder:text-[#2b2b2b]/30 focus:border-[#2b2b2b]/50 focus:outline-none dark:border-white/20 dark:bg-white/5 dark:text-gray-100 dark:placeholder:text-gray-600"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs font-medium text-[#2b2b2b]/70 dark:text-gray-400">
                    {t.formMessage}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder={t.formMessagePlaceholder}
                    className="w-full resize-none rounded-sm border border-[#2b2b2b]/20 bg-white/60 px-4 py-2.5 font-mono text-sm text-[#2b2b2b] placeholder:text-[#2b2b2b]/30 focus:border-[#2b2b2b]/50 focus:outline-none dark:border-white/20 dark:bg-white/5 dark:text-gray-100 dark:placeholder:text-gray-600"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-1 w-full rounded-sm border border-[#2b2b2b] bg-[#2b2b2b] px-6 py-3 font-mono text-sm font-bold tracking-wide text-white transition-all duration-200 hover:bg-transparent hover:text-[#2b2b2b] dark:border-white dark:bg-white dark:text-[#1a1a1a] dark:hover:bg-transparent dark:hover:text-white"
                >
                  {t.formSubmit}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
