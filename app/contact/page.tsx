"use client";

import { useState } from "react";
import Link from "next/link";
import { Page } from "@/components/layout/Page";
import { Reveal, Rise } from "@/components/motion/Reveal";
import { useLocale } from "@/lib/i18n";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const { locale } = useLocale();
  const isEs = locale === "es";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ivan.se22@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = "mailto:ivan.se22@gmail.com";
    }
  };

  return (
    <Page className="px-[var(--pad-x)] pt-16 md:pt-24 pb-20">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono text-xs text-[var(--signal)]">
            {isEs ? "Contacto" : "Contact"}
          </p>
          <h1 className="text-[clamp(40px,6.2vw,88px)] font-semibold tracking-[-0.04em] leading-[0.94]">
            {isEs ? (
              <>
                <Reveal>Listo para tu próximo</Reveal>
                <Reveal delay={0.06}>
                  <span className="voice-serif font-normal">sistema de diseño</span> o reto de
                  producto.
                </Reveal>
              </>
            ) : (
              <>
                <Reveal>Ready for your next</Reveal>
                <Reveal delay={0.06}>
                  <span className="voice-serif font-normal">design system</span> or product
                  challenge.
                </Reveal>
              </>
            )}
          </h1>
          <Rise delay={0.12}>
            <p className="text-base md:text-lg text-[var(--ink-2)] max-w-[56ch] leading-relaxed">
              {isEs
                ? "Disponible para roles Senior / Staff UI/UX Designer, Experience Designer y Design Systems con equipos tecnológicos internacionales. Basado en Bogotá (GMT-5), trabajando con fluidez en zonas horarias de EE. UU. y Europa."
                : "Available for Senior / Staff UI/UX Designer, Experience Designer, and Design Systems roles with international tech teams. Based in Bogotá (GMT-5), working seamlessly across US and European time zones."}
            </p>
          </Rise>

          <Rise delay={0.18} className="flex flex-wrap gap-3 pt-4">
            <button
              type="button"
              onClick={copyEmail}
              className="bp-btn bp-btn--primary cursor-pointer"
            >
              <span>
                {copied
                  ? isEs
                    ? "Copiado: ivan.se22@gmail.com"
                    : "Copied: ivan.se22@gmail.com"
                  : isEs
                    ? "Copiar: ivan.se22@gmail.com"
                    : "Copy: ivan.se22@gmail.com"}
              </span>
              <span className="bp-btn__icon">{copied ? "✓" : "⧉"}</span>
            </button>

            <a
              href="mailto:ivan.se22@gmail.com?subject=Opportunity%20for%20Ivan%20Sierra%20(UI%2FUX%20%26%20Design%20Systems)"
              className="bp-btn bp-btn--ghost"
            >
              <span>{isEs ? "Abrir Correo" : "Open Email Client"}</span>
              <span className="bp-btn__icon">↗</span>
            </a>

            <Link href="/cv" className="bp-btn bp-btn--ghost">
              <span>{isEs ? "CV Imprimible" : "Printable CV"}</span>
              <span className="bp-btn__icon">→</span>
            </Link>
          </Rise>
        </div>

        <Rise delay={0.2} className="lg:col-span-5 border-t border-[var(--line)] pt-6 space-y-6">
          <div className="font-mono text-xs text-[var(--ink-3)]">
            {isEs ? "Resumen Profesional" : "Recruiter Summary"}
          </div>

          <dl className="space-y-4 text-sm">
            <div>
              <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                {isEs ? "Roles Objetivo" : "Target Roles"}
              </dt>
              <dd className="font-medium mt-1">
                {isEs
                  ? "Diseñador Senior UI/UX · Experience Designer · Arquitecto de Design Systems · Arquitecto de Información"
                  : "Senior UI/UX Designer · Experience Designer · Design Systems Architect · Information Architect"}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                {isEs ? "Experiencia" : "Experience"}
              </dt>
              <dd className="font-medium mt-1">
                {isEs
                  ? "+13 Años (Actualmente UI Designer en Twilio)"
                  : "13+ Years (Currently UI Designer at Twilio)"}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                {isEs ? "Educación" : "Education"}
              </dt>
              <dd className="font-medium mt-1">
                {isEs
                  ? "Máster en Diseño UX — Universitat Oberta de Catalunya (Matrícula de Honor en Arquitectura de la Información)"
                  : "MSc in UX Design — Universitat Oberta de Catalunya (Honors / Matrícula de Honor in Information Architecture)"}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                {isEs ? "Ubicación y Zona Horaria" : "Location & Timezone"}
              </dt>
              <dd className="font-medium mt-1">
                {isEs
                  ? "Bogotá, Colombia · GMT-5 (Alineado EST/EDT · Remoto global)"
                  : "Bogotá, Colombia · GMT-5 (EST/EDT aligned · Remote global)"}
              </dd>
            </div>
          </dl>

          <div className="pt-5 border-t border-[var(--line)] flex flex-col gap-2 text-sm">
            <a
              href="https://www.linkedin.com/in/ivansierrae/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[var(--signal)] transition-colors"
            >
              <span className="link-underline">linkedin.com/in/ivansierrae</span>
              <span className="font-mono text-xs">↗</span>
            </a>
            <a
              href="https://www.behance.net/ivan_sierra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[var(--signal)] transition-colors"
            >
              <span className="link-underline">behance.net/ivan_sierra</span>
              <span className="font-mono text-xs">↗</span>
            </a>
          </div>
        </Rise>
      </div>
    </Page>
  );
}
