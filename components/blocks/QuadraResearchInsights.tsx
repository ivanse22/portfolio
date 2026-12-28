"use client";

import { motion, useReducedMotion } from "motion/react";
import { QuadraLogo } from "@/components/blocks/QuadraLogo";
import { useLocale } from "@/lib/i18n";

type InsightCard = {
  id: string;
  tag: string;
  stat: string;
  pct: number;
  title: string;
  quote: string;
  footer: string;
  variant: "dark" | "amber" | "lime";
};

export function QuadraResearchInsights() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const prefersReduced = useReducedMotion();

  const cards: InsightCard[] = isEs
    ? [
        {
          id: "01",
          tag: "01 · CÁLCULO MANUAL",
          stat: "73%",
          pct: 73,
          title: "Estima impuestos a mano en hojas de cálculo o notas",
          quote:
            "“Me pagan y nunca sé cuánto es realmente mío; dejo una parte al azar sin tocar y espero que alcance.”",
          footer: "Cálculo mental · Alta ansiedad",
          variant: "dark",
        },
        {
          id: "02",
          tag: "02 · FRICCIÓN EN PILA",
          stat: "67%",
          pct: 67,
          title: "Sufre con portales PILA pensados para contadores",
          quote:
            "“Los portales de seguridad social piden códigos IBC y porcentajes base que no tienen sentido si eres diseñador.”",
          footer: "Jerga técnica · Abandono",
          variant: "amber",
        },
        {
          id: "03",
          tag: "03 · MIEDO A GASTAR",
          stat: "80%",
          pct: 80,
          title: "Retiene dinero por miedo a deber impuestos después",
          quote:
            "“Ver $5M en mi cuenta se siente bien cinco minutos, hasta que recuerdo que no sé cuánto puedo gastar seguro.”",
          footer: "Saldo engañoso · Estrés",
          variant: "lime",
        },
      ]
    : [
        {
          id: "01",
          tag: "01 · TAX GUESSWORK",
          stat: "73%",
          pct: 73,
          title: "Estimate taxes manually in spreadsheets or notes",
          quote:
            "“I get paid and never know how much is actually mine—I just leave a random chunk untouched and hope it’s enough.”",
          footer: "Mental math · High anxiety",
          variant: "dark",
        },
        {
          id: "02",
          tag: "02 · PILA FRICTION",
          stat: "67%",
          pct: 67,
          title: "Struggle with PILA portals built for accountants",
          quote:
            "“Social security portals ask for IBC codes and base percentages that make zero sense if you’re a designer or developer.”",
          footer: "Jargon overload · Drop-off",
          variant: "amber",
        },
        {
          id: "03",
          tag: "03 · SPEND ANXIETY",
          stat: "80%",
          pct: 80,
          title: "Hold back spending out of fear of owing taxes later",
          quote:
            "“Seeing $5M in my bank feels great for five minutes, until I remember I don’t know what’s actually safe to spend.”",
          footer: "False balance · Payout stress",
          variant: "lime",
        },
      ];

  return (
    <div
      className="w-full rounded-[4px] border border-[var(--line)] p-5 sm:p-7 space-y-6 overflow-hidden"
      style={{
        background:
          "radial-gradient(480px 260px at 92% 0%, rgba(180, 240, 46, 0.16), transparent 70%), #F4F5F1",
        color: "#111315",
      }}
    >
      {/* Top Bar */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <QuadraLogo size={20} variant="on-light" />
            <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#5A6058]">
              {isEs ? "Quadra · Síntesis de Descubrimiento" : "Quadra · Discovery Synthesis"}
            </span>
          </div>

          <span className="font-mono text-[11px] text-[#111315] bg-[#FFFFFF] border border-[#E2E5DD] px-3 py-1 rounded-pill">
            {isEs ? "6 Entrevistas · 15 Encuestas" : "6 Interviews · 15 Survey Responses"}
          </span>
        </div>

        <h4 className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#111315]">
          {isEs ? "3 Hallazgos Clave de Investigación" : "3 Key Research Insights"}
        </h4>
      </div>

      {/* 3 Quadra Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, idx) => {
          const isDark = card.variant === "dark";
          const isAmber = card.variant === "amber";

          return (
            <article
              key={card.id}
              className={`rounded-[18px] p-5 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-0.5 ${
                isDark
                  ? "text-[#FFFFFF] shadow-[0_14px_32px_rgba(15,18,14,0.14)]"
                  : "bg-[#FFFFFF] text-[#111315] border border-[#E4E7DF] shadow-[0_8px_22px_rgba(17,19,21,0.04)]"
              }`}
              style={
                isDark
                  ? {
                      background:
                        "radial-gradient(240px 180px at 90% 10%, rgba(180, 240, 46, 0.22), transparent 70%), #0F120E",
                    }
                  : undefined
              }
            >
              <div className="space-y-4">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.04em] px-2.5 py-1 rounded-pill w-fit border ${
                    isDark
                      ? "bg-[#B4F02E]/15 text-[#B4F02E] border-[#B4F02E]/30"
                      : isAmber
                        ? "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]"
                        : "bg-[#ECFCCB] text-[#3F6212] border-[#D9F99D]"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-pill bg-current" />
                  {card.tag}
                </span>

                <div className="space-y-1.5">
                  <div
                    className={`text-4xl font-bold tracking-[-0.045em] leading-none tabular-nums ${
                      isDark ? "text-[#B4F02E]" : "text-[#111315]"
                    }`}
                  >
                    {card.stat}
                  </div>
                  <div
                    className={`text-[13px] font-semibold leading-snug tracking-[-0.01em] ${
                      isDark ? "text-[#FFFFFF]/92" : "text-[#111315]"
                    }`}
                  >
                    {card.title}
                  </div>
                </div>

                <p
                  className={`pt-3.5 border-t text-xs leading-relaxed italic ${
                    isDark
                      ? "border-[#FFFFFF]/12 text-[#FFFFFF]/72"
                      : "border-[#EBEDE7] text-[#4B5149]"
                  }`}
                >
                  {card.quote}
                </p>
              </div>

              <div
                className={`space-y-2 pt-1 font-mono text-[10px] ${
                  isDark ? "text-[#FFFFFF]/60" : "text-[#6E756B]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span>{card.footer}</span>
                  <span className="tabular-nums shrink-0">{card.stat}</span>
                </div>
                <div
                  className={`w-full h-1.5 rounded-pill overflow-hidden ${
                    isDark ? "bg-[#FFFFFF]/14" : "bg-[#EAECE6]"
                  }`}
                >
                  <motion.div
                    initial={prefersReduced ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      width: `${card.pct}%`,
                      originX: 0,
                    }}
                    className={`h-full rounded-pill ${
                      isDark ? "bg-[#B4F02E]" : isAmber ? "bg-[#F59E0B]" : "bg-[#111315]"
                    }`}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
