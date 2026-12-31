"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Rise } from "@/components/motion/Reveal";
import { projects } from "@/lib/projects";
import { getLocalizedProjects } from "@/lib/projects-es";
import { useLocale } from "@/lib/i18n";

type TrackItem = { yr: string; role: string; note: string };

export function HomeHero() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const prefersReduced = useReducedMotion();
  const localized = getLocalizedProjects(projects, locale);
  const featured = localized.filter((p) => p.featured);

  const [floatingIndex, setFloatingIndex] = useState<number | null>(null);
  const cursorX = useMotionValue(-999);
  const cursorY = useMotionValue(-999);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  const handleCursorMove = useCallback(
    (e: React.MouseEvent) => {
      cursorX.set(e.clientX + 20);
      cursorY.set(e.clientY - 90);
    },
    [cursorX, cursorY],
  );

  const floatingCase = floatingIndex !== null ? featured[floatingIndex] : null;

  const timelineItems: TrackItem[] = isEs
    ? [
        { yr: "Hoy", role: "UI Designer · Twilio", note: "Sistemas e interfaces a escala global" },
        { yr: "2025–26", role: "Máster UX · UOC (Honores)", note: "Arquitectura de información y fintech" },
        { yr: "+13 años", role: "UI/UX & Product Design", note: "SaaS, fintech, editorial y diseño web" },
      ]
    : [
        { yr: "Now", role: "UI Designer · Twilio", note: "Global product interfaces & systems" },
        { yr: "2025–26", role: "MSc UX · UOC (Honors)", note: "Information architecture & fintech UXR" },
        { yr: "13+ yrs", role: "UI/UX & Product Design", note: "SaaS, fintech, editorial & web craft" },
      ];

  const primaryLabel = isEs ? "Explorar casos" : "Explore case studies";
  const secondaryLabel = isEs ? "Trayectoria y CV" : "Experience & CV";

  return (
    <>
      <section
        onMouseMove={handleCursorMove}
        className="px-[var(--pad-x)] pt-10 pb-16 md:pt-14 md:pb-20"
      >
        <div className="max-w-[1360px] mx-auto min-h-[560px] md:min-h-[620px] flex flex-col justify-between gap-12">
          <div className="space-y-8 pt-2">
            <div className="flex items-center justify-between gap-6">
              <Rise>
                <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--ink-2)]">
                  <span className="inline-flex items-center gap-2">
                    <span className="relative flex w-2 h-2 shrink-0">
                      <span className="absolute inset-0 rounded-pill bg-[var(--ok)] animate-ping opacity-40" />
                      <span className="relative w-2 h-2 rounded-pill bg-[var(--ok)]" />
                    </span>
                    <span className="text-[var(--ink)] font-medium">Ivan Sierra</span>
                  </span>
                  <span className="text-[var(--ink-3)]">·</span>
                  <span>{isEs ? "UI Designer en Twilio" : "UI Designer at Twilio"}</span>
                  <span className="text-[var(--ink-3)]">·</span>
                  <span>{isEs ? "+13 años en Diseño · Remoto (GMT-5)" : "13+ yrs in Design · Remote (GMT-5)"}</span>
                </div>
              </Rise>
              <span className="hidden md:inline font-mono text-[11px] text-[var(--ink-3)]">
                01 · RESEARCH — 02 · IA — 03 · SYSTEMS
              </span>
            </div>

            <motion.div
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-px bg-[var(--ink)]/25"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-9 space-y-7">
                <h1 className="text-[clamp(46px,7vw,106px)] font-semibold leading-[0.92] tracking-[-0.045em] max-w-[15ch]">
                  {isEs ? (
                    <>
                      De la{" "}
                      <Link
                        href="/work/quadra-fintech-research"
                        onMouseEnter={() => setFloatingIndex(2)}
                        onMouseLeave={() => setFloatingIndex(null)}
                        className="relative inline-block border-b-2 border-[var(--signal)]/50 hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors"
                      >
                        investigación
                      </Link>
                      <br />a la{" "}
                      <Link
                        href="/work/cj-design-system"
                        onMouseEnter={() => setFloatingIndex(0)}
                        onMouseLeave={() => setFloatingIndex(null)}
                        className="relative inline-block voice-serif border-b-2 border-[var(--ink)]/25 hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors"
                      >
                        interfaz final.
                      </Link>
                    </>
                  ) : (
                    <>
                      From{" "}
                      <Link
                        href="/work/quadra-fintech-research"
                        onMouseEnter={() => setFloatingIndex(2)}
                        onMouseLeave={() => setFloatingIndex(null)}
                        className="relative inline-block border-b-2 border-[var(--signal)]/50 hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors"
                      >
                        user research
                      </Link>
                      <br />
                      to shipped{" "}
                      <Link
                        href="/work/cj-design-system"
                        onMouseEnter={() => setFloatingIndex(0)}
                        onMouseLeave={() => setFloatingIndex(null)}
                        className="relative inline-block voice-serif border-b-2 border-[var(--ink)]/25 hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors"
                      >
                        interfaces.
                      </Link>
                    </>
                  )}
                </h1>

                <p className="text-base md:text-lg leading-relaxed text-[var(--ink-2)] max-w-[52ch]">
                  {isEs
                    ? "Soy Ivan Sierra. Combino research UX, arquitectura de información y diseño UI para ayudar a equipos de producto a crear experiencias claras y consistentes."
                    : "I’m Ivan Sierra. I combine UX research, information architecture, and UI craft to help product teams build clear, consistent digital experiences."}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <a href="#work" className="bp-btn bp-btn--primary">
                    <span>{primaryLabel}</span>
                    <span className="bp-btn__icon">↓</span>
                  </a>
                  <Link
                    href="/cv"
                    transitionTypes={["nav-forward"]}
                    className="nav-link font-mono text-xs text-[var(--ink)] hover:text-[var(--signal)] transition-colors py-1"
                  >
                    {secondaryLabel} →
                  </Link>
                </div>
              </div>

              <div className="hidden lg:flex lg:col-span-3 justify-end">
                <a
                  href="#work"
                  aria-label={primaryLabel}
                  className="group relative w-36 h-36 flex items-center justify-center rounded-pill bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--signal)] transition-colors duration-300"
                >
                  <svg
                    viewBox="0 0 120 120"
                    className={`w-28 h-28 transition-colors ${
                      prefersReduced
                        ? ""
                        : "animate-[spin_22s_linear_infinite] group-hover:[animation-play-state:paused]"
                    }`}
                  >
                    <defs>
                      <path
                        id="homeHeroSealPath"
                        d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      />
                    </defs>
                    <text className="fill-current font-mono text-[8.5px] tracking-[2.4px] uppercase">
                      <textPath href="#homeHeroSealPath">
                        UI/UX · SYSTEMS · RESEARCH · 13+ YRS ·
                      </textPath>
                    </text>
                  </svg>
                  <span className="absolute font-mono text-base text-[var(--signal)] group-hover:text-[var(--bg)] group-hover:translate-y-0.5 transition-all">
                    ↓
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 1 }}
              className="h-px bg-[var(--ink)]/25"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {timelineItems.map((item, idx) => (
                <div key={item.yr} className="flex items-start gap-4">
                  <span
                    className={`font-mono text-xs w-16 shrink-0 pt-0.5 tabular-nums ${
                      idx === 0 ? "text-[var(--signal)] font-semibold" : "text-[var(--ink-3)]"
                    }`}
                  >
                    {item.yr}
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-sm md:text-base font-medium text-[var(--ink)]">
                      {item.role}
                    </div>
                    <div className="text-xs md:text-sm text-[var(--ink-2)]">{item.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——— FLOATING HOVER-ONLY PREVIEW ——— */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        animate={{
          opacity: floatingCase ? 1 : 0,
          scale: floatingCase ? 1 : 0.94,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="hidden lg:block fixed top-0 left-0 z-40 pointer-events-none w-[290px]"
      >
        <div className="rounded-[4px] overflow-hidden border border-[var(--line)] bg-[var(--surface)] shadow-[0_18px_48px_rgba(0,0,0,0.16)]">
          <div className="relative aspect-[16/10] bg-[var(--bg-2)]">
            {featured.map((p, idx) =>
              p.heroImage ? (
                p.heroImage.placeholder ? (
                  <div
                    key={p.slug}
                    className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center px-4 bg-[var(--bg-2)] transition-opacity duration-200 ${
                      idx === floatingIndex ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <span className="font-mono text-[9px] text-[var(--signal)] tracking-wider">
                      PLACEHOLDER · NEW VISUAL
                    </span>
                    <span className="text-[11px] font-medium text-[var(--ink)] mt-1 line-clamp-2">
                      {p.heroImage.placeholder.title}
                    </span>
                  </div>
                ) : (
                  <Image
                    key={p.slug}
                    src={p.heroImage.src}
                    width={p.heroImage.width}
                    height={p.heroImage.height}
                    alt={p.heroImage.alt}
                    quality={95}
                    priority
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
                      idx === floatingIndex ? "opacity-100" : "opacity-0"
                    }`}
                    sizes="290px"
                  />
                )
              ) : null,
            )}
          </div>
          <div className="px-3 py-2 flex items-center justify-between gap-2 font-mono text-[10px]">
            <span className="text-[var(--ink)] font-medium truncate">
              {floatingCase?.index} · {floatingCase?.title}
            </span>
            <span className="text-[var(--signal)] shrink-0">{floatingCase?.year}</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
