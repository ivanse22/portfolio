"use client";

import Image from "next/image";
import { useState } from "react";
import { QuadraLogo } from "@/components/blocks/QuadraLogo";
import { useLocale } from "@/lib/i18n";

type CalloutItem = {
  id: 1 | 2 | 3;
  num: string;
  title: string;
  desc: string;
  before: string;
  after: string;
};

export function QuadraV2Callouts() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const [activeId, setActiveId] = useState<1 | 2 | 3 | null>(null);

  const callouts: CalloutItem[] = isEs
    ? [
        {
          id: 1,
          num: "01",
          title: "Copy inline más claro en reservas",
          desc: "Reemplazamos etiquetas genéricas por lenguaje directo (‘Lo que es tuyo hoy’) y la barra explícita ‘Disp. 81% · PILA 19%’.",
          before: "v1: etiquetas ambiguas",
          after: "v2: 89% de confianza",
        },
        {
          id: 2,
          num: "02",
          title: "CTA directo ‘Pagar PILA’ en el hero",
          desc: "Subimos el pago de seguridad social junto a ‘+ Registrar pago’ dentro del hero Obsidian, pasando de búsqueda en submenú a 1 toque.",
          before: "v1: 0% ruta esperada",
          after: "v2: acceso en 1 toque",
        },
        {
          id: 3,
          num: "03",
          title: "Menor densidad visual en Home",
          desc: "Consolidamos bloques secundarios en dos tarjetas limpias (PILA y Renta), dejando que el saldo disponible lidere la lectura.",
          before: "v1: +4 bloques apilados",
          after: "v2: 2 tarjetas claras",
        },
      ]
    : [
        {
          id: 1,
          num: "01",
          title: "Clearer inline reserve copy",
          desc: "Replaced generic balance labels with plain-language ‘Lo que es tuyo hoy’ and an explicit ‘Disp. 81% · PILA 19%’ split bar.",
          before: "v1: ambiguous labels",
          after: "v2: 89% positive confidence",
        },
        {
          id: 2,
          num: "02",
          title: "Direct ‘Pagar PILA’ hero CTA",
          desc: "Promoted social security payment right beside ‘+ Registrar pago’ inside the Obsidian hero—turning a submenu search into a 1-tap action.",
          before: "v1: 0% expected-route discovery",
          after: "v2: 1-tap hero CTA",
        },
        {
          id: 3,
          num: "03",
          title: "Reduced Home density",
          desc: "Consolidated crowded secondary widgets into two calm metric tiles (PILA & Renta), letting the spendable balance lead at first glance.",
          before: "v1: 4+ stacked blocks",
          after: "v2: 2 calm metric tiles",
        },
      ];

  const isHighlighted = (id: 1 | 2 | 3) => activeId === null || activeId === id;

  const rings = [
    {
      id: 1 as const,
      className: "left-[5.5%] right-[5.5%] top-[17.5%] h-[35.5%] rounded-[16px] border-dashed",
    },
    {
      id: 2 as const,
      className: "right-[5.5%] w-[44.5%] top-[56.0%] h-[7.4%] rounded-pill border-solid",
    },
    {
      id: 3 as const,
      className: "left-[5.5%] right-[5.5%] top-[68.8%] h-[17.0%] rounded-[20px] border-dashed",
    },
  ];

  return (
    <div
      className="w-full rounded-[4px] border border-[var(--line)] px-5 pt-5 sm:px-7 sm:pt-6 pb-0 space-y-6 overflow-hidden"
      style={{ background: "#F2F4F7", color: "#0B0F14" }}
    >
      {/* Top Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <QuadraLogo size={18} variant="on-light" />
            <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#525B67]">
              {isEs ? "Quadra · Validación en Maze (n=13)" : "Quadra · Maze Validation (n=13)"}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#0B0F14] bg-[#FFFFFF] border border-[#0B0F14]/12 px-3 py-1 rounded-pill">
            {isEs ? "Home v2 · Cambios Validados" : "Home v2 · Validated Changes"}
          </span>
        </div>

        <h4 className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#0B0F14]">
          {isEs ? "3 Mejoras Clave de v1 a v2" : "3 Key Improvements from v1 to v2"}
        </h4>
      </div>

      {/* Main 2-Col Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-[316px_1fr] xl:grid-cols-[348px_1fr] gap-6 xl:gap-10 items-start">
        {/* Authentic quadra-app Home v2 Screenshot with locked percentage rings + pins */}
        <div className="relative mx-auto lg:mx-0 w-[290px] xl:w-[308px] aspect-[838/1430] shrink-0">
          <div className="w-full h-full rounded-t-[36px] overflow-hidden shadow-[0_24px_60px_rgba(11,15,20,0.18)] bg-[#0B0E12]">
            <Image
              src="/images/work/quadra-fintech-research/home-v2-ref.jpg"
              width={838}
              height={1430}
              alt="Quadra Home v2 validated interface"
              quality={95}
              className="w-full h-full object-cover object-top block select-none"
              sizes="320px"
            />
          </div>

          {/* Percentage-locked highlight rings + centered pins (01 -> 02 -> 03) */}
          {rings.map((ring) => {
            const focused = activeId === ring.id;
            return (
              <div
                key={ring.id}
                className={`pointer-events-none absolute border-[1.5px] transition-opacity duration-200 ${ring.className} ${
                  focused
                    ? "border-[#E65100] opacity-100"
                    : activeId === null
                      ? "border-[#E65100]/80 opacity-90"
                      : "border-[#E65100] opacity-20"
                }`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(ring.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() => setActiveId(activeId === ring.id ? null : ring.id)}
                  aria-label={`Highlight improvement 0${ring.id}`}
                  className={`pointer-events-auto hidden lg:flex items-center absolute top-1/2 -translate-y-1/2 -right-[46px] z-20 cursor-pointer transition-transform ${
                    focused ? "scale-110" : ""
                  }`}
                >
                  <span className="w-7 h-[1.5px] bg-[#E65100]" />
                  <span className="w-6 h-6 rounded-pill bg-[#E65100] text-[#FFFFFF] font-mono text-[11px] font-bold flex items-center justify-center border-2 border-[#F2F4F7] shadow-[0_4px_12px_rgba(230,81,0,0.3)]">
                    {ring.id}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Clean Editorial Callouts (01 -> 02 -> 03 top-to-bottom) */}
        <div className="divide-y divide-[#0B0F14]/14 border-y border-[#0B0F14]/14 lg:mb-6">
          {callouts.map((c) => {
            const focused = isHighlighted(c.id);
            return (
              <div
                key={c.num}
                onMouseEnter={() => setActiveId(c.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId(activeId === c.id ? null : c.id)}
                className={`py-5 grid grid-cols-[36px_1fr] gap-3 items-start cursor-pointer transition-opacity duration-200 ${
                  focused ? "opacity-100" : "opacity-45"
                }`}
              >
                <span className="font-mono text-xs font-bold text-[#E65100] pt-1">{c.num}</span>
                <div className="space-y-1.5">
                  <h5 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-[#0B0F14]">
                    {c.title}
                  </h5>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#525B67]">{c.desc}</p>
                  <div className="pt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#586272]">
                    <span>{c.before}</span>
                    <span className="text-[#E65100] font-bold">→</span>
                    <span className="text-[#0B0F14] font-semibold">{c.after}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
