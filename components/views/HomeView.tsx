"use client";

import Link from "next/link";
import { Page } from "@/components/layout/Page";
import { ProjectPlate } from "@/components/blocks/ProjectPlate";
import { Reveal, Rise } from "@/components/motion/Reveal";
import { projects } from "@/lib/projects";
import { getLocalizedProjects } from "@/lib/projects-es";
import { useLocale } from "@/lib/i18n";

export function HomeView() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const localized = getLocalizedProjects(projects, locale);
  const featured = localized.filter((p) => p.featured);
  const archive = localized.filter((p) => !p.featured);

  const metaStats = isEs
    ? [
        { k: "Rol actual", v: "UI Designer en Twilio" },
        { k: "Experiencia", v: "+13 años en productos digitales" },
        { k: "Educación", v: "Máster UX (UOC) · Matrícula de Honor en AI" },
        { k: "Enfoque", v: "Design Systems · AI · UI Craft" },
      ]
    : [
        { k: "Current role", v: "UI Designer at Twilio" },
        { k: "Experience", v: "13+ years in digital products" },
        { k: "Education", v: "MSc UX (UOC) · Honors in IA" },
        { k: "Focus", v: "Design Systems · IA · UI Craft" },
      ];

  const pillars = isEs
    ? [
        {
          num: "01",
          title: "UX Centrado en Usuarios y AI",
          desc: "Basando cada producto en investigación con usuarios, arquitectura de información clara y flujos intuitivos que reducen la carga cognitiva.",
        },
        {
          num: "02",
          title: "UI Craft e Interacción",
          desc: "Diseñando jerarquía visual nítida, interfaces accesibles (WCAG) y micro-interacciones con propósito que guían y convierten.",
        },
        {
          num: "03",
          title: "Sistemas de Diseño Escalables",
          desc: "Construyendo librerías con tokens y estándares claros de uso en Figma para que los equipos entreguen experiencias consistentes a escala.",
        },
      ]
    : [
        {
          num: "01",
          title: "User-Centered UX & IA",
          desc: "Grounding every product in user research, clear information architecture, and intuitive flows that remove friction and lower cognitive load.",
        },
        {
          num: "02",
          title: "UI Craft & Interaction",
          desc: "Designing sharp visual hierarchy, accessible interfaces (WCAG), and purposeful micro-interactions that guide users and drive conversion.",
        },
        {
          num: "03",
          title: "Scalable Design Systems",
          desc: "Building tokenized component libraries and clear usage standards in Figma so teams can ship consistent experiences at scale.",
        },
      ];

  return (
    <Page>
      {/* ——— HERO ——— */}
      <section className="px-[var(--pad-x)] pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="max-w-[1360px] mx-auto">
          <Rise className="inline-flex items-center gap-2.5 font-mono text-xs text-[var(--ink-2)] mb-8">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-[var(--ok)] animate-ping opacity-40" />
              <span className="relative w-2 h-2 rounded-full bg-[var(--ok)]" />
            </span>
            <span>
              {isEs
                ? "Disponible para proyectos · Bogotá (GMT-5) · Remoto"
                : "Available for work · Bogotá (GMT-5) · Remote"}
            </span>
          </Rise>

          <h1 className="text-[clamp(44px,7vw,108px)] font-semibold leading-[0.94] tracking-[-0.04em] max-w-[15ch]">
            {isEs ? (
              <>
                <Reveal>Diseñando el sistema</Reveal>
                <Reveal delay={0.07}>
                  detrás de la <span className="voice-serif">interfaz.</span>
                </Reveal>
              </>
            ) : (
              <>
                <Reveal>Designing the system</Reveal>
                <Reveal delay={0.07}>
                  behind the <span className="voice-serif">interface.</span>
                </Reveal>
              </>
            )}
          </h1>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Rise delay={0.15} className="lg:col-span-7">
              <p className="text-lg md:text-xl leading-relaxed text-[var(--ink-2)] max-w-[54ch]">
                {isEs ? (
                  <>
                    Soy <strong className="text-[var(--ink)] font-medium">Ivan Sierra</strong>,{" "}
                    <strong className="text-[var(--ink)] font-medium">
                      Diseñador UI/UX y de Experiencia Senior
                    </strong>{" "}
                    con <strong className="text-[var(--ink)] font-medium">+13 años</strong> creando
                    interfaces intuitivas, sistemas de diseño escalables y arquitectura de
                    información respaldada por investigación.
                  </>
                ) : (
                  <>
                    I’m <strong className="text-[var(--ink)] font-medium">Ivan Sierra</strong>, a
                    Senior{" "}
                    <strong className="text-[var(--ink)] font-medium">
                      UI/UX &amp; Experience Designer
                    </strong>{" "}
                    with <strong className="text-[var(--ink)] font-medium">13+ years</strong>{" "}
                    crafting intuitive interfaces, scalable design systems, and research-backed
                    information architecture.
                  </>
                )}
              </p>
            </Rise>

            <Rise delay={0.22} className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
              <a href="#work" className="bp-btn bp-btn--primary">
                <span>{isEs ? "Proyectos seleccionados" : "Selected work"}</span>
                <span className="bp-btn__icon">↓</span>
              </a>
              <Link href="/cv" className="bp-btn bp-btn--ghost">
                <span>{isEs ? "Hoja de vida / CV" : "Resume / CV"}</span>
                <span className="bp-btn__icon">→</span>
              </Link>
            </Rise>
          </div>

          <Rise
            delay={0.28}
            className="mt-14 pt-6 border-t border-[var(--line)] grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {metaStats.map((item) => (
              <div key={item.k}>
                <div className="font-mono text-[11px] text-[var(--ink-3)]">{item.k}</div>
                <div className="text-sm font-medium mt-1">{item.v}</div>
              </div>
            ))}
          </Rise>
        </div>
      </section>

      {/* ——— SELECTED WORK ——— */}
      <section
        id="work"
        className="scroll-mt-16 px-[var(--pad-x)] pt-24 md:pt-36 pb-24 md:pb-32 border-t border-[var(--line)] bg-[var(--bg-work)] transition-colors duration-350"
      >
        <div className="max-w-[1360px] mx-auto">
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 md:pb-24">
            <h2 className="lg:col-span-8 text-[clamp(48px,7vw,108px)] font-semibold leading-[0.92] tracking-[-0.045em]">
              <Reveal>
                {isEs ? (
                  <>
                    Trabajo <span className="voice-serif">selecto</span>
                  </>
                ) : (
                  <>
                    Selected <span className="voice-serif">work</span>
                  </>
                )}
                <span className="ml-3 align-baseline font-mono text-[0.22em] font-normal tracking-normal text-[var(--ink-3)]">
                  ({String(featured.length).padStart(2, "0")})
                </span>
              </Reveal>
            </h2>
            <Rise className="lg:col-span-4 space-y-4">
              <p className="text-base text-[var(--ink-2)] leading-relaxed">
                {isEs
                  ? "Tres proyectos en sistemas de diseño, arquitectura de información e investigación de producto — documentados del problema al resultado."
                  : "Three projects across design systems, information architecture and product research — each documented from problem to outcome."}
              </p>
              <Link href="/work" className="inline-flex items-center gap-2 text-sm font-medium">
                <span className="link-underline">
                  {isEs ? `Todos los proyectos (${projects.length})` : `All projects (${projects.length})`}
                </span>
                <span className="font-mono">→</span>
              </Link>
            </Rise>
          </header>

          <div className="space-y-20 md:space-y-28">
            {featured.map((project) => (
              <ProjectPlate key={project.slug} project={project} total={featured.length} />
            ))}
          </div>

          <div className="mt-28 md:mt-44">
            <Rise className="flex items-baseline justify-between pb-5">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                {isEs ? "Más proyectos" : "More work"}
              </h3>
              <span className="font-mono text-xs text-[var(--ink-3)]">
                {String(archive.length).padStart(2, "0")} {isEs ? "proyectos" : "projects"}
              </span>
            </Rise>
            <div className="focus-list border-t border-[var(--line)]">
              {archive.map((p) => (
                <Link
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  transitionTypes={["nav-forward"]}
                  data-cursor={isEs ? "Ver caso" : "View case"}
                  className="grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-6 py-6 border-b border-[var(--line)]"
                >
                  <span className="md:col-span-1 font-mono text-xs text-[var(--ink-3)]">{p.index}</span>
                  <span className="md:col-span-4 text-lg md:text-xl font-semibold tracking-tight">
                    {p.title}
                  </span>
                  <span className="md:col-span-5 text-sm text-[var(--ink-2)]">{p.headlineResult}</span>
                  <span className="md:col-span-2 font-mono text-xs text-[var(--ink-3)] md:text-right">
                    {p.client} · {p.year} <span className="row-arrow">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——— HOW I WORK ——— */}
      <section className="px-[var(--pad-x)] py-20 md:py-24 border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Rise className="lg:col-span-4 space-y-3">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] leading-tight">
              {isEs ? (
                <>
                  Cómo <span className="voice-serif font-normal">trabajo</span>
                </>
              ) : (
                <>
                  How I <span className="voice-serif font-normal">work</span>
                </>
              )}
            </h2>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed max-w-[34ch]">
              {isEs
                ? "Combinando metodología UX centrada en el usuario con precisión UI y sistemas escalables."
                : "Combining user-centered UX methodology with high-precision UI craft and scalable systems."}
            </p>
          </Rise>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, i) => (
              <Rise key={pillar.num} delay={i * 0.06} className="space-y-2">
                <span className="font-mono text-xs text-[var(--ink-3)]">{pillar.num}</span>
                <h3 className="text-base font-semibold tracking-tight">{pillar.title}</h3>
                <p className="text-sm text-[var(--ink-2)] leading-relaxed">{pillar.desc}</p>
              </Rise>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
