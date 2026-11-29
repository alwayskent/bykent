"use client";

import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

// Shared pill styling for skill/project tags.
const PILL =
  "rounded-full border border-black/10 bg-black/5 px-3 py-1 font-mono text-xs text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-400";

const SKILLS = [
  "[ React ]",
  "[ Next.js ]",
  "[ TypeScript ]",
  "[ Tailwind ]",
  "[ Figma ]",
];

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
      aboutBio:
        "I'm a developer and designer based in Indonesia. I specialize in building clean, functional, and user-friendly digital experiences. I love bridging the gap between design and code to create things that look great and work flawlessly.",
      aboutPhoto: "Photo Incoming",
      workTitle: "Selected Work",
      projectDescriptions: {
        "Altair Hospital": "A modern healthcare platform for patient management.",
        ZorrexTour: "A travel and tour booking experience.",
        "Project Three": "Placeholder description for your third project.",
        "Project Four": "Placeholder description for your fourth project.",
      },
      contactTitle: "Let's Connect",
      contactSubtitle:
        "Currently open for freelance opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
    },
    id: {
      heroTitle: "bykent",
      heroSubtitle: "Pengalaman & antarmuka digital.",
      heroCtaWork: "Lihat Karya",
      heroCtaContact: "Hubungi Saya",
      aboutTitle: "Tentang",
      aboutBio:
        "Saya adalah pengembang dan desainer yang berbasis di Indonesia. Saya berspesialisasi dalam membangun pengalaman digital yang bersih, fungsional, dan ramah pengguna. Saya suka menjembatani kesenjangan antara desain dan kode untuk menciptakan hal-hal yang terlihat bagus dan berfungsi sempurna.",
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
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left: heading, bio, skills */}
          <div>
            <h2 className="font-mono text-3xl font-bold tracking-tighter md:text-4xl">
              About
            </h2>

            <p className="mt-6 text-gray-600 dark:text-gray-400">
              {t.aboutBio}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <li key={skill} className={PILL}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: photo placeholder */}
          <div className="flex aspect-square items-center justify-center rounded-2xl border border-black/10 bg-black/5 md:aspect-[4/5] dark:border-white/10 dark:bg-white/5">
            <span className="font-mono text-sm text-gray-500 dark:text-gray-400">
              {t.aboutPhoto}
            </span>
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
        className="relative z-10 mx-auto max-w-4xl scroll-mt-20 px-6 py-32 text-center"
      >
        <h2 className="font-mono text-3xl font-bold tracking-tighter md:text-4xl">
          Let&apos;s Connect
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400 md:text-xl">
          {t.contactSubtitle}
        </p>

        <a
          href="mailto:hello@bykent.com"
          className="mt-12 block text-3xl font-bold tracking-tighter transition-colors hover:text-blue-500 md:text-5xl"
        >
          hello@bykent.com
        </a>

        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-gray-600 transition-colors hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400"
            >
              {social.label}
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
