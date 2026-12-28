"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { QuadraLogo } from "@/components/blocks/QuadraLogo";
import { useLocale } from "@/lib/i18n";

type Preset = {
  id: string;
  label: string;
  gross: string;
  reserve: string;
  spendable: string;
  spendablePct: number;
  reservePct: number;
};

const PRESETS: readonly Preset[] = [
  {
    id: "5m",
    label: "$5M",
    gross: "$5.000.000",
    reserve: "$1.130.440",
    spendable: "$3.869.560",
    spendablePct: 77.4,
    reservePct: 22.6,
  },
  {
    id: "8m",
    label: "$8M",
    gross: "$8.000.000",
    reserve: "$1.808.704",
    spendable: "$6.191.296",
    spendablePct: 77.4,
    reservePct: 22.6,
  },
  {
    id: "12m",
    label: "$12M",
    gross: "$12.000.000",
    reserve: "$2.912.000",
    spendable: "$9.088.000",
    spendablePct: 75.7,
    reservePct: 24.3,
  },
];

export function QuadraEquationBanner() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>("5m");

  const active = PRESETS.find((p) => p.id === selectedId) ?? PRESETS[0];

  return (
    <div
      className="w-full rounded-[4px] border border-[var(--line)] p-5 sm:p-7 space-y-5 overflow-hidden"
      style={{
        background:
          "radial-gradient(500px 260px at 90% 0%, rgba(180, 240, 46, 0.16), transparent 72%), #F4F5F1",
        color: "#111315",
      }}
    >
      {/* Header + Interactive Income Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <QuadraLogo size={20} variant="on-light" />
          <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#5A6058]">
            {isEs ? "El Producto en una Ecuación" : "The Product in One Equation"}
          </span>
        </div>

        <div
          className="inline-flex items-center gap-1 bg-[#FFFFFF] border border-[#E2E5DD] p-1 rounded-pill font-mono text-[11px]"
          role="group"
          aria-label={isEs ? "Simular ingreso mensual" : "Simulate monthly income"}
        >
          <span className="px-2 text-[#6E756B] hidden sm:inline">
            {isEs ? "Ingreso:" : "Payout:"}
          </span>
          {PRESETS.map((preset) => {
            const isSelected = preset.id === active.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedId(preset.id)}
                aria-pressed={isSelected}
                className={`px-2.5 py-0.5 rounded-pill transition-colors cursor-pointer tabular-nums ${
                  isSelected
                    ? "bg-[#111315] text-[#B4F02E] font-semibold"
                    : "text-[#5A6058] hover:text-[#111315]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Step Visual Equation */}
      <div className="max-w-[460px] mx-auto lg:max-w-none grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1.12fr] gap-3 items-stretch">
        {/* Step 1: Gross Income */}
        <div className="min-w-0 rounded-[16px] bg-[#FFFFFF] border border-[#E4E7DF] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.04em] uppercase text-[#6E756B]">
              {isEs ? "Ingreso Bruto" : "Gross Income"}
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-pill bg-[#F4F5F1] text-[#5A6058]">
              100%
            </span>
          </div>
          <div>
            <div className="text-2xl lg:text-[clamp(18px,1.55vw,26px)] font-bold tracking-[-0.04em] tabular-nums text-[#111315]">
              {active.gross}
            </div>
            <div className="text-[11px] text-[#6E756B] mt-1">
              {isEs ? "Pago recibido del cliente" : "Incoming client payment"}
            </div>
          </div>
        </div>

        {/* Minus Operator */}
        <div className="flex items-center justify-center">
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-pill bg-[#FFFFFF] border border-[#E2E5DD] flex items-center justify-center font-mono text-sm font-bold text-[#111315]"
          >
            −
          </span>
        </div>

        {/* Step 2: PILA & Tax Reserve */}
        <div className="min-w-0 rounded-[16px] bg-[#FFFFFF] border border-[#FDE68A] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.04em] uppercase text-[#B45309]">
              {isEs ? "PILA y Reserva Renta" : "PILA & Tax Reserve"}
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-pill bg-[#FEF3C7] text-[#B45309] tabular-nums">
              {active.reservePct}%
            </span>
          </div>
          <div>
            <div className="text-2xl lg:text-[clamp(18px,1.55vw,26px)] font-bold tracking-[-0.04em] tabular-nums text-[#B45309]">
              {active.reserve}
            </div>
            <div className="text-[11px] text-[#6E756B] mt-1">
              {isEs ? "Salud, pensión, ARL y renta" : "Social security & tax reserve"}
            </div>
          </div>
        </div>

        {/* Equals Operator */}
        <div className="flex items-center justify-center">
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-pill bg-[#111315] flex items-center justify-center font-mono text-sm font-bold text-[#B4F02E]"
          >
            =
          </span>
        </div>

        {/* Step 3: Real Spendable (Dark Quadra Hero Card) */}
        <div
          className="min-w-0 rounded-[16px] p-4 flex flex-col justify-between gap-3 text-[#FFFFFF] shadow-[0_14px_30px_rgba(15,18,14,0.14)]"
          style={{
            background:
              "radial-gradient(240px 160px at 90% 12%, rgba(180, 240, 46, 0.22), transparent 72%), #0F120E",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.04em] uppercase text-[#B4F02E]">
              {isEs ? "Disponible Real" : "Real Spendable"}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-pill bg-[#B4F02E]/16 text-[#B4F02E] tabular-nums">
              <span className="w-1.5 h-1.5 rounded-pill bg-[#B4F02E]" />
              {active.spendablePct}%
            </span>
          </div>
          <div>
            <div className="text-2xl lg:text-[clamp(19px,1.65vw,28px)] font-bold tracking-[-0.04em] tabular-nums text-[#FFFFFF]">
              {active.spendable}
            </div>
            <div className="text-[11px] text-[#FFFFFF]/70 mt-1">
              {isEs ? "Lo que es tuyo hoy · Seguro gastar" : "Safe to spend today"}
            </div>
          </div>
        </div>
      </div>

      {/* Live Distribution Bar (1:1 Quadra Home Bar) */}
      <div className="space-y-2 pt-1">
        <div className="w-full h-2 rounded-pill bg-[#E5E8E0] overflow-hidden flex">
          <motion.div
            initial={prefersReduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: `${active.spendablePct}%`, originX: 0 }}
            className="h-full bg-[#B4F02E] transition-[width] duration-300"
          />
          <div
            style={{ width: `${active.reservePct}%` }}
            className="h-full bg-[#F59E0B] transition-[width] duration-300"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#5A6058]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-pill bg-[#B4F02E] border border-[#111315]/15" />
            {isEs ? `Disponible ${active.spendablePct}%` : `Spendable ${active.spendablePct}%`}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-pill bg-[#F59E0B]" />
            {isEs
              ? `PILA & Reserva ${active.reservePct}%`
              : `PILA & Reserve ${active.reservePct}%`}
          </span>
        </div>
      </div>
    </div>
  );
}
