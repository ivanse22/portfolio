"use client";

import Link from "next/link";
import { Page } from "@/components/layout/Page";
import { useLocale } from "@/lib/i18n";

export default function CVDossierPage() {
  const { locale } = useLocale();
  const isEs = locale === "es";

  const experience = isEs
    ? [
        {
          role: "UI Designer",
          company: "Twilio",
          period: "Junio 2024 — Presente",
          bullets: [
            "Diseño y mantenimiento de componentes UI escalables para el sitio global de Twilio, garantizando alineación estricta con su design system.",
            "Colaboración ágil con desarrolladores, product managers y equipos de contenido para entregar landing pages enfocadas en conversión.",
            "Creación y documentación de módulos visuales reutilizables para agilizar el handoff, mejorar consistencia y reducir tiempos de implementación.",
          ],
        },
        {
          role: "Senior UI & Visual Designer",
          company: "PGD Publicis",
          period: "2020 — Presente",
          bullets: [
            "Liderazgo de diseño de interfaz y dirección visual para el ecosistema digital de CJ Affiliate, incluyendo sitios responsive y hubs de contenido.",
            "Traducción de requerimientos de marketing y negocio en layouts intuitivos, flujos de interacción y prototipos interactivos.",
            "Gestión integral de activos digitales garantizando accesibilidad y ejecución pixel-perfect en todos los dispositivos.",
          ],
        },
        {
          role: "Senior Art Director",
          company: "Nobox",
          period: "2018 — 2020",
          bullets: [
            "Trabajo con marcas globales (Marriott CALA, Sheraton) transformando su presencia digital con diseño web responsive y contenido en video.",
            "Diseño de interfaces de e-commerce y campañas digitales enfocadas en retención y storytelling visual.",
            "Liderazgo de equipos creativos remotos para entregar productos digitales de alta calidad bajo plazos exigentes.",
          ],
        },
        {
          role: "Senior Art Director",
          company: "Beat MullenLowe SSP3",
          period: "2016 — 2018",
          bullets: [
            "Dirección del departamento de diseño digital, supervisando aplicaciones móviles, plataformas e-commerce y proyectos web de gran escala.",
            "Estrategia UI para clientes globales como BMW, Hyundai y Nestlé asegurando altos estándares visuales y consistencia de marca.",
            "Mentoría a diseñadores junior e implementación de flujos eficientes para producción digital y prototipado.",
          ],
        },
        {
          role: "Senior Art Director (Depto. Digital)",
          company: "Sistole – Sancho BBDO",
          period: "2014 — 2016",
          bullets: [
            "Liderazgo de diseño de interfaces y dirección visual para ecosistemas digitales, sitios responsive y hubs de contenido.",
            "Traducción de objetivos de marketing complejos en interfaces claras y prototipos interactivos.",
            "Gestión integral de activos digitales cuidando accesibilidad y ejecución pixel-perfect.",
          ],
        },
      ]
    : [
        {
          role: "UI Designer",
          company: "Twilio",
          period: "June 2024 — Present",
          bullets: [
            "Design and maintain scalable UI components for Twilio’s global marketing website, ensuring strict alignment with the company’s design system.",
            "Collaborate with developers, product managers, and content teams within an agile environment to deliver high-fidelity landing pages focused on user conversion.",
            "Create and document reusable visual modules to streamline developer handoff, improve consistency, and reduce implementation time across teams.",
          ],
        },
        {
          role: "Senior UI & Visual Designer",
          company: "PGD Publicis",
          period: "2020 — Present",
          bullets: [
            "Lead interface design and visual direction for CJ Affiliate’s digital ecosystem, including responsive websites and content hubs.",
            "Translate complex marketing and business requirements into intuitive UI layouts, interaction flows, and interactive prototypes.",
            "Manage the end-to-end design process for digital assets, ensuring accessibility compliance and pixel-perfect execution across devices.",
          ],
        },
        {
          role: "Senior Art Director",
          company: "Nobox",
          period: "2018 — 2020",
          bullets: [
            "Partnered with global brands (Marriott CALA, Sheraton) to transform their digital presence through responsive web design and video content.",
            "Designed e-commerce interfaces and digital campaigns, focusing on user retention and visual storytelling.",
            "Led remote creative teams to deliver high-quality digital products within tight deadlines.",
          ],
        },
        {
          role: "Senior Art Director",
          company: "Beat MullenLowe SSP3",
          period: "2016 — 2018",
          bullets: [
            "Led the digital design department, overseeing the creation of mobile applications, e-commerce platforms, and large-scale web projects.",
            "Directed UI strategies for major global clients like BMW, Hyundai, and Nestlé, ensuring high visual standards and brand compliance.",
            "Mentored junior designers and implemented efficient workflows for digital production and prototyping.",
          ],
        },
        {
          role: "Senior Art Director (Digital Dept.)",
          company: "Sistole – Sancho BBDO",
          period: "2014 — 2016",
          bullets: [
            "Led interface design and visual direction for digital ecosystems, including responsive websites and content hubs.",
            "Translated complex marketing requirements into intuitive, user-friendly UI layouts and interactive prototypes.",
            "Managed the end-to-end design process for digital assets, ensuring accessibility standards and pixel-perfect execution across devices.",
          ],
        },
      ];

  return (
    <Page className="px-[var(--pad-x)] pt-12 pb-20">
      <div className="max-w-[1080px] mx-auto w-full">
        <div className="print:hidden flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[var(--line)]">
          <Link
            href="/"
            transitionTypes={["nav-back"]}
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-2)] hover:text-[var(--ink)]"
          >
            <span>←</span>
            <span className="link-underline">{isEs ? "Volver al portafolio" : "Back to portfolio"}</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/Ivan_Sierra_CV.pdf"
              download="Ivan_Sierra_CV.pdf"
              className="bp-btn bp-btn--primary"
            >
              <span>{isEs ? "Descargar PDF Original" : "Download Original PDF"}</span>
              <span className="bp-btn__icon">↓</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="bp-btn bp-btn--ghost cursor-pointer"
            >
              <span>{isEs ? "Imprimir Vista Web" : "Print Web View"}</span>
              <span className="bp-btn__icon">⎙</span>
            </button>
          </div>
        </div>

        <article className="border border-[var(--line)] bg-[var(--surface)] rounded-[3px] p-8 md:p-14 space-y-10 print:border-none print:p-0">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
            <div className="space-y-2">
              <div className="font-mono text-xs text-[var(--signal)]">Curriculum Vitae</div>
              <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.04em] leading-none">
                Ivan Sierra
              </h1>
              <p className="text-lg md:text-xl font-medium text-[var(--ink-2)]">
                {isEs
                  ? "Diseñador UI/UX · Diseñador de Interacción y Experiencia"
                  : "UI/UX Designer · Interaction and Experience Designer"}
              </p>
            </div>

            <div className="font-mono text-xs space-y-1 text-[var(--ink-2)] md:text-right">
              <div>{isEs ? "Bogotá, Colombia · Disponible remoto" : "Bogotá, Colombia · Open to remote roles"}</div>
              <div>{isEs ? "Base LATAM · Alineación completa EST" : "LATAM-based · Full overlap with EST"}</div>
              <div>
                <a href="mailto:ivan.se22@gmail.com" className="text-[var(--ink)] underline">
                  ivan.se22@gmail.com
                </a>
              </div>
              <div>
                <a
                  href="https://www.linkedin.com/in/ivansierrae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--signal)]"
                >
                  linkedin.com/in/ivansierrae
                </a>
              </div>
            </div>
          </header>

          <section className="space-y-3">
            <h2 className="font-mono text-xs text-[var(--signal)]">
              {isEs ? "01 / Perfil" : "01 / Profile"}
            </h2>
            {isEs ? (
              <>
                <p className="text-sm md:text-base text-[var(--ink-2)] leading-relaxed">
                  Diseñador Senior UI/UX con{" "}
                  <strong className="text-[var(--ink)] font-medium">+13 años de experiencia</strong>{" "}
                  en diseño de productos digitales, combinando sólidas bases visuales con metodologías
                  avanzadas de UX e interacción. Trayectoria comprobada diseñando plataformas SaaS y
                  B2B, sitios de marketing y design systems escalables para empresas globales.
                </p>
                <p className="text-sm md:text-base text-[var(--ink-2)] leading-relaxed">
                  Experiencia colaborando en equipos ágiles multidisciplinarios, traduciendo
                  requerimientos complejos en interfaces intuitivas, accesibles y de alto desempeño.
                  Fuerte enfoque en sistemas de diseño, usabilidad, accesibilidad (WCAG) y conversión.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm md:text-base text-[var(--ink-2)] leading-relaxed">
                  Senior UI/UX Designer with{" "}
                  <strong className="text-[var(--ink)] font-medium">13+ years of experience</strong>{" "}
                  in digital product design, combining strong visual design foundations with advanced
                  UX and interaction design methodologies. Proven background designing SaaS and B2B
                  platforms, marketing websites, and scalable design systems for global companies.
                </p>
                <p className="text-sm md:text-base text-[var(--ink-2)] leading-relaxed">
                  Experienced in cross-functional collaboration within agile teams, translating
                  complex business and technical requirements into intuitive, accessible, and
                  high-performing user interfaces. Strong focus on design systems, usability,
                  accessibility (WCAG), and conversion-driven design.
                </p>
              </>
            )}
          </section>

          <section className="space-y-6">
            <h2 className="font-mono text-xs text-[var(--signal)] border-b border-[var(--line)] pb-2">
              {isEs ? "02 / Experiencia Profesional" : "02 / Professional Experience"}
            </h2>

            <div className="space-y-8">
              {experience.map((job) => (
                <div key={`${job.company}-${job.period}`} className="space-y-2.5">
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="text-lg font-semibold">
                      {job.role} — <span className="text-[var(--ink-2)]">{job.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-[var(--ink-3)]">{job.period}</span>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[var(--ink-2)] leading-relaxed">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="text-[var(--ink-3)] select-none">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="font-mono text-xs text-[var(--signal)] border-b border-[var(--line)] pb-2">
              {isEs ? "03 / Educación y Certificaciones" : "03 / Education & Certifications"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-baseline gap-2">
                    <h3 className="text-base font-semibold">
                      {isEs
                        ? "Máster en Diseño de Interacción y Experiencia de Usuario"
                        : "Master’s Degree in Interaction Design & User Experience"}
                    </h3>
                    <span className="font-mono text-xs text-[var(--signal)] shrink-0">UOC</span>
                  </div>
                  <p className="text-xs font-mono text-[var(--ink-2)] mt-0.5">
                    Universitat Oberta de Catalunya
                  </p>
                  <p className="text-sm text-[var(--ink-2)] mt-1">
                    {isEs
                      ? "Enfoque en Investigación UX, Arquitectura de la Información (Matrícula de Honor), Pruebas de Usabilidad y HCI."
                      : "Focus on User Research, Information Architecture (Matrícula de Honor), Usability Testing, and Human-Computer Interaction (HCI)."}
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline gap-2">
                    <h3 className="text-base font-semibold">
                      {isEs ? "Profesional en Diseño Gráfico" : "B.A. in Graphic Design"}
                    </h3>
                    <span className="font-mono text-xs text-[var(--ink-3)] shrink-0">2015</span>
                  </div>
                  <p className="text-xs font-mono text-[var(--ink-2)] mt-0.5">
                    Universidad Los Libertadores
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-baseline gap-2">
                    <h3 className="text-base font-semibold">Certified Product Designer</h3>
                    <span className="font-mono text-xs text-[var(--ink-3)] shrink-0">2023</span>
                  </div>
                  <p className="text-xs font-mono text-[var(--ink-2)]">Dribbble</p>
                  <p className="text-sm text-[var(--ink-2)] mt-0.5">
                    {isEs
                      ? "Formación integral en diseño de producto, desde investigación hasta prototipado de alta fidelidad."
                      : "End-to-end product design training, from research to high-fidelity prototyping."}
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline gap-2">
                    <h3 className="text-base font-semibold">Design Systems Bootcamp</h3>
                    <span className="font-mono text-xs text-[var(--ink-3)] shrink-0">2022</span>
                  </div>
                  <p className="text-xs font-mono text-[var(--ink-2)]">Memorisely</p>
                  <p className="text-sm text-[var(--ink-2)] mt-0.5">
                    {isEs
                      ? "Especialización en design systems escalables, tokenización y librerías de componentes en Figma."
                      : "Specialized training in scalable design systems, tokenization, and component libraries using Figma."}
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-baseline gap-2">
                    <h3 className="text-base font-semibold">
                      {isEs
                        ? "Certificaciones en Diseño de Interfaces y Usabilidad"
                        : "Interface Design & Usability Certifications"}
                    </h3>
                    <span className="font-mono text-xs text-[var(--ink-3)] shrink-0">2020</span>
                  </div>
                  <p className="text-xs font-mono text-[var(--ink-2)]">Platzi</p>
                  <p className="text-sm text-[var(--ink-2)] mt-0.5">
                    {isEs
                      ? "Diseño UI, investigación UX y fundamentos de accesibilidad."
                      : "UI design, UX research, and accessibility fundamentals."}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-xs text-[var(--signal)] border-b border-[var(--line)] pb-2">
              {isEs ? "04 / Habilidades, Herramientas e Idiomas" : "04 / Skills, Tools & Languages"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <div className="font-mono text-xs text-[var(--ink)] font-semibold mb-1.5">
                  {isEs ? "Habilidades Principales" : "Main Skills"}
                </div>
                <p className="text-[var(--ink-2)] leading-relaxed">
                  {isEs
                    ? "Product Design · User Interface (UI) · Interaction Design (IxD) · Design Systems · Arquitectura de Información · Prototipado y Wireframing · Investigación UX y Testing · Accesibilidad (WCAG)."
                    : "Product Design · User Interface (UI) · Interaction Design (IxD) · Design Systems · Information Architecture · Prototyping & Wireframing · User Research & Testing · Accessibility (WCAG)."}
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-[var(--ink)] font-semibold mb-1.5">
                  {isEs ? "Herramientas y Plataformas" : "Tools & Platforms"}
                </div>
                <p className="text-[var(--ink-2)] leading-relaxed">
                  {isEs
                    ? "Figma y FigJam · Design Tokens y Tokenización · Diseño Basado en Componentes · Diseño Responsive y Mobile-First · Sitios con CMS · Colaboración con Ingeniería y Producto."
                    : "Figma & FigJam · Design Tokens & Tokenization · Component-based Design · Responsive & Mobile-First Design · CMS-driven Websites · Collaboration with Engineering & Product Teams."}
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-[var(--ink)] font-semibold mb-1.5">
                  {isEs ? "Idiomas y Ubicación" : "Languages & Location"}
                </div>
                <p className="text-[var(--ink-2)] leading-relaxed">
                  {isEs
                    ? "Español (Nativo) · Inglés (Competencia Profesional)."
                    : "Spanish (Native) · English (Professional Working Proficiency)."}
                  <br />
                  {isEs
                    ? "Bogotá, Colombia · Base LATAM · Alineación completa EST."
                    : "Bogotá, Colombia · LATAM-based · Full overlap with EST."}
                </p>
              </div>
            </div>
          </section>
        </article>
      </div>
    </Page>
  );
}
