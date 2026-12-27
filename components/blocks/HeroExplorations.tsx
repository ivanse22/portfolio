"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Reveal, Rise } from "@/components/motion/Reveal";
import { projects } from "@/lib/projects";
import { getLocalizedProjects } from "@/lib/projects-es";
import { useLocale } from "@/lib/i18n";

export type HeroExplorationId = "A" | "B" | "I" | "M" | "N" | "O" | "P" | "Q";

type ExplorationMeta = {
  id: HeroExplorationId;
  titleEn: string;
  titleEs: string;
};

const EXPLORATIONS: readonly ExplorationMeta[] = [
  { id: "A", titleEn: "Hover Case Reveal (Liked)", titleEs: "Reveal al Hover (Guardada)" },
  { id: "B", titleEn: "Swiss Monolith (Liked)", titleEs: "Monolito Suizo (Guardada)" },
  { id: "I", titleEn: "Cursor Word Reveal (Liked)", titleEs: "Reveal en Palabras (Guardada)" },
  { id: "M", titleEn: "Kinetic Rule + Seal (Liked)", titleEs: "Líneas + Sello (Guardada)" },
  { id: "N", titleEn: "Fusion I + M (Seal + Word Hover)", titleEs: "Fusión I + M (Sello + Hover)" },
  { id: "O", titleEn: "Top-Right Seal + Full Scale", titleEs: "Sello Superior + Escala Máxima" },
  { id: "P", titleEn: "Inverted Seal + Dual Rules", titleEs: "Sello Invertido + Doble Línea" },
  { id: "Q", titleEn: "3-Pillar Bio Hover + Seal", titleEs: "Hover 3 Pilares + Sello" },
];

function TopIdentityLine({ isEs }: { isEs: boolean }) {
  return (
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
      <span>{isEs ? "+13 años · Remoto (GMT-5)" : "13+ yrs · Remote (GMT-5)"}</span>
    </div>
  );
}

function CleanActions({
  primaryLabel,
  secondaryLabel,
}: {
  primaryLabel: string;
  secondaryLabel: string;
}) {
  return (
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
  );
}

type TrackItem = { yr: string; role: string; note: string };

