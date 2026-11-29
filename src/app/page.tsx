"use client";

import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";



// Project descriptions live in `translations` (keyed by title) so this array
// only carries the language-neutral parts.
const PROJECTS = [
  {
    title: "Altair Hospital",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    liveUrl: "https://altair-hospital.vercel.app/",
    image: "/altair.png",
  },
  {
    title: "ZorrexTour",
    tags: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://zorrextour-worldtrip.vercel.app/",
    image: "/zorrex.png",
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
        <div className="relative rounded-sm border border-[#3e2a1e]/20 bg-[#e6dac6] p-8 shadow-[inset_0_0_40px_rgba(0,0,0,0.05)] md:p-12 dark:border-white/20 dark:bg-[#2a251f] dark:shadow-[inset_0_0_40px_rgba(0,0,0,0.15)]">
          {/* Crumple / fold effect */}
          <div className="pointer-events-none absolute inset-0 rounded-sm" style={{ backgroundImage: 'linear-gradient(135deg, rgba(0,0,0,0.03) 25%, transparent 25%), linear-gradient(225deg, rgba(0,0,0,0.03) 25%, transparent 25%), linear-gradient(45deg, rgba(255,255,255,0.05) 25%, transparent 25%), linear-gradient(315deg, rgba(255,255,255,0.05) 25%, transparent 25%)' }} />
          {/* Paper grain */}
          <div className="pointer-events-none absolute inset-0 rounded-sm opacity-[0.03] mix-blend-multiply dark:mix-blend-soft-light" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }} />

          {/* Content */}
          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row md:gap-16">
            {/* Left: Text & Resume */}
            <div className="flex-1">
              <h2 className="font-mono text-3xl font-bold tracking-tighter text-[#3e2a1e] md:text-4xl dark:text-[#e6dac6]">
                {t.aboutTitle}
              </h2>

              <p className="mt-3 text-lg font-bold text-[#3e2a1e] dark:text-[#e6dac6]">
                {t.aboutName}
              </p>

              <p className="mt-4 leading-relaxed text-[#3e2a1e]/80 dark:text-[#e6dac6]/70">
                {t.aboutBio}
              </p>

              {/* Resume Notary Stamp */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block -rotate-3 border-[3px] border-[#8b3a3a] px-4 py-2 font-black uppercase tracking-widest text-xl text-[#8b3a3a] opacity-80 mix-blend-multiply transition-transform hover:scale-105 dark:border-[#8b3a3a] dark:text-[#8b3a3a] dark:mix-blend-normal"
              >
                Résumé
              </a>
            </div>

            {/* Right: Photo Stamp */}
            <div className="relative w-64 shrink-0 md:w-72">
              <div className="rotate-2 border-[6px] border-[#fcf8f2] bg-[#fcf8f2] p-3 shadow-lg dark:border-gray-700 dark:bg-gray-800">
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
                className="pointer-events-none absolute -top-4 -right-4 h-28 w-28 opacity-60 dark:opacity-70"
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="60" cy="60" r="50" stroke="#8b6b55" strokeWidth="2" strokeDasharray="6 4" />
                <circle cx="60" cy="60" r="38" stroke="#8b6b55" strokeWidth="1.5" />
                <line x1="20" y1="60" x2="100" y2="60" stroke="#8b6b55" strokeWidth="1.5" />
                <text x="60" y="52" textAnchor="middle" fill="#8b6b55" fontSize="6" fontFamily="monospace" fontWeight="bold">
                  Mediterranean Sea
                </text>
                <text x="60" y="74" textAnchor="middle" fill="#8b6b55" fontSize="7" fontFamily="monospace">
                  10, 03, 1960
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="relative z-10 scroll-mt-20 bg-transparent py-24"
      >
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-16 font-mono text-3xl font-bold tracking-tighter md:text-4xl">
            {t.workTitle}
          </h2>

          <div className="flex flex-col gap-16 md:gap-24">
            {PROJECTS.map((project, index) => {
              const isEven = index % 2 === 0;
              const stampNum = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={project.title}
                  className="relative overflow-hidden rounded-sm border border-[#D9C7A3] bg-[#F1E7D1] shadow-sm dark:border-white/10 dark:bg-[#2a251f]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 15% 85%, rgba(180,160,120,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(180,160,120,0.06) 0%, transparent 40%)",
                  }}
                >
                  {/* Paper grain texture */}
                  <div className="pointer-events-none absolute inset-0 rounded-sm opacity-[0.03] mix-blend-multiply dark:mix-blend-soft-light" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }} />

                  <div className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-stretch`}>
                    {/* ── Screenshot — Polaroid ── */}
                    <div className="relative w-full p-6 md:w-1/2 md:p-8">
                      <div
                        className={`bg-white p-2 pb-6 shadow-sm ${isEven ? "rotate-1" : "-rotate-1"} transition-transform duration-300 hover:rotate-0 dark:bg-[#333]`}
                      >
                        <div className="relative aspect-video w-full overflow-hidden bg-[#C8BDAE] dark:bg-[#444]">
                          <img
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            className="sepia-[.35] grayscale-[.2] contrast-125 object-cover w-full h-full"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).style.display = 'none';
                              (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                            }}
                          />
                          <div className="hidden h-full w-full items-center justify-center font-mono text-xs text-[#8A7358] dark:text-gray-500">
                            screenshot placeholder
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ── Content Side ── */}
                    <div className="relative w-full p-6 md:w-1/2 md:p-8">
                      {/* Decorative Stamp */}
                      <div className="absolute top-4 right-4 z-10 flex h-20 w-16 rotate-3 items-center justify-center border-2 border-dashed border-white/50 bg-[#D4BC8B] dark:bg-[#5a4d3a]">
                        <span className="font-mono text-2xl font-bold text-[#6B5846] dark:text-[#c4b08a]">
                          {stampNum}
                        </span>
                      </div>
                      {/* Postmark lines radiating from stamp */}
                      <svg
                        className="pointer-events-none absolute top-6 right-[5.5rem] z-0 h-16 w-28 opacity-25 dark:opacity-15"
                        viewBox="0 0 112 64"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <line x1="0" y1="10" x2="112" y2="10" stroke="#6B5846" strokeWidth="1.5" />
                        <line x1="0" y1="22" x2="112" y2="22" stroke="#6B5846" strokeWidth="1.5" />
                        <line x1="0" y1="34" x2="112" y2="34" stroke="#6B5846" strokeWidth="1.5" />
                        <line x1="0" y1="46" x2="112" y2="46" stroke="#6B5846" strokeWidth="1.5" />
                        <line x1="0" y1="58" x2="112" y2="58" stroke="#6B5846" strokeWidth="1.5" />
                        {/* Circular postmark overlay */}
                        <circle cx="80" cy="32" r="22" stroke="#6B5846" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
                        <circle cx="80" cy="32" r="16" stroke="#6B5846" strokeWidth="0.75" opacity="0.4" />
                      </svg>

                      {/* Title */}
                      <h3 className="pr-24 font-mono text-2xl font-bold text-[#3B2A20] md:text-3xl dark:text-[#EDE3D0]">
                        {project.title}
                      </h3>

                      {/* Ruled lines */}
                      <div className="mt-4 space-y-0">
                        <div className="border-b border-[#3B2A20]/40 mb-2 dark:border-[#EDE3D0]/15" />
                        <div className="border-b border-[#3B2A20]/40 mb-2 dark:border-[#EDE3D0]/15" />
                        <div className="border-b border-[#3B2A20]/40 mb-2 dark:border-[#EDE3D0]/15" />
                        <div className="border-b border-[#3B2A20]/40 mb-2 dark:border-[#EDE3D0]/15" />
                      </div>

                      {/* Description */}
                      <p className="mt-4 font-mono text-sm leading-relaxed text-[#6B5846] dark:text-[#EDE3D0]/60">
                        {t.projectDescriptions[project.title]}
                      </p>

                      {/* Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-dashed border-[#8A7358] px-3 py-1 font-mono text-xs text-[#6B5846] dark:border-[#8A7358]/50 dark:text-[#c4b08a]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Button */}
                      <div className="mt-6">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block rounded-sm bg-[#9B4A4A] px-6 py-2 font-mono text-sm text-[#F1E7D1] transition-colors hover:bg-[#803c3c]"
                        >
                          Live ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 mx-auto max-w-5xl scroll-mt-20 px-6 py-32"
      >
        <div className="relative overflow-hidden rounded-sm border border-[#CDBB9E]/50 bg-[#EDE3D0] shadow-sm dark:border-white/20 dark:bg-[#1a1a1a]">
          {/* Paper grain overlay */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-multiply dark:mix-blend-soft-light" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }} />

          <div className="grid gap-12 p-8 md:grid-cols-2 md:p-12">
            {/* ── Left: Links & Email ── */}
            <div className="flex flex-col justify-center">
              <h2 className="font-mono text-3xl font-bold tracking-tighter text-[#3B2A20] md:text-4xl dark:text-[#EDE3D0]">
                {t.contactTitle}
              </h2>

              <p className="mt-4 text-[#3B2A20]/80 dark:text-[#EDE3D0]/70">
                {t.contactSubtitle}
              </p>

              {/* Stacked Links */}
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="mailto:kariimmulia@gmail.com"
                  className="group inline-flex items-center text-xl font-bold text-[#3B2A20] transition-transform hover:-translate-y-0.5 hover:text-[#9B4A4A] hover:underline dark:text-[#EDE3D0] dark:hover:text-[#9B4A4A]"
                >
                  Gmail
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block text-[#9B4A4A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/wannabekent?jplx=MWsxNXg5ajNqczZqbw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center text-xl font-bold text-[#3B2A20] transition-transform hover:-translate-y-0.5 hover:text-[#9B4A4A] hover:underline dark:text-[#EDE3D0] dark:hover:text-[#9B4A4A]"
                >
                  Instagram
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block text-[#9B4A4A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/keyntra-kariim-175b16452/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center text-xl font-bold text-[#3B2A20] transition-transform hover:-translate-y-0.5 hover:text-[#9B4A4A] hover:underline dark:text-[#EDE3D0] dark:hover:text-[#9B4A4A]"
                >
                  LinkedIn
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block text-[#9B4A4A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                <a
                  href="https://github.com/alwayskent"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center text-xl font-bold text-[#3B2A20] transition-transform hover:-translate-y-0.5 hover:text-[#9B4A4A] hover:underline dark:text-[#EDE3D0] dark:hover:text-[#9B4A4A]"
                >
                  GitHub
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 inline-block text-[#9B4A4A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </div>
            </div>

            {/* ── Right: Ask me anything form ── */}
            <div className="flex flex-col justify-center">
              <h3 className="font-mono text-2xl font-bold tracking-tighter text-[#3B2A20] md:text-3xl dark:text-[#EDE3D0]">
                {t.formTitle}
              </h3>

              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                className="mt-6 flex flex-col gap-5"
              >
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs font-medium text-[#3B2A20]/70 dark:text-[#EDE3D0]/60">
                    {t.formName}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder={t.formNamePlaceholder}
                    className="w-full rounded-sm border border-[#CDBB9E] bg-[#F7F1E5] px-4 py-2.5 font-mono text-sm text-[#3B2A20] placeholder:text-[#CDBB9E] focus:border-[#9B4A4A] focus:ring-[#9B4A4A] focus:outline-none dark:border-white/20 dark:bg-[#2a251f] dark:text-[#EDE3D0] dark:placeholder:text-gray-600"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs font-medium text-[#3B2A20]/70 dark:text-[#EDE3D0]/60">
                    {t.formEmail}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={t.formEmailPlaceholder}
                    className="w-full rounded-sm border border-[#CDBB9E] bg-[#F7F1E5] px-4 py-2.5 font-mono text-sm text-[#3B2A20] placeholder:text-[#CDBB9E] focus:border-[#9B4A4A] focus:ring-[#9B4A4A] focus:outline-none dark:border-white/20 dark:bg-[#2a251f] dark:text-[#EDE3D0] dark:placeholder:text-gray-600"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs font-medium text-[#3B2A20]/70 dark:text-[#EDE3D0]/60">
                    {t.formMessage}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder={t.formMessagePlaceholder}
                    className="w-full resize-none rounded-sm border border-[#CDBB9E] bg-[#F7F1E5] px-4 py-2.5 font-mono text-sm text-[#3B2A20] placeholder:text-[#CDBB9E] focus:border-[#9B4A4A] focus:ring-[#9B4A4A] focus:outline-none dark:border-white/20 dark:bg-[#2a251f] dark:text-[#EDE3D0] dark:placeholder:text-gray-600"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-1 w-full rounded-sm border border-[#3B2A20] bg-[#3B2A20] px-6 py-3 font-mono text-sm font-bold tracking-wide text-[#EDE3D0] transition-colors duration-200 hover:bg-[#9B4A4A] hover:border-[#9B4A4A] dark:border-[#EDE3D0] dark:bg-[#EDE3D0] dark:text-[#1a1a1a] dark:hover:bg-[#9B4A4A] dark:hover:border-[#9B4A4A] dark:hover:text-[#EDE3D0]"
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
