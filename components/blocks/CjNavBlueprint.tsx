"use client";

import { useState } from "react";
import { useLocale } from "@/lib/i18n";

type PillarId = "platform" | "solutions" | "partnership" | "resources" | "about";

interface PillarSpec {
  id: PillarId;
  label: { en: string; es: string };
  cards: string[];
}

const PILLARS: PillarSpec[] = [
  {
    id: "platform",
    label: { en: "Platform", es: "Plataforma" },
    cards: ["Tech & Tracking", "App Marketplace", "Integrations"],
  },
  {
    id: "solutions",
    label: { en: "Solutions", es: "Soluciones" },
    cards: ["CJ Affiliate", "CJ Influence", "CJ Leads"],
  },
  {
    id: "partnership",
    label: { en: "Partnership", es: "Alianzas" },
    cards: ["Advertisers", "Publishers", "Agencies"],
  },
  {
    id: "resources",
    label: { en: "Resources", es: "Recursos" },
    cards: ["Case Studies", "Blog & Insights", "Resource Library"],
  },
  {
    id: "about",
    label: { en: "About Us", es: "Nosotros" },
    cards: ["Company Overview", "Press & Newsroom"],
  },
];

export function CjNavBlueprint() {
  const { locale } = useLocale();
  const isEs = locale === "es";

  const [hoveredPillar, setHoveredPillar] = useState<PillarId | null>(null);
  const [lockedPillar, setLockedPillar] = useState<PillarId | null>(null);

  const activePillar = lockedPillar ?? hoveredPillar;
  const displayPillarId: PillarId = activePillar ?? "platform";
  const displayNode = PILLARS.find((p) => p.id === displayPillarId) ?? PILLARS[0];

  const toggleLock = (id: PillarId) => {
    setLockedPillar((prev) => (prev === id ? null : id));
  };

  const pillClass = (id: PillarId) => {
    if (!activePillar) {
      return "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--signal)]/60";
    }
    if (activePillar === id) {
      return "border-[var(--signal)] bg-[var(--surface)] text-[var(--ink)] ring-1 ring-[var(--signal)]/30";
    }
    return "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] opacity-45";
  };

  return (
    <div className="w-full rounded-[4px] border border-[var(--line)] bp-bg-subgrid bg-[var(--bg-2)]/60 p-6 sm:p-8 space-y-8 select-none">
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-3)] border-b border-[var(--line)] pb-3">
        <span>IA-CJ-04 // NAV BLUEPRINT</span>
        <span>98px HEADER · 1:1 PARITY · EN/ES</span>
      </div>

      {/* 01 / The Shift: Legacy -> 5 Pillars + Utility */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-wider uppercase text-[var(--signal)]">
            {isEs
              ? "01 / El Cambio — Legacy → 5 Pilares + Utilidad"
              : "01 / The Shift — Legacy → 5 Pillars + Utility"}
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-3)]">
            {isEs ? "14 ítems mezclados → 2 niveles claros" : "14 mixed items → 2 clear tiers"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Legacy */}
          <div className="lg:col-span-4 rounded-[3px] border border-dashed border-[var(--line)] bg-[var(--bg)]/60 p-4 flex flex-col justify-between gap-3">
            <span className="font-mono text-[10px] text-[var(--ink-3)]">
              {isEs ? "LEGACY · PLANO Y MEZCLADO" : "LEGACY · FLAT & MIXED"}
            </span>
            <p className="font-mono text-[11px] text-[var(--ink-3)] line-through opacity-65 leading-relaxed">
              Products · Company · Blog · Login · Partners · Support · Careers
            </p>
          </div>

          {/* Right: Clean 2-Tier Split */}
          <div className="lg:col-span-8 rounded-[3px] border border-[var(--line)] bg-[var(--surface)] p-4 space-y-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-[var(--signal)] block">
                {isEs ? "DESCUBRIMIENTO · 5 PILARES" : "DISCOVERY · 5 PILLARS"}
              </span>
              <div className="flex flex-wrap gap-2">
                {PILLARS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={lockedPillar === p.id}
                    onMouseEnter={() => setHoveredPillar(p.id)}
                    onMouseLeave={() => setHoveredPillar(null)}
                    onClick={() => toggleLock(p.id)}
                    className={`px-3 py-1.5 rounded-[3px] border text-xs font-medium transition-all cursor-pointer ${pillClass(p.id)}`}
                  >
                    {isEs ? p.label.es : p.label.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-[var(--ink-3)]">
                {isEs ? "UTILIDAD · RUTAS DIRECTAS" : "UTILITY · DIRECT ROUTES"}
              </span>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--ink-2)]">
                <span>English</span>
                <span>·</span>
                <span>{isEs ? "Carreras" : "Careers"}</span>
                <span>·</span>
                <span>{isEs ? "Contacto" : "Contact"}</span>
                <span>·</span>
                <span>{isEs ? "Acceso" : "Login"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 02 / Header Anatomy (Desktop 98px on sm+, Mobile 70px + 84px on mobile) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-wider uppercase text-[var(--signal)]">
            <span className="hidden sm:inline">
              {isEs
                ? "02 / Anatomía del Header (98px = 23px + 75px)"
                : "02 / Header Anatomy (98px = 23px + 75px)"}
            </span>
            <span className="sm:hidden">
              {isEs
                ? "02 / Anatomía Móvil (70px Bar + 84px CTA)"
                : "02 / Mobile Header Anatomy (70px + 84px)"}
            </span>
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-3)] hidden sm:inline">
            {isEs ? "Contenedor 1240px · Pasa el cursor o haz clic" : "1240px container · Hover or click a pillar"}
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-3)] sm:hidden">
            375px Drawer
          </span>
        </div>

        {/* Desktop Anatomy */}
        <div className="hidden sm:block overflow-x-auto">
          <div className="min-w-[620px] rounded-[3px] border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
            {/* Tier 1: 23px */}
            <div className="min-h-[28px] bg-[var(--bg)] border-b border-[var(--line)] px-4 py-1.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-[var(--signal)]">
                23px · {isEs ? "UTILIDAD" : "UTILITY"}
              </span>
              <div className="flex items-center gap-4 font-mono text-[11px] text-[var(--ink-3)]">
                <span>EN · US</span>
                <span>{isEs ? "Carreras" : "Careers"}</span>
                <span>{isEs ? "Contacto" : "Contact"}</span>
                <span>{isEs ? "Acceso" : "Login"}</span>
              </div>
            </div>

            {/* Tier 2: 75px */}
            <div className="min-h-[68px] px-4 py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-semibold tracking-tight text-[var(--ink)]">CJ</span>
                <span className="font-mono text-[10px] text-[var(--ink-3)]">75px · 50px logo</span>
              </div>

              <div className="flex items-center gap-2">
                {PILLARS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={lockedPillar === p.id}
                    onMouseEnter={() => setHoveredPillar(p.id)}
                    onMouseLeave={() => setHoveredPillar(null)}
                    onClick={() => toggleLock(p.id)}
                    className={`px-3 py-1 rounded-[3px] border text-xs font-medium transition-all cursor-pointer ${pillClass(p.id)}`}
                  >
                    {isEs ? p.label.es : p.label.en}
                  </button>
                ))}
                <span className="font-mono text-[10px] px-3 py-1 rounded-pill bg-[var(--ink)] text-[var(--bg)]">
                  SIGN UP
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Anatomy */}
        <div className="sm:hidden rounded-[3px] border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
          <div className="px-3.5 py-2.5 bg-[var(--bg)] border-b border-[var(--line)] flex items-center justify-between">
            <span className="font-mono text-[10px] text-[var(--signal)]">70px · TOP BAR</span>
            <span className="font-mono text-[10px] text-[var(--ink-2)]">CJ Logo + ☰ / ×</span>
          </div>
          <div className="px-3.5 py-2.5 border-b border-[var(--line)] flex items-center justify-between">
            <span className="font-mono text-[10px] text-[var(--signal)]">84px · UTILITY</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] underline text-[var(--ink-2)]">Login</span>
              <span className="font-mono text-[9px] px-2.5 py-0.5 rounded-pill bg-[var(--ink)] text-[var(--bg)]">
                SIGN UP
              </span>
            </div>
          </div>
          <div className="px-3.5 py-2.5 flex flex-wrap gap-1.5">
            {PILLARS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={lockedPillar === p.id}
                onClick={() => toggleLock(p.id)}
                className={`px-2.5 py-1 rounded-[3px] border text-[11px] font-medium transition-all cursor-pointer ${pillClass(p.id)}`}
              >
                {isEs ? p.label.es : p.label.en}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 03 / Responsive Rule (498px 2-Col Cap <-> 1:1 Mobile) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-wider uppercase text-[var(--signal)]">
            {isEs
              ? "03 / Regla Responsiva (Máx. 2 Cols ↔ Móvil 1:1)"
              : "03 / Responsive Rule (498px 2-Col Cap ↔ 1:1 Mobile)"}
          </span>
          <span className="font-mono text-[10px] text-[var(--ok)]">
            {isEs ? "RUTA ACTIVA:" : "ACTIVE PATH:"}{" "}
            {isEs ? displayNode.label.es : displayNode.label.en}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Desktop 498px 2-Col Cap */}
          <div className="lg:col-span-7 rounded-[3px] border border-[var(--line)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4">
            <div className="font-mono text-[10px] text-[var(--signal)] text-center border-b border-dashed border-[var(--signal)]/40 pb-1.5">
              |←—— 498px max · 221px × 2 cols ——→|
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {displayNode.cards.map((title) => (
                <div
                  key={title}
                  className="rounded-[5px] border border-[var(--line)] bg-[var(--bg)] p-3.5 text-xs font-medium text-[var(--ink)]"
                >
                  {title}
                </div>
              ))}
            </div>

            <div className="font-mono text-[10px] text-[var(--ink-3)] flex flex-wrap items-center justify-between gap-2 pt-1">
              <span>{isEs ? "Escaneo < 2s · radio 5px" : "< 2s scan · 5px radius"}</span>
              <span className="text-[var(--ok)]">WCAG AA/AAA · 7.94:1 & 8.79:1</span>
            </div>
          </div>

          {/* Right: Mobile 375px 1:1 Accordion */}
          <div className="lg:col-span-5 rounded-[3px] border border-[var(--line)] bg-[var(--surface)] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
              <span className="text-[var(--ok)] font-semibold">375px · 1:1 PARITY</span>
              <span className="text-[var(--ink-3)]">16px pad · 30px indent</span>
            </div>

            <div className="space-y-1.5">
              {PILLARS.map((p) => {
                const isExpanded = displayNode.id === p.id;
                return (
                  <div
                    key={p.id}
                    className={`rounded-[3px] border transition-colors ${
                      isExpanded
                        ? "border-[var(--signal)] bg-[var(--bg)]"
                        : "border-[var(--line)] bg-[var(--surface)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleLock(p.id)}
                      className="w-full px-3 py-1.5 flex items-center justify-between text-xs font-medium text-[var(--ink)] cursor-pointer"
                    >
                      <span>{isEs ? p.label.es : p.label.en}</span>
                      <span className="font-mono text-[10px] text-[var(--ink-3)]">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </button>
                    {isExpanded && (
                      <div className="pl-[30px] pr-3 pb-2 space-y-1 border-t border-[var(--line)]/60 pt-1.5">
                        {p.cards.map((title) => (
                          <div key={title} className="font-mono text-[10px] text-[var(--ink-2)]">
                            ↳ {title}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--ink-3)] border-t border-[var(--line)] pt-3">
        <span>{isEs ? "Fig. Proceso de Creación de AI" : "Fig. IA Creation Process"}</span>
        <div className="flex items-center gap-3">
          <span>
            {activePillar
              ? `${isEs ? "Ruta activa:" : "Active path:"} ${
                  isEs ? displayNode.label.es : displayNode.label.en
                }`
              : isEs
                ? "Pasa el cursor o haz clic en un pilar"
                : "Hover or click a pillar to trace path"}
          </span>
          {lockedPillar && (
            <button
              type="button"
              onClick={() => setLockedPillar(null)}
              className="text-[var(--signal)] underline cursor-pointer"
            >
              {isEs ? "Reiniciar" : "Reset"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
