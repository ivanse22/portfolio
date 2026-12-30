"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Page } from "@/components/layout/Page";
import { Reveal, Rise } from "@/components/motion/Reveal";
import { useLocale } from "@/lib/i18n";

export function AboutView() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const prefersReduced = useReducedMotion();
  const [showEarlier, setShowEarlier] = useState(false);

  const snapshot = isEs
    ? [
        { v: "13+", l: "Años en UI/UX y Producto" },
        { v: "Twilio", l: "UI Designer actual" },
        { v: "Honors", l: "Máster UX · IA (UOC)" },
        { v: "EST", l: "Remoto · ES / EN" },
      ]
    : [
        { v: "13+", l: "Years in UI/UX & Product" },
        { v: "Twilio", l: "Current UI Designer" },
        { v: "Honors", l: "MSc UX · IA (UOC)" },
        { v: "EST", l: "Remote · ES / EN" },
      ];

  const brands = [
    "Twilio",
    "CJ Affiliate",
    "Marriott CALA",
    "Sheraton",
    "BMW",
    "Hyundai",
    "Nestlé",
    "MNAC",
  ];

  const principles = isEs
    ? [
        {
          code: "01",
          title: "Research antes que píxeles",
          desc: "Valido flujos con entrevistas, card sorting, tree testing y pruebas en Maze antes de llevar una pantalla a alta fidelidad.",
        },
        {
          code: "02",
          title: "Sistemas con paridad en código",
          desc: "Diseño con tokens semánticos en Figma y prototipo en React + Tailwind para que lo aprobado sea exactamente lo que llega a producción.",
        },
        {
          code: "03",
          title: "Claridad ante la complejidad",
          desc: "Conviertiendo reglas fiscales, arquitecturas institucionales o ecosistemas SaaS en interfaces accesibles (WCAG) que reducen fricción.",
        },
      ]
    : [
        {
          code: "01",
          title: "Research before pixels",
          desc: "I validate flows with user interviews, card sorting, tree testing, and Maze usability studies before committing to high-fidelity UI.",
        },
        {
          code: "02",
          title: "Systems with code parity",
          desc: "I build tokenized Figma libraries and React + Tailwind prototypes so what gets approved in design ships 1:1 in production.",
        },
        {
          code: "03",
          title: "Clarity under complexity",
          desc: "Turning regulatory fintech flows, museum taxonomies, and enterprise SaaS surfaces into WCAG-accessible interfaces with low cognitive load.",
        },
      ];

  const stackColumns = isEs
    ? [
        {
          code: "01",
          title: "Producto, UI e Interacción",
          items: [
            "Diseño de Producto (SaaS y B2B)",
            "User Interface (UI) Craft",
            "Diseño de Interacción (IxD)",
            "Responsive y Mobile-First",
            "Landing Systems de Conversión",
          ],
        },
        {
          code: "02",
          title: "Design Systems y Tokens",
          items: [
            "Figma y FigJam (Variables, Auto-Layout)",
            "Design Tokens y Tokenización",
            "Arquitectura Basada en Componentes",
            "Documentación Reutilizable",
            "Handoff a Ingeniería y Gobernanza",
          ],
        },
        {
          code: "03",
          title: "UX, AI y Accesibilidad",
          items: [
            "Arquitectura de Información (Honores)",
            "UX Research y Pruebas de Usabilidad",
            "Card Sorting, Tree Testing y Maze",
            "Accesibilidad (WCAG AA/AAA)",
            "Interacción Persona-Computador (HCI)",
          ],
        },
        {
          code: "04",
          title: "Código y Colaboración",
          items: [
            "Prototipado en React y Tailwind CSS",
            "CMS Enterprise (HubSpot, Framer)",
            "Equipos Ágiles Multidisciplinarios",
            "Español (Nativo) · Inglés (Profesional)",
            "Base Bogotá · Alineación completa EST",
          ],
        },
      ]
    : [
        {
          code: "01",
          title: "Product, UI & Interaction",
          items: [
            "Product Design (SaaS & B2B)",
            "User Interface (UI) Craft",
            "Interaction Design (IxD)",
            "Responsive & Mobile-First",
            "Conversion-Driven Landing Systems",
          ],
        },
        {
          code: "02",
          title: "Design Systems & Tokens",
          items: [
            "Figma & FigJam (Variables, Auto-Layout)",
            "Design Tokens & Tokenization",
            "Component-Based Architecture",
            "Reusable Module Documentation",
            "Developer Handoff & Governance",
          ],
        },
        {
          code: "03",
          title: "UX, IA & Accessibility",
          items: [
            "Information Architecture (Honors)",
            "User Research & Usability Testing",
            "Card Sorting, Tree Testing & Maze",
            "Accessibility Compliance (WCAG)",
            "Human-Computer Interaction (HCI)",
          ],
        },
        {
          code: "04",
          title: "Code & Collaboration",
          items: [
            "React & Tailwind CSS Prototyping",
            "Enterprise CMS (HubSpot, Framer)",
            "Agile Cross-Functional Teams",
            "Spanish (Native) · English (Pro Working)",
            "Bogotá-Based · Full EST Overlap",
          ],
        },
      ];

  const timeline = isEs
    ? [
        {
          period: "Junio 2024 — Presente",
          current: true,
          role: "UI Designer",
          org: "Twilio",
          location: "Remoto · Marketing Global",
          tags: ["Design Systems", "Enterprise Web", "Handoff"],
          bullets: [
            "Diseño y mantenimiento de componentes UI escalables para el sitio global de Twilio, garantizando alineación estricta con su design system.",
            "Colaboración ágil con ingeniería, product managers y contenido para entregar landing pages de alta fidelidad enfocadas en conversión.",
            "Documentación de módulos visuales reutilizables para agilizar el handoff y reducir tiempos de implementación entre equipos.",
          ],
        },
        {
          period: "2020 — 2024",
          current: false,
          role: "Senior UI & Visual Designer",
          org: "PGD Publicis (CJ Affiliate)",
          location: "Remoto · Ecosistema Global",
          tags: ["UI Kit", "Web Architecture", "WCAG"],
          bullets: [
            "Liderazgo de diseño de interfaz y dirección visual para el ecosistema digital de CJ Affiliate: sitios responsive, sistema de componentes y hubs de contenido.",
            "Traducción de requerimientos complejos de marketing y producto en layouts intuitivos, flujos de interacción y prototipos validados.",
          ],
        },
        {
          period: "2018 — 2020",
          current: false,
          role: "Senior Art Director",
          org: "Nobox",
          location: "Marriott CALA · Sheraton",
          tags: ["Hospitality", "E-commerce", "Team Lead"],
          bullets: [
            "Transformación digital para Marriott CALA y Sheraton mediante diseño web responsive, interfaces de e-commerce y storytelling visual.",
            "Liderazgo de equipos creativos remotos entregando productos digitales de alto estándar visual bajo plazos exigentes.",
          ],
        },
        {
          period: "2016 — 2018",
          current: false,
          role: "Senior Art Director",
          org: "Beat MullenLowe SSP3",
          location: "BMW · Hyundai · Nestlé",
          tags: ["Mobile Apps", "E-commerce", "Mentorship"],
          bullets: [
            "Dirección del departamento de diseño digital supervisando apps móviles, plataformas e-commerce y estrategia UI para BMW, Hyundai y Nestlé.",
            "Mentoría a diseñadores junior e implementación de flujos eficientes para prototipado y producción digital.",
          ],
        },
        {
          period: "2014 — 2016",
          current: false,
          role: "Senior Art Director (Depto. Digital)",
          org: "Sistole – Sancho BBDO",
          location: "Bogotá, Colombia",
          tags: ["Digital Ecosystems", "Interactive UI"],
          bullets: [
            "Dirección visual y diseño de interfaces para ecosistemas digitales, sitios responsive y hubs de contenido enfocados en accesibilidad y precisión.",
          ],
        },
      ]
    : [
        {
          period: "June 2024 — Present",
          current: true,
          role: "UI Designer",
          org: "Twilio",
          location: "Remote · Global Marketing",
          tags: ["Design Systems", "Enterprise Web", "Handoff"],
          bullets: [
            "Design and maintain scalable UI components for Twilio’s global marketing website with strict design system alignment.",
            "Partner with developers, PMs, and content teams in agile sprints to ship high-fidelity, conversion-focused landing pages.",
            "Document reusable visual modules to streamline developer handoff and reduce implementation time across teams.",
          ],
        },
        {
          period: "2020 — 2024",
          current: false,
          role: "Senior UI & Visual Designer",
          org: "PGD Publicis (CJ Affiliate)",
          location: "Remote · Global Ecosystem",
          tags: ["UI Kit", "Web Architecture", "WCAG"],
          bullets: [
            "Led interface design and visual direction for CJ Affiliate’s digital ecosystem, spanning responsive sites, design systems, and content hubs.",
            "Translated complex business and marketing requirements into intuitive UI layouts, interaction flows, and interactive prototypes.",
          ],
        },
        {
          period: "2018 — 2020",
          current: false,
          role: "Senior Art Director",
          org: "Nobox",
          location: "Marriott CALA · Sheraton",
          tags: ["Hospitality", "E-commerce", "Team Lead"],
          bullets: [
            "Partnered with Marriott CALA and Sheraton to elevate their digital presence through responsive web, e-commerce UI, and visual storytelling.",
            "Led remote creative teams to ship high-craft digital experiences under tight timelines.",
          ],
        },
        {
          period: "2016 — 2018",
          current: false,
          role: "Senior Art Director",
          org: "Beat MullenLowe SSP3",
          location: "BMW · Hyundai · Nestlé",
          tags: ["Mobile Apps", "E-commerce", "Mentorship"],
          bullets: [
            "Led the digital design department overseeing mobile apps, e-commerce platforms, and UI strategy for BMW, Hyundai, and Nestlé.",
            "Mentored junior designers and established faster workflows for prototyping and digital production.",
          ],
        },
        {
          period: "2014 — 2016",
          current: false,
          role: "Senior Art Director (Digital Dept.)",
          org: "Sistole – Sancho BBDO",
          location: "Bogotá, Colombia",
          tags: ["Digital Ecosystems", "Interactive UI"],
          bullets: [
            "Led interface design and visual direction for digital ecosystems, responsive websites, and content hubs with pixel-level craft.",
          ],
        },
      ];

  const primaryRoles = timeline.slice(0, 3);
  const earlierRoles = timeline.slice(3);

  const education = isEs
    ? [
        {
          year: "UOC · Matrícula de Honor en AI",
          title: "Máster en Diseño de Interacción y Experiencia de Usuario",
          institution: "Universitat Oberta de Catalunya (UOC)",
          detail:
            "Investigación UX, Arquitectura de la Información (Matrícula de Honor), Pruebas de Usabilidad e Interacción Persona-Computador (HCI).",
        },
        {
          year: "2015",
          title: "Profesional en Diseño Gráfico",
          institution: "Universidad Los Libertadores",
          detail: "Comunicación visual, tipografía, sistemas editoriales y fundamentos de diseño digital.",
        },
      ]
    : [
        {
          year: "UOC · Honors in IA",
          title: "Master’s Degree in Interaction Design & User Experience",
          institution: "Universitat Oberta de Catalunya (UOC)",
          detail:
            "User Research, Information Architecture (Matrícula de Honor), Usability Testing, and Human-Computer Interaction (HCI).",
        },
        {
          year: "2015",
          title: "B.A. in Graphic Design",
          institution: "Universidad Los Libertadores",
          detail: "Visual communication, typography, editorial systems, and digital design foundations.",
        },
      ];

  const certifications = isEs
    ? [
        {
          year: "2023",
          title: "Certified Product Designer",
          institution: "Dribbble",
          detail: "Diseño de producto de principio a fin, desde investigación hasta prototipado de alta fidelidad.",
        },
        {
          year: "2022",
          title: "Design Systems Bootcamp",
          institution: "Memorisely",
          detail: "Sistemas de diseño escalables, tokenización y librerías de componentes en Figma.",
        },
        {
          year: "2020",
          title: "Certificaciones en Diseño de Interfaces y Usabilidad",
          institution: "Platzi",
          detail: "Fundamentos de diseño UI, UX research y accesibilidad (WCAG).",
        },
      ]
    : [
        {
          year: "2023",
          title: "Certified Product Designer",
          institution: "Dribbble",
          detail: "End-to-end product design training, from user research to high-fidelity prototyping.",
        },
        {
          year: "2022",
          title: "Design Systems Bootcamp",
          institution: "Memorisely",
          detail: "Scalable design systems, tokenization, and component libraries using Figma.",
        },
        {
          year: "2020",
          title: "Interface Design & Usability Certifications",
          institution: "Platzi",
          detail: "UI design, UX research, and accessibility (WCAG) fundamentals.",
        },
      ];

  return (
    <Page className="px-[var(--pad-x)] pt-12 md:pt-20 pb-20">
      <div className="max-w-[1360px] mx-auto space-y-20 md:space-y-24">
        {/* ——— EXECUTIVE HEADER + EDITORIAL PORTRAIT + ABOVE-FOLD CTAS ——— */}
        <header className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--ink-2)]">
                <span className="relative flex w-2 h-2 shrink-0">
                  <span className="absolute inset-0 rounded-pill bg-[var(--ok)] animate-ping opacity-40" />
                  <span className="relative w-2 h-2 rounded-pill bg-[var(--ok)]" />
                </span>
                <span className="text-[var(--signal)]">
                  {isEs
                    ? "Sobre mí · Senior UI/UX & Experience Designer"
                    : "About · Senior UI/UX & Experience Designer"}
                </span>
              </div>

              <h1 className="text-[clamp(36px,5.1vw,74px)] font-semibold tracking-[-0.045em] leading-[0.95]">
                {isEs ? (
                  <>
                    <Reveal>Soy Ivan y ayudo a equipos</Reveal>
                    <Reveal delay={0.06}>
                      a diseñar con <span className="voice-serif font-normal">claridad.</span>
                    </Reveal>
                  </>
                ) : (
                  <>
                    <Reveal>I’m Ivan, helping teams</Reveal>
                    <Reveal delay={0.06}>
                      design with <span className="voice-serif font-normal">clarity.</span>
                    </Reveal>
                  </>
                )}
              </h1>

              <p className="text-base md:text-xl text-[var(--ink-2)] leading-relaxed max-w-[54ch]">
                {isEs
                  ? "Senior UI/UX Designer en Twilio con +13 años diseñando plataformas SaaS, productos fintech y design systems listos para producción."
                  : "Senior UI/UX Designer at Twilio with 13+ years shaping SaaS platforms, fintech products, and production-ready design systems."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="/Ivan_Sierra_CV.pdf"
                  download="Ivan_Sierra_CV.pdf"
                  className="bp-btn bp-btn--primary"
                >
                  <span>{isEs ? "Descargar CV (PDF)" : "Download CV (PDF)"}</span>
                  <span className="bp-btn__icon">↓</span>
                </a>
                <Link href="/contact" className="bp-btn bp-btn--ghost">
                  <span>{isEs ? "Contactar" : "Get in touch"}</span>
                  <span className="bp-btn__icon">→</span>
                </Link>
                <a
                  href="https://www.linkedin.com/in/ivansierrae/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[4px] bg-[#0A66C2] text-[#FFFFFF] font-mono text-xs font-medium hover:bg-[#004182] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Editorial B&W Portrait */}
            <Rise className="lg:col-span-4 space-y-3">
              <div className="relative aspect-[4/5] max-w-[340px] lg:max-w-none rounded-[4px] overflow-hidden border border-[var(--line)] bg-[var(--bg-2)]">
                <Image
                  src="/images/ivan-sierra-portrait-color.jpg"
                  alt="Ivan Sierra — Senior UI/UX & Experience Designer"
                  width={1101}
                  height={1621}
                  quality={95}
                  priority
                  className="w-full h-full object-cover object-top"
                  sizes="(max-width: 1024px) 340px, 420px"
                />
              </div>
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[var(--ink-3)] max-w-[340px] lg:max-w-none">
                <span>Bogotá · GMT-5 (EST overlap)</span>
                <span>ES / EN</span>
              </div>
            </Rise>
          </div>

          <motion.div
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="h-px bg-[var(--ink)]/20"
          />

          {/* Recruiter Quick-Scan Snapshot */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-4 border-b border-[var(--line)]">
            {snapshot.map((item, idx) => (
              <div key={item.l} className="pb-4">
                <dd
                  className={`text-3xl md:text-4xl font-semibold tracking-[-0.04em] tabular-nums ${
                    idx === 2 ? "voice-serif text-[var(--signal)] font-normal" : "text-[var(--ink)]"
                  }`}
                >
                  {item.v}
                </dd>
                <dt className="font-mono text-[11px] text-[var(--ink-3)] mt-1.5">{item.l}</dt>
              </div>
            ))}
          </dl>
        </header>

        {/* ——— TRUSTED BY / BRANDS STRIP ——— */}
        <section className="space-y-4">
          <div className="font-mono text-[11px] text-[var(--ink-3)] tracking-wider uppercase">
            {isEs
              ? "Empresas y marcas con las que he trabajado"
              : "Teams & global brands I’ve designed for"}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-base md:text-lg font-medium tracking-tight text-[var(--ink)]">
            {brands.map((brand, idx) => (
              <span key={brand} className="inline-flex items-center gap-6">
                <span>{brand}</span>
                {idx < brands.length - 1 && (
                  <span className="text-[var(--ink-3)] font-mono text-xs select-none">/</span>
                )}
              </span>
            ))}
          </div>
        </section>

        {/* ——— CREATIVE DIRECTOR LENS: HOW I WORK ——— */}
        <section className="space-y-10 pt-12 border-t border-[var(--line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-2">
              <span className="font-mono text-xs text-[var(--signal)]">
                {isEs ? "01 / Cómo trabajo" : "01 / How I work"}
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em]">
                {isEs ? (
                  <>
                    Cómo trabajo de principio a <span className="voice-serif font-normal">fin</span>
                  </>
                ) : (
                  <>
                    How I think and <span className="voice-serif font-normal">ship</span>
                  </>
                )}
              </h2>
            </div>
            <p className="lg:col-span-6 text-base md:text-lg text-[var(--ink-2)] leading-relaxed">
              {isEs
                ? "Conecto la dirección visual de agencia con el rigor metodológico de producto: investigo con usuarios reales, estructuro la arquitectura y entrego sistemas tokenizados listos para desarrollo."
                : "I bridge agency-grade visual craft with product research rigor—validating with real users, structuring clear architecture, and delivering tokenized systems ready for engineering."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            {principles.map((p, idx) => (
              <Rise
                key={p.code}
                delay={idx * 0.05}
                className="border-t border-[var(--line)] pt-5 space-y-3"
              >
                <span className="font-mono text-xs text-[var(--signal)]">{p.code}</span>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">{p.title}</h3>
                <p className="text-sm md:text-base text-[var(--ink-2)] leading-relaxed">{p.desc}</p>
              </Rise>
            ))}
          </div>
        </section>

        {/* ——— 02 / EXPERIENCE TIMELINE (SCANNABLE + EXPANDABLE EARLIER ROLES) ——— */}
        <section className="space-y-10 pt-12 border-t border-[var(--line)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[var(--signal)]">
                {isEs ? "02 / Experiencia" : "02 / Experience"}
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] mt-1">
                {isEs ? (
                  <>
                    Trayectoria <span className="voice-serif font-normal">profesional</span>
                  </>
                ) : (
                  <>
                    Professional <span className="voice-serif font-normal">trajectory</span>
                  </>
                )}
              </h2>
            </div>
            <Link href="/cv" className="bp-btn bp-btn--ghost">
              <span>{isEs ? "Ver CV completo en Web" : "Full Web CV"}</span>
              <span className="bp-btn__icon">→</span>
            </Link>
          </div>

          <div className="focus-list divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {[...primaryRoles, ...(showEarlier ? earlierRoles : [])].map((item) => (
              <div
                key={`${item.org}-${item.period}`}
                className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-3 space-y-2 pt-1">
                  <div className="font-mono text-xs text-[var(--ink-3)]">{item.period}</div>
                  {item.current && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--ok)] uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-pill bg-[var(--ok)]" />
                      {isEs ? "Actual" : "Current"}
                    </span>
                  )}
                </div>

                <div className="md:col-span-3 space-y-2">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{item.role}</h3>
                    <p className="font-mono text-xs text-[var(--ink)] mt-1">{item.org}</p>
                    <p className="font-mono text-[11px] text-[var(--ink-3)] mt-0.5">
                      {item.location}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded-[3px] border border-[var(--line)] text-[var(--ink-2)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="md:col-span-6 space-y-2.5 text-sm md:text-base text-[var(--ink-2)] leading-relaxed">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="text-[var(--ink-3)] select-none">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setShowEarlier((prev) => !prev)}
              className="font-mono text-xs text-[var(--ink-2)] hover:text-[var(--signal)] transition-colors cursor-pointer inline-flex items-center gap-2 py-1"
            >
              <span>
                {showEarlier
                  ? isEs
                    ? "Ocultar roles anteriores de agencia (2014–2018)"
                    : "Hide earlier agency roles (2014–2018)"
                  : isEs
                    ? `Ver +${earlierRoles.length} roles anteriores de agencia (2014–2018)`
                    : `Show ${earlierRoles.length} earlier agency roles (2014–2018)`}
              </span>
              <span>{showEarlier ? "↑" : "↓"}</span>
            </button>
          </div>
        </section>

        {/* ——— 03 / EDUCATION & CREDENTIALS ——— */}
        <section className="space-y-10 pt-12 border-t border-[var(--line)]">
          <div>
            <span className="font-mono text-xs text-[var(--signal)]">
              {isEs ? "03 / Educación y Credenciales" : "03 / Education & Credentials"}
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] mt-1">
              {isEs ? (
                <>
                  Títulos académicos y <span className="voice-serif font-normal">certificaciones</span>
                </>
              ) : (
                <>
                  Academic degrees &amp; <span className="voice-serif font-normal">certifications</span>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="font-mono text-xs text-[var(--ink-3)] border-b border-[var(--line)] pb-3">
                {isEs ? "Títulos Académicos" : "Academic Degrees"}
              </div>
              <div className="divide-y divide-[var(--line)]">
                {education.map((ed) => (
                  <div key={ed.title} className="py-5 first:pt-0 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-tight">{ed.title}</h3>
                      <span className="font-mono text-xs text-[var(--signal)] shrink-0">
                        {ed.year}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-[var(--ink-2)]">{ed.institution}</div>
                    <p className="text-sm text-[var(--ink-2)] leading-relaxed pt-1">{ed.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="font-mono text-xs text-[var(--ink-3)] border-b border-[var(--line)] pb-3">
                {isEs ? "Certificaciones Especializadas" : "Specialized Certifications"}
              </div>
              <div className="divide-y divide-[var(--line)]">
                {certifications.map((cert) => (
                  <div key={cert.title} className="py-5 first:pt-0 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-tight">{cert.title}</h3>
                      <span className="font-mono text-xs text-[var(--ink-3)] shrink-0">
                        {cert.year}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-[var(--ink-2)]">{cert.institution}</div>
                    <p className="text-sm text-[var(--ink-2)] leading-relaxed pt-1">{cert.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ——— 04 / CAPABILITIES ——— */}
        <section className="space-y-10 pt-12 border-t border-[var(--line)]">
          <div>
            <span className="font-mono text-xs text-[var(--signal)]">
              {isEs ? "04 / Capacidades" : "04 / Capabilities"}
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] mt-1">
              {isEs ? (
                <>
                  Habilidades, herramientas y <span className="voice-serif font-normal">plataformas</span>
                </>
              ) : (
                <>
                  Skills, tools &amp; <span className="voice-serif font-normal">platforms</span>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stackColumns.map((col, idx) => (
              <Rise
                key={col.code}
                delay={idx * 0.05}
                className="border-t border-[var(--line)] pt-5 space-y-4"
              >
                <div className="font-mono text-xs text-[var(--ink-3)]">{col.code}</div>
                <h3 className="text-base font-semibold tracking-tight">{col.title}</h3>
                <ul className="space-y-2 text-sm text-[var(--ink-2)]">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Rise>
            ))}
          </div>
        </section>

        {/* ——— CLOSING CONVERSION BAND (FOR RECRUITERS & CREATIVE DIRECTORS) ——— */}
        <section className="bg-[var(--ink)] text-[var(--bg)] rounded-[4px] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-[54ch]">
            <div className="font-mono text-xs text-[var(--signal)]">
              {isEs ? "Disponible para roles Senior UI/UX y Product Design" : "Open to Senior UI/UX & Product Design roles"}
            </div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.08]">
              {isEs
                ? "¿Buscas un perfil híbrido de research, sistemas y UI craft?"
                : "Looking for a hybrid designer across research, systems, and UI craft?"}
            </h2>
            <p className="text-sm md:text-base text-[var(--bg)]/75">
              {isEs
                ? "Base en Bogotá con alineación completa en horario EST, experiencia en equipos globales y disponibilidad inmediata para conversar."
                : "Bogotá-based with full EST overlap, proven global remote collaboration, and ready to connect."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[4px] bg-[var(--bg)] text-[var(--ink)] font-mono text-xs font-medium hover:bg-[var(--signal)] hover:text-[var(--bg)] transition-colors"
            >
              <span>{isEs ? "Hablemos" : "Let’s talk"}</span>
              <span>→</span>
            </Link>
            <a
              href="/Ivan_Sierra_CV.pdf"
              download="Ivan_Sierra_CV.pdf"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[4px] border border-[var(--bg)]/25 text-[var(--bg)] font-mono text-xs hover:border-[var(--bg)] transition-colors"
            >
              <span>{isEs ? "Descargar CV" : "Download CV"}</span>
              <span>↓</span>
            </a>
            <a
              href="https://www.linkedin.com/in/ivansierrae/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#0A66C2] text-[#FFFFFF] font-mono text-xs font-medium hover:bg-[#004182] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
              <span>↗</span>
            </a>
          </div>
        </section>
      </div>
    </Page>
  );
}
