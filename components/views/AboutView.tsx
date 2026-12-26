"use client";

import Link from "next/link";
import { Page } from "@/components/layout/Page";
import { Reveal, Rise } from "@/components/motion/Reveal";
import { useLocale } from "@/lib/i18n";

export function AboutView() {
  const { locale } = useLocale();
  const isEs = locale === "es";

  const stackColumns = isEs
    ? [
        {
          code: "01",
          title: "Diseño de Producto y UI",
          items: [
            "Diseño de Producto (SaaS y B2B)",
            "User Interface (UI) Craft",
            "Diseño de Interacción (IxD)",
            "Diseño Responsive y Mobile-First",
            "Sistemas de Landing para Conversión",
          ],
        },
        {
          code: "02",
          title: "Design Systems y Tokens",
          items: [
            "Figma y FigJam (Variables, Auto-Layout)",
            "Design Tokens y Tokenización",
            "Arquitectura Basada en Componentes",
            "Documentación de Módulos Reutilizables",
            "Handoff a Ingeniería y Gobernanza",
          ],
        },
        {
          code: "03",
          title: "UX, AI y Accesibilidad",
          items: [
            "Arquitectura de Información (Matrícula de Honor)",
            "Investigación UX y Pruebas de Usabilidad",
            "Prototipado y Wireframing",
            "Estándares de Accesibilidad (WCAG)",
            "Interacción Persona-Computador (HCI)",
          ],
        },
        {
          code: "04",
          title: "Plataformas y Colaboración",
          items: [
            "Sitios con CMS (HubSpot, Framer)",
            "Prototipado en React y Tailwind CSS",
            "Colaboración Ágil Multidisciplinaria",
            "Español (Nativo) · Inglés (Profesional)",
            "Base LATAM · Alineación completa EST",
          ],
        },
      ]
    : [
        {
          code: "01",
          title: "Product & UI Design",
          items: [
            "Product Design (SaaS & B2B)",
            "User Interface (UI) Craft",
            "Interaction Design (IxD)",
            "Responsive & Mobile-First Design",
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
            "Prototyping & Wireframing",
            "Accessibility Compliance (WCAG)",
            "Human-Computer Interaction (HCI)",
          ],
        },
        {
          code: "04",
          title: "Platforms & Collaboration",
          items: [
            "CMS-Driven Websites (HubSpot, Framer)",
            "React & Tailwind CSS Prototyping",
            "Agile Cross-Functional Collaboration",
            "Spanish (Native) · English (Pro Working)",
            "LATAM-Based · Full EST Overlap",
          ],
        },
      ];

  const timeline = isEs
    ? [
        {
          period: "Junio 2024 — Presente",
          role: "UI Designer",
          org: "Twilio",
          location: "Remoto · Marketing Global",
          bullets: [
            "Diseño y mantenimiento de componentes UI escalables para el sitio global de Twilio, garantizando alineación estricta con su design system.",
            "Colaboración ágil con desarrolladores, product managers y equipos de contenido para entregar landing pages de alta fidelidad enfocadas en conversión.",
            "Creación y documentación de módulos visuales reutilizables para agilizar el handoff, mejorar consistencia y reducir tiempos de implementación.",
          ],
        },
        {
          period: "2020 — Presente",
          role: "Senior UI & Visual Designer",
          org: "PGD Publicis (CJ Affiliate)",
          location: "Remoto · Ecosistema Global",
          bullets: [
            "Liderazgo de diseño de interfaz y dirección visual para el ecosistema digital de CJ Affiliate, incluyendo sitios responsive, sistemas de diseño y hubs de contenido.",
            "Traducción de requerimientos complejos de marketing y negocio en layouts intuitivos, flujos de interacción y prototipos interactivos.",
            "Gestión integral de activos digitales garantizando accesibilidad y ejecución pixel-perfect entre dispositivos.",
          ],
        },
        {
          period: "2018 — 2020",
          role: "Senior Art Director",
          org: "Nobox",
          location: "Marriott CALA · Sheraton",
          bullets: [
            "Trabajo con marcas globales de hospitalidad (Marriott CALA, Sheraton) transformando su presencia digital con diseño web responsive y contenido en video.",
            "Diseño de interfaces de e-commerce y campañas digitales enfocadas en retención y storytelling visual.",
            "Liderazgo de equipos creativos remotos para entregar productos digitales de alta calidad bajo plazos exigentes.",
          ],
        },
        {
          period: "2016 — 2018",
          role: "Senior Art Director",
          org: "Beat MullenLowe SSP3",
          location: "BMW · Hyundai · Nestlé",
          bullets: [
            "Dirección del departamento de diseño digital, supervisando aplicaciones móviles, plataformas e-commerce y proyectos web de gran escala.",
            "Estrategia UI para clientes globales como BMW, Hyundai y Nestlé asegurando altos estándares visuales y consistencia de marca.",
            "Mentoría a diseñadores junior e implementación de flujos eficientes para producción digital y prototipado.",
          ],
        },
        {
          period: "2014 — 2016",
          role: "Senior Art Director (Depto. Digital)",
          org: "Sistole – Sancho BBDO",
          location: "Bogotá, Colombia",
          bullets: [
            "Liderazgo de diseño de interfaces y dirección visual para ecosistemas digitales, sitios responsive y hubs de contenido.",
            "Traducción de objetivos comerciales complejos en interfaces claras y prototipos interactivos.",
            "Gestión end-to-end de activos digitales cuidando accesibilidad y precisión visual en todos los dispositivos.",
          ],
        },
      ]
    : [
        {
          period: "June 2024 — Present",
          role: "UI Designer",
          org: "Twilio",
          location: "Remote · Global Marketing",
          bullets: [
            "Design and maintain scalable UI components for Twilio’s global marketing website, ensuring strict alignment with the company’s design system.",
            "Collaborate with developers, product managers, and content teams within an agile environment to deliver high-fidelity landing pages focused on user conversion.",
            "Create and document reusable visual modules to streamline developer handoff, improve consistency, and reduce implementation time across teams.",
          ],
        },
        {
          period: "2020 — Present",
          role: "Senior UI & Visual Designer",
          org: "PGD Publicis (CJ Affiliate)",
          location: "Remote · Global Ecosystem",
          bullets: [
            "Lead interface design and visual direction for CJ Affiliate’s digital ecosystem, including responsive websites, design systems, and content hubs.",
            "Translate complex marketing and business requirements into intuitive UI layouts, interaction flows, and interactive prototypes.",
            "Manage the end-to-end design process for digital assets, ensuring accessibility compliance and pixel-perfect execution across devices.",
          ],
        },
        {
          period: "2018 — 2020",
          role: "Senior Art Director",
          org: "Nobox",
          location: "Marriott CALA · Sheraton",
          bullets: [
            "Partnered with global hospitality brands (Marriott CALA, Sheraton) to transform their digital presence through responsive web design and video content.",
            "Designed e-commerce interfaces and digital campaigns, focusing on user retention and visual storytelling.",
            "Led remote creative teams to deliver high-quality digital products within tight deadlines.",
          ],
        },
        {
          period: "2016 — 2018",
          role: "Senior Art Director",
          org: "Beat MullenLowe SSP3",
          location: "BMW · Hyundai · Nestlé",
          bullets: [
            "Led the digital design department, overseeing the creation of mobile applications, e-commerce platforms, and large-scale web projects.",
            "Directed UI strategies for major global clients including BMW, Hyundai, and Nestlé, ensuring high visual standards and brand compliance.",
            "Mentored junior designers and implemented efficient workflows for digital production and prototyping.",
          ],
        },
        {
          period: "2014 — 2016",
          role: "Senior Art Director (Digital Dept.)",
          org: "Sistole – Sancho BBDO",
          location: "Bogotá, Colombia",
          bullets: [
            "Led interface design and visual direction for digital ecosystems, responsive websites, and content hubs.",
            "Translated complex marketing requirements into intuitive, user-friendly UI layouts and interactive prototypes.",
            "Managed the end-to-end design process for digital assets, ensuring accessibility standards and pixel-perfect execution across devices.",
          ],
        },
      ];

  const education = isEs
    ? [
        {
          year: "UOC · Matrícula de Honor en AI",
          title: "Máster en Diseño de Interacción y Experiencia de Usuario",
          institution: "Universitat Oberta de Catalunya (UOC)",
          detail:
            "Enfoque en Investigación UX, Arquitectura de la Información (Matrícula de Honor), Pruebas de Usabilidad e Interacción Persona-Computador (HCI).",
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
            "Focus on User Research, Information Architecture (Matrícula de Honor), Usability Testing, and Human-Computer Interaction (HCI).",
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
          detail: "Formación integral en diseño de producto, desde investigación hasta prototipado de alta fidelidad.",
        },
        {
          year: "2022",
          title: "Design Systems Bootcamp",
          institution: "Memorisely",
          detail: "Especialización en sistemas de diseño escalables, tokenización y librerías de componentes en Figma.",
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
          detail:
            "Specialized training in scalable design systems, tokenization, and component libraries using Figma.",
        },
        {
          year: "2020",
          title: "Interface Design & Usability Certifications",
          institution: "Platzi",
          detail: "UI design, UX research, and accessibility (WCAG) fundamentals.",
        },
      ];

  return (
    <Page className="px-[var(--pad-x)] pt-16 md:pt-24 pb-20">
      <div className="max-w-[1360px] mx-auto space-y-24">
        <header className="pb-14 border-b border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-xs text-[var(--signal)]">
              {isEs
                ? "Sobre mí · Diseñador UI/UX, de Interacción y Experiencia"
                : "About · UI/UX, Interaction & Experience Designer"}
            </p>
            <h1 className="text-[clamp(40px,6vw,88px)] font-semibold tracking-[-0.04em] leading-[0.94]">
              {isEs ? (
                <>
                  <Reveal>Diseñando productos</Reveal>
                  <Reveal delay={0.06}>
                    escalables y sistemas <span className="voice-serif font-normal">cuidados</span>.
                  </Reveal>
                </>
              ) : (
                <>
                  <Reveal>Designing scalable</Reveal>
                  <Reveal delay={0.06}>
                    products &amp; <span className="voice-serif font-normal">considered</span> systems.
                  </Reveal>
                </>
              )}
            </h1>
          </div>
          <Rise className="lg:col-span-4 border-t border-[var(--line)] pt-5 text-sm space-y-1.5 text-[var(--ink-2)]">
            <div className="font-medium text-[var(--ink)]">Ivan Sierra</div>
            <div>{isEs ? "Diseñador UI/UX · Interacción y Experiencia" : "UI/UX · Interaction & Experience Designer"}</div>
            <div>{isEs ? "Bogotá, Colombia · Horario alineado EST" : "Bogotá, Colombia · Full overlap with EST"}</div>
            <div>{isEs ? "Disponible remoto · Base en LATAM" : "Open to remote roles · LATAM-based"}</div>
            <div className="pt-1 font-mono text-xs text-[var(--ink-3)]">
              {isEs ? "ES (Nativo) · EN (Profesional)" : "ES (Native) · EN (Professional Working)"}
            </div>
          </Rise>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Rise className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs text-[var(--ink-3)]">{isEs ? "Perfil" : "Profile"}</span>
            <blockquote className="voice-serif text-3xl md:text-4xl leading-[1.15] text-[var(--ink)]">
              {isEs
                ? "“Traducir requerimientos técnicos y de negocio complejos en interfaces intuitivas, accesibles y de alto desempeño.”"
                : "“Translating complex business and technical requirements into intuitive, accessible, and high-performing interfaces.”"}
            </blockquote>
          </Rise>

          <Rise
            delay={0.08}
            className="lg:col-span-7 space-y-5 text-base md:text-lg text-[var(--ink-2)] leading-relaxed"
          >
            {isEs ? (
              <>
                <p>
                  Soy <strong className="text-[var(--ink)] font-medium">Diseñador Senior UI/UX, de Interacción y Experiencia</strong>{" "}
                  combinando bases sólidas de diseño visual con metodologías avanzadas de UX e interacción. Cuento con trayectoria comprobada diseñando{" "}
                  <strong className="text-[var(--ink)] font-medium">
                    plataformas SaaS y B2B, sitios de marketing y design systems escalables
                  </strong>{" "}
                  para empresas globales como <strong className="text-[var(--ink)] font-medium">Twilio</strong>,{" "}
                  <strong className="text-[var(--ink)] font-medium">CJ Affiliate (PGD Publicis)</strong>,{" "}
                  <strong className="text-[var(--ink)] font-medium">Marriott</strong> y{" "}
                  <strong className="text-[var(--ink)] font-medium">BMW</strong>.
                </p>
                <p>
                  Con amplia experiencia en equipos ágiles multidisciplinarios, conecto la dirección creativa con la ejecución front-end, con foco en{" "}
                  <strong className="text-[var(--ink)] font-medium">
                    design systems, tokenización, usabilidad, accesibilidad (WCAG) y diseño orientado a conversión
                  </strong>.
                </p>
              </>
            ) : (
              <>
                <p>
                  I am a <strong className="text-[var(--ink)] font-medium">Senior UI/UX, Interaction and Experience Designer</strong>{" "}
                  combining strong visual design foundations with advanced UX and interaction
                  design methodologies. I have a proven background designing{" "}
                  <strong className="text-[var(--ink)] font-medium">
                    SaaS and B2B platforms, marketing websites, and scalable design systems
                  </strong>{" "}
                  for global companies including <strong className="text-[var(--ink)] font-medium">Twilio</strong>,{" "}
                  <strong className="text-[var(--ink)] font-medium">CJ Affiliate (PGD Publicis)</strong>,{" "}
                  <strong className="text-[var(--ink)] font-medium">Marriott</strong>, and{" "}
                  <strong className="text-[var(--ink)] font-medium">BMW</strong>.
                </p>
                <p>
                  Experienced in cross-functional collaboration within agile teams, I bridge the
                  gap between creative direction and front-end execution—with a strong focus on{" "}
                  <strong className="text-[var(--ink)] font-medium">
                    design systems, tokenization, usability, accessibility (WCAG), and
                    conversion-driven design
                  </strong>.
                </p>
              </>
            )}
          </Rise>
        </section>

        <section className="space-y-10 pt-14 border-t border-[var(--line)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[var(--signal)]">
                {isEs ? "01 / Experiencia" : "01 / Experience"}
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
            <div className="flex flex-wrap gap-3">
              <a
                href="/Ivan_Sierra_CV.pdf"
                download="Ivan_Sierra_CV.pdf"
                className="bp-btn bp-btn--primary"
              >
                <span>{isEs ? "Descargar CV (PDF)" : "Download CV (PDF)"}</span>
                <span className="bp-btn__icon">↓</span>
              </a>
              <Link href="/cv" className="bp-btn bp-btn--ghost">
                <span>{isEs ? "Ver CV en Web" : "Web CV View"}</span>
                <span className="bp-btn__icon">→</span>
              </Link>
            </div>
          </div>

          <div className="focus-list divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {timeline.map((item) => (
              <div
                key={`${item.org}-${item.period}`}
                className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-3 font-mono text-xs text-[var(--ink-3)] pt-1">
                  {item.period}
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-lg font-semibold tracking-tight">{item.role}</h3>
                  <p className="font-mono text-xs text-[var(--ink-2)] mt-1">{item.org}</p>
                  <p className="font-mono text-[11px] text-[var(--ink-3)] mt-0.5">{item.location}</p>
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
        </section>

        <section className="space-y-10 pt-14 border-t border-[var(--line)]">
          <div>
            <span className="font-mono text-xs text-[var(--signal)]">
              {isEs ? "02 / Educación y Credenciales" : "02 / Education & Credentials"}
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

        <section className="space-y-10 pt-14 border-t border-[var(--line)]">
          <div>
            <span className="font-mono text-xs text-[var(--signal)]">
              {isEs ? "03 / Capacidades" : "03 / Capabilities"}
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
      </div>
    </Page>
  );
}