function TrackRecordRow({
  items,
  inverted = false,
}: {
  items: TrackItem[];
  inverted?: boolean;
}) {
  return (
    <div
      className={
        inverted
          ? "grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[var(--bg)]/15"
          : "grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
      }
    >
      {items.map((item, idx) => (
        <div
          key={item.yr}
          className={`flex items-start gap-4 ${
            inverted && idx > 0 ? "pt-4 md:pt-0 md:pl-8" : ""
          }`}
        >
          <span
            className={`font-mono text-xs w-16 shrink-0 pt-0.5 tabular-nums ${
              idx === 0
                ? "text-[var(--signal)] font-semibold"
                : inverted
                  ? "text-[var(--bg)]/60"
                  : "text-[var(--ink-3)]"
            }`}
          >
            {item.yr}
          </span>
          <div className="space-y-0.5 min-w-0">
            <div
              className={`text-sm md:text-base font-medium ${
                inverted ? "text-[var(--bg)]" : "text-[var(--ink)]"
              }`}
            >
              {item.role}
            </div>
            <div
              className={`text-xs md:text-sm ${
                inverted ? "text-[var(--bg)]/70" : "text-[var(--ink-2)]"
              }`}
            >
              {item.note}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function RotatingSeal({
  label,
  prefersReduced,
  variant = "outline",
  size = "md",
}: {
  label: string;
  prefersReduced: boolean | null;
  variant?: "outline" | "inverted";
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "w-24 h-24" : "w-36 h-36";
  const svgDim = size === "sm" ? "w-20 h-20" : "w-28 h-28";
  const isInverted = variant === "inverted";

  return (
    <a
      href="#work"
      aria-label={label}
      className={`group relative ${dim} flex items-center justify-center rounded-pill transition-colors duration-300 ${
        isInverted
          ? "bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--signal)]"
          : "border border-[var(--line)] hover:border-[var(--signal)] text-[var(--ink-2)] hover:text-[var(--ink)]"
      }`}
    >
      <svg
        viewBox="0 0 120 120"
        className={`${svgDim} transition-colors ${
          prefersReduced
            ? ""
            : "animate-[spin_22s_linear_infinite] group-hover:[animation-play-state:paused]"
        }`}
      >
        <defs>
          <path
            id="heroSealPath"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text className="fill-current font-mono text-[8.5px] tracking-[2.4px] uppercase">
          <textPath href="#heroSealPath">
            UI/UX · SYSTEMS · RESEARCH · 13+ YRS ·
          </textPath>
        </text>
      </svg>
      <span
        className={`absolute font-mono text-base transition-all group-hover:translate-y-0.5 ${
          isInverted
            ? "text-[var(--signal)] group-hover:text-[var(--bg)]"
            : "text-[var(--ink)] group-hover:text-[var(--signal)]"
        }`}
      >
        ↓
      </span>
    </a>
  );
}

export function HeroExplorations() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const prefersReduced = useReducedMotion();
  const localized = getLocalizedProjects(projects, locale);
  const featured = localized.filter((p) => p.featured);

  const [mode, setMode] = useState<HeroExplorationId>("N");
  const [hoveredCase, setHoveredCase] = useState<number>(0);

  // Shared floating cursor-following preview state (used ONLY on hover in I and L)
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

  const selectMode = useCallback((next: HeroExplorationId) => {
    setMode(next);
    setFloatingIndex(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("hero", next);
      window.history.replaceState(null, "", url.toString());
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const param = new URLSearchParams(window.location.search).get("hero")?.toUpperCase();
    if (
      param === "A" ||
      param === "B" ||
      param === "I" ||
      param === "M" ||
      param === "N" ||
      param === "O" ||
      param === "P" ||
      param === "Q"
    ) {
      setMode(param);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const k = e.key.toUpperCase();
      if (k === "1" || k === "A") selectMode("A");
      else if (k === "2" || k === "B") selectMode("B");
      else if (k === "3" || k === "I") selectMode("I");
      else if (k === "4" || k === "M") selectMode("M");
      else if (k === "5" || k === "N") selectMode("N");
      else if (k === "6" || k === "O") selectMode("O");
      else if (k === "7" || k === "P") selectMode("P");
      else if (k === "8" || k === "Q") selectMode("Q");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectMode]);

  const previewCase = featured[hoveredCase] ?? featured[0];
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

  const copyB = {
    bio: isEs
      ? "Soy Ivan Sierra. Combino research UX, arquitectura de información y diseño UI para ayudar a equipos de producto a crear experiencias claras y consistentes."
      : "I’m Ivan Sierra. I combine UX research, information architecture, and UI craft to help product teams build clear, consistent digital experiences.",
    primary: isEs ? "Explorar casos" : "Explore case studies",
    secondary: isEs ? "Trayectoria y CV" : "Experience & CV",
  };

  return (
    <>
      <section className="px-[var(--pad-x)] pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="max-w-[1360px] mx-auto">
          {/* ── A: Hover Case Reveal (Liked) ── */}
          {mode === "A" && (
            <div className="space-y-9 md:space-y-11">
              <div className="space-y-6">
                <Rise>
                  <TopIdentityLine isEs={isEs} />
                </Rise>

                <h1 className="text-[clamp(38px,6vw,88px)] font-semibold leading-[0.95] tracking-[-0.04em] max-w-[18ch]">
                  {isEs ? (
                    <>
                      <Reveal>Diseñador UI/UX Senior</Reveal>
                      <Reveal delay={0.06}>
                        para productos <span className="voice-serif">complejos.</span>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal>Senior UI/UX Designer</Reveal>
                      <Reveal delay={0.06}>
                        shaping complex <span className="voice-serif">products.</span>
                      </Reveal>
                    </>
                  )}
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                  <p className="lg:col-span-7 text-base md:text-lg leading-relaxed text-[var(--ink-2)] max-w-[54ch]">
                    {isEs
                      ? "Investigo cómo piensan los usuarios, ordeno arquitecturas de información y diseño interfaces y sistemas escalables listos para producción."
                      : "I research how people navigate products, structure clear information architecture, and craft production-ready interfaces and design systems."}
                  </p>
                  <div className="lg:col-span-5 lg:flex lg:justify-end">
                    <CleanActions
                      primaryLabel={isEs ? "Ver proyectos" : "Explore work"}
                      secondaryLabel={isEs ? "Ver CV" : "View CV"}
                    />
                  </div>
                </div>
              </div>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-2">
                <div className="lg:col-span-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {featured.map((p, idx) => {
                    const active = idx === hoveredCase;
                    return (
                      <Link
                        key={p.slug}
                        href={`/work/${p.slug}`}
                        transitionTypes={["nav-forward"]}
                        onMouseEnter={() => setHoveredCase(idx)}
                        onFocus={() => setHoveredCase(idx)}
                        className="group py-3.5 flex items-center justify-between gap-4 transition-colors"
                      >
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span
                            className={`font-mono text-xs transition-colors ${
                              active ? "text-[var(--signal)]" : "text-[var(--ink-3)]"
                            }`}
                          >
                            {p.index}
                          </span>
                          <span className="text-base md:text-lg font-medium tracking-tight text-[var(--ink)] truncate">
                            {p.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 shrink-0 font-mono text-xs text-[var(--ink-3)]">
                          <span className="hidden sm:inline">{p.pillar}</span>
                          <span className="group-hover:translate-x-1 group-hover:text-[var(--signal)] transition-all">
                            →
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="hidden lg:block lg:col-span-5">
                  <div className="space-y-2.5">
                    <div className="relative aspect-[16/10] rounded-[4px] overflow-hidden bg-[var(--bg-2)]">
                      {featured.map((p, idx) =>
                        p.heroImage ? (
                          <Image
                            key={p.slug}
                            src={p.heroImage.src}
                            width={p.heroImage.width}
                            height={p.heroImage.height}
                            alt={p.heroImage.alt}
                            priority
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                              idx === hoveredCase ? "opacity-100" : "opacity-0 pointer-events-none"
                            }`}
                            sizes="480px"
                          />
                        ) : null,
                      )}
                    </div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-3)]">
                      <span className="truncate pr-3">{previewCase?.headlineResult}</span>
                      <span>{previewCase?.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── B: Swiss Monolith (Liked) ── */}
          {mode === "B" && (
            <div className="min-h-[540px] md:min-h-[600px] flex flex-col justify-between gap-14">
              <div className="space-y-8">
                <Rise>
                  <TopIdentityLine isEs={isEs} />
                </Rise>

                <h1 className="text-[clamp(48px,7.8vw,116px)] font-semibold leading-[0.92] tracking-[-0.045em] max-w-[14ch]">
                  {isEs ? (
                    <>
                      <Reveal>De la investigación</Reveal>
                      <Reveal delay={0.06}>
                        a la interfaz <span className="voice-serif">final.</span>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal>From user research</Reveal>
                      <Reveal delay={0.06}>
                        to shipped <span className="voice-serif">interfaces.</span>
                      </Reveal>
                    </>
                  )}
                </h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-8 border-t border-[var(--line)]">
                <div className="lg:col-span-6 space-y-6">
                  <p className="text-base md:text-lg leading-relaxed text-[var(--ink-2)] max-w-[48ch]">
                    {copyB.bio}
                  </p>
                  <CleanActions primaryLabel={copyB.primary} secondaryLabel={copyB.secondary} />
                </div>

                <dl className="lg:col-span-6 grid grid-cols-3 gap-6 lg:text-right">
                  <div>
                    <dd className="text-3xl md:text-5xl font-semibold tracking-[-0.04em] tabular-nums">
                      13+
                    </dd>
                    <dt className="font-mono text-[11px] text-[var(--ink-3)] mt-1">
                      {isEs ? "Años en UI/UX" : "Years in UI/UX"}
                    </dt>
                  </div>
                  <div>
                    <dd className="text-3xl md:text-5xl font-semibold tracking-[-0.04em]">
                      Twilio
                    </dd>
                    <dt className="font-mono text-[11px] text-[var(--ink-3)] mt-1">
                      {isEs ? "Rol actual" : "Current role"}
                    </dt>
                  </div>
                  <div>
                    <dd className="text-3xl md:text-5xl font-semibold tracking-[-0.04em] voice-serif text-[var(--signal)]">
                      Honors
                    </dd>
                    <dt className="font-mono text-[11px] text-[var(--ink-3)] mt-1">
                      {isEs ? "Máster UX · UOC" : "MSc UX · UOC"}
                    </dt>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {/* ── I (NEW 1): Cursor-Following Word Reveal (Copy B + Layout G + Track D + Hover-only Preview) ── */}
          {mode === "I" && (
            <div
              onMouseMove={handleCursorMove}
              className="min-h-[560px] md:min-h-[620px] flex flex-col justify-between gap-12"
            >
              <div className="space-y-8 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Rise>
                    <TopIdentityLine isEs={isEs} />
                  </Rise>
                  <span className="hidden sm:inline font-mono text-[11px] text-[var(--ink-3)]">
                    {isEs ? "PASA EL CURSOR POR EL TITULAR" : "HOVER KEYWORDS TO PEEK"}
                  </span>
                </div>

                <h1 className="text-[clamp(46px,7.4vw,112px)] font-semibold leading-[0.92] tracking-[-0.045em] max-w-[15ch]">
                  {isEs ? (
                    <>
                      De la{" "}
                      <Link
                        href="/work/quadra-fintech-research"
                        onMouseEnter={() => setFloatingIndex(2)}
                        onMouseLeave={() => setFloatingIndex(null)}
                        className="relative inline-block border-b-2 border-[var(--signal)]/45 hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors"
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
                        className="relative inline-block border-b-2 border-[var(--signal)]/45 hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors"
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

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                  <p className="lg:col-span-7 text-base md:text-lg leading-relaxed text-[var(--ink-2)] max-w-[52ch]">
                    {copyB.bio}
                  </p>
                  <div className="lg:col-span-5 lg:flex lg:justify-end">
                    <CleanActions primaryLabel={copyB.primary} secondaryLabel={copyB.secondary} />
                  </div>
                </div>
              </div>

              <div className="pt-7 border-t border-[var(--line)]">
                <TrackRecordRow items={timelineItems} />
              </div>
            </div>
          )}

          {/* ── M: Kinetic Rule + Rotating Seal (Liked) ── */}
          {mode === "M" && (
            <div className="min-h-[560px] md:min-h-[620px] flex flex-col justify-between gap-12">
              <div className="space-y-8 pt-2">
                <div className="flex items-center justify-between gap-6">
                  <Rise>
                    <TopIdentityLine isEs={isEs} />
                  </Rise>
                  <span className="hidden md:inline font-mono text-[11px] text-[var(--ink-3)]">
                    BOGOTÁ · 04°36′N 74°04′W
                  </span>
                </div>

                <motion.div
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="h-px bg-[var(--line)]"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-9 space-y-7">
                    <h1 className="text-[clamp(46px,7vw,106px)] font-semibold leading-[0.92] tracking-[-0.045em] max-w-[14ch]">
                      {isEs ? (
                        <>
                          De la investigación
                          <br />
                          a la interfaz <span className="voice-serif">final.</span>
                        </>
                      ) : (
                        <>
                          From user research
                          <br />
                          to shipped <span className="voice-serif">interfaces.</span>
                        </>
                      )}
                    </h1>

                    <p className="text-base md:text-lg leading-relaxed text-[var(--ink-2)] max-w-[52ch]">
                      {copyB.bio}
                    </p>

                    <CleanActions primaryLabel={copyB.primary} secondaryLabel={copyB.secondary} />
                  </div>

                  {/* Minimalist Rotating Typographic Seal */}
                  <div className="hidden lg:flex lg:col-span-3 justify-end">
                    <a
                      href="#work"
                      aria-label={copyB.primary}
                      className="group relative w-36 h-36 flex items-center justify-center rounded-pill border border-[var(--line)] hover:border-[var(--signal)] transition-colors"
                    >
                      <svg
                        viewBox="0 0 120 120"
                        className={`w-28 h-28 text-[var(--ink-2)] group-hover:text-[var(--ink)] transition-colors ${
                          prefersReduced ? "" : "animate-[spin_22s_linear_infinite] group-hover:[animation-play-state:paused]"
                        }`}
                      >
                        <defs>
                          <path
                            id="heroSealPath"
                            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                          />
                        </defs>
                        <text className="fill-current font-mono text-[8.5px] tracking-[2.4px] uppercase">
                          <textPath href="#heroSealPath">
                            UI/UX · SYSTEMS · RESEARCH · 13+ YRS ·
                          </textPath>
                        </text>
                      </svg>
                      <span className="absolute font-mono text-base text-[var(--ink)] group-hover:text-[var(--signal)] group-hover:translate-y-0.5 transition-all">
                        ↓
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-7 border-t border-[var(--line)]">
                <TrackRecordRow items={timelineItems} />
              </div>
            </div>
          )}

          {/* ── N (NEW 1): Fusion I + M (Keyword Hover + Kinetic Rule + Rotating Seal) ── */}
          {mode === "N" && (
            <div
              onMouseMove={handleCursorMove}
              className="min-h-[560px] md:min-h-[620px] flex flex-col justify-between gap-12"
            >
              <div className="space-y-8 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Rise>
                    <TopIdentityLine isEs={isEs} />
                  </Rise>
                  <span className="hidden md:inline font-mono text-[11px] text-[var(--ink-3)]">
                    {isEs ? "HOVER EN PALABRAS CLAVE" : "HOVER KEYWORDS TO PEEK"}
                  </span>
                </div>

                <motion.div
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="h-px bg-[var(--line)]"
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
                      {copyB.bio}
                    </p>

                    <CleanActions primaryLabel={copyB.primary} secondaryLabel={copyB.secondary} />
                  </div>

                  <div className="hidden lg:flex lg:col-span-3 justify-end">
                    <RotatingSeal label={copyB.primary} prefersReduced={prefersReduced} />
                  </div>
                </div>
              </div>

              <div className="pt-7 border-t border-[var(--line)]">
                <TrackRecordRow items={timelineItems} />
              </div>
            </div>
          )}

          {/* ── O (NEW 2): Top-Right Seal + Full-Width Giant Headline (I Hover + M Seal) ── */}
          {mode === "O" && (
            <div
              onMouseMove={handleCursorMove}
              className="min-h-[560px] md:min-h-[620px] flex flex-col justify-between gap-12"
            >
              <div className="space-y-8 pt-2">
                <div className="flex items-center justify-between gap-6">
                  <div className="space-y-3">
                    <Rise>
                      <TopIdentityLine isEs={isEs} />
                    </Rise>
                    <div className="font-mono text-[11px] text-[var(--ink-3)]">
                      BOGOTÁ · 04°36′N 74°04′W · {isEs ? "HOVER EN PALABRAS" : "HOVER KEYWORDS"}
                    </div>
                  </div>
                  <div className="hidden md:block shrink-0">
                    <RotatingSeal
                      label={copyB.primary}
                      prefersReduced={prefersReduced}
                      size="sm"
                    />
                  </div>
                </div>

                <motion.div
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="h-px bg-[var(--line)]"
                />

                <h1 className="text-[clamp(48px,8vw,120px)] font-semibold leading-[0.9] tracking-[-0.045em] max-w-[15ch]">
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

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                  <p className="lg:col-span-7 text-base md:text-lg leading-relaxed text-[var(--ink-2)] max-w-[52ch]">
                    {copyB.bio}
                  </p>
                  <div className="lg:col-span-5 lg:flex lg:justify-end">
                    <CleanActions primaryLabel={copyB.primary} secondaryLabel={copyB.secondary} />
                  </div>
                </div>
              </div>

              <div className="pt-7 border-t border-[var(--line)]">
                <TrackRecordRow items={timelineItems} />
              </div>
            </div>
          )}

          {/* ── P (NEW 3): Inverted Signal Seal + Dual Kinetic Rules ── */}
          {mode === "P" && (
            <div
              onMouseMove={handleCursorMove}
              className="min-h-[560px] md:min-h-[620px] flex flex-col justify-between gap-12"
            >
              <div className="space-y-8 pt-2">
                <div className="flex items-center justify-between gap-6">
                  <Rise>
                    <TopIdentityLine isEs={isEs} />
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
                      {copyB.bio}
                    </p>

                    <CleanActions primaryLabel={copyB.primary} secondaryLabel={copyB.secondary} />
                  </div>

                  <div className="hidden lg:flex lg:col-span-3 justify-end">
                    <RotatingSeal
                      label={copyB.primary}
                      prefersReduced={prefersReduced}
                      variant="inverted"
                    />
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
                <TrackRecordRow items={timelineItems} />
              </div>
            </div>
          )}

          {/* ── Q (NEW 4): 3-Pillar Bio Hover + Architectural Seal ── */}
          {mode === "Q" && (
            <div
              onMouseMove={handleCursorMove}
              className="min-h-[560px] md:min-h-[620px] flex flex-col justify-between gap-12"
            >
              <div className="space-y-8 pt-2">
                <div className="flex items-center justify-between gap-6">
                  <Rise>
                    <TopIdentityLine isEs={isEs} />
                  </Rise>
                  <span className="hidden md:inline font-mono text-[11px] text-[var(--ink-3)]">
                    {isEs ? "HOVER EN DISCIPLINAS DEL BIO" : "HOVER BIO DISCIPLINES"}
                  </span>
                </div>

                <motion.div
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="h-px bg-[var(--line)]"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-9 space-y-7">
                    <h1 className="text-[clamp(46px,7vw,106px)] font-semibold leading-[0.92] tracking-[-0.045em] max-w-[14ch]">
                      {isEs ? (
                        <>
                          De la investigación
                          <br />
                          a la interfaz <span className="voice-serif">final.</span>
                        </>
                      ) : (
                        <>
                          From user research
                          <br />
                          to shipped <span className="voice-serif">interfaces.</span>
                        </>
                      )}
                    </h1>

                    <p className="text-base md:text-xl leading-relaxed text-[var(--ink-2)] max-w-[54ch]">
                      {isEs ? (
                        <>
                          Soy Ivan Sierra. Combino{" "}
                          <Link
                            href="/work/quadra-fintech-research"
                            onMouseEnter={() => setFloatingIndex(2)}
                            onMouseLeave={() => setFloatingIndex(null)}
                            className="text-[var(--ink)] font-medium border-b border-[var(--signal)]/60 hover:text-[var(--signal)] transition-colors"
                          >
                            research UX
                          </Link>
                          ,{" "}
                          <Link
                            href="/work/mnac-information-architecture"
                            onMouseEnter={() => setFloatingIndex(1)}
                            onMouseLeave={() => setFloatingIndex(null)}
                            className="text-[var(--ink)] font-medium border-b border-[var(--signal)]/60 hover:text-[var(--signal)] transition-colors"
                          >
                            arquitectura de información
                          </Link>{" "}
                          y{" "}
                          <Link
                            href="/work/cj-design-system"
                            onMouseEnter={() => setFloatingIndex(0)}
                            onMouseLeave={() => setFloatingIndex(null)}
                            className="text-[var(--ink)] font-medium border-b border-[var(--signal)]/60 hover:text-[var(--signal)] transition-colors"
                          >
                            diseño UI
                          </Link>{" "}
                          para ayudar a equipos de producto a crear experiencias claras y consistentes.
                        </>
                      ) : (
                        <>
                          I’m Ivan Sierra. I combine{" "}
                          <Link
                            href="/work/quadra-fintech-research"
                            onMouseEnter={() => setFloatingIndex(2)}
                            onMouseLeave={() => setFloatingIndex(null)}
                            className="text-[var(--ink)] font-medium border-b border-[var(--signal)]/60 hover:text-[var(--signal)] transition-colors"
                          >
                            UX research
                          </Link>
                          ,{" "}
                          <Link
                            href="/work/mnac-information-architecture"
                            onMouseEnter={() => setFloatingIndex(1)}
                            onMouseLeave={() => setFloatingIndex(null)}
                            className="text-[var(--ink)] font-medium border-b border-[var(--signal)]/60 hover:text-[var(--signal)] transition-colors"
                          >
                            information architecture
                          </Link>
                          , and{" "}
                          <Link
                            href="/work/cj-design-system"
                            onMouseEnter={() => setFloatingIndex(0)}
                            onMouseLeave={() => setFloatingIndex(null)}
                            className="text-[var(--ink)] font-medium border-b border-[var(--signal)]/60 hover:text-[var(--signal)] transition-colors"
                          >
                            UI craft
                          </Link>{" "}
                          to help product teams build clear, consistent digital experiences.
                        </>
                      )}
                    </p>

                    <CleanActions primaryLabel={copyB.primary} secondaryLabel={copyB.secondary} />
                  </div>

                  <div className="hidden lg:flex lg:col-span-3 flex-col items-end gap-4">
                    <RotatingSeal label={copyB.primary} prefersReduced={prefersReduced} />
                    <span className="font-mono text-[10px] text-[var(--ink-3)] text-right">
                      {isEs ? "3 CASOS · 2024—2026" : "3 CASE STUDIES · 2024—2026"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-7 border-t border-[var(--line)]">
                <TrackRecordRow items={timelineItems} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ——— FLOATING HOVER-ONLY PREVIEW (only visible on hover in I, N, O, P, Q) ——— */}
      {(mode === "I" || mode === "N" || mode === "O" || mode === "P" || mode === "Q") && (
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
                  <Image
                    key={p.slug}
                    src={p.heroImage.src}
                    width={p.heroImage.width}
                    height={p.heroImage.height}
                    alt={p.heroImage.alt}
                    priority
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
                      idx === floatingIndex ? "opacity-100" : "opacity-0"
                    }`}
                    sizes="290px"
                  />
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
      )}

      {/* ——— MINIMAL CORNER EXPLORATION SWITCHER (A, B, I..M) ——— */}
      <div className="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-32px)]">
        <div
          className="rounded-pill border border-[var(--line)] bg-[var(--surface)]/92 backdrop-blur-md p-1 flex items-center gap-0.5 sm:gap-1 font-mono text-[11px] shadow-[0_6px_20px_rgba(0,0,0,0.08)] overflow-x-auto"
          role="group"
          aria-label={isEs ? "Exploraciones de Hero" : "Hero explorations"}
        >
          {EXPLORATIONS.map((item) => {
            const active = item.id === mode;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectMode(item.id)}
                aria-pressed={active}
                title={isEs ? item.titleEs : item.titleEn}
                className={`px-2 sm:px-2.5 py-1 rounded-pill transition-colors cursor-pointer shrink-0 ${
                  active
                    ? "bg-[var(--ink)] text-[var(--bg)] font-semibold"
                    : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                }`}
              >
                {item.id}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
