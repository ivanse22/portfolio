"use client";

import Image from "next/image";
import { useLocale } from "@/lib/i18n";
import { CjNavMobileAutoplay } from "@/components/blocks/CjNavMobileAutoplay";

export function CjNavBeforeAfter() {
  const { locale } = useLocale();
  const isEs = locale === "es";

  return (
    <div
      style={{ fontFamily: "'Aeonik', sans-serif" }}
      className="w-full rounded-[4px] border border-[var(--line)] bg-[var(--bg-2)] p-5 sm:p-7 space-y-5"
    >
      {/* BEFORE */}
      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-[var(--signal)] font-semibold">
            {isEs ? "ANTES · BARRA SATURADA" : "BEFORE · CLUTTERED BAR"}
          </span>
          <span className="text-[var(--ink-3)] hidden sm:inline">
            {isEs ? "Todo compitiendo al mismo nivel" : "Everything competing at one level"}
          </span>
          <span className="text-[var(--ink-3)] sm:hidden">375px Mobile</span>
        </div>

        {/* Desktop Before */}
        <div className="hidden sm:flex rounded-[4px] border border-dashed border-[var(--line)] bg-[var(--surface)] px-4 py-3 flex-wrap items-center justify-between gap-2 opacity-80">
          <span className="font-semibold text-xs text-[var(--ink-2)]">CJ</span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-[var(--ink-3)] line-through">
            <span>Products</span>
            <span>·</span>
            <span>Solutions</span>
            <span>·</span>
            <span>Partners</span>
            <span>·</span>
            <span>Resources</span>
            <span>·</span>
            <span>About</span>
            <span>·</span>
            <span>Careers</span>
            <span>·</span>
            <span>Support</span>
            <span>·</span>
            <span>Login</span>
          </div>
          <span className="font-mono text-[10px] text-[var(--signal)]">
            {isEs ? "Desborde / Confusión" : "Wrapping / Noise"}
          </span>
        </div>

        {/* Mobile Before */}
        <div className="sm:hidden rounded-[4px] border border-dashed border-[var(--line)] bg-[var(--surface)] overflow-hidden opacity-85">
          <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-[var(--line)]">
            <span className="font-semibold text-xs text-[var(--ink-2)]">CJ</span>
            <span className="font-mono text-[10px] text-[var(--signal)]">
              {isEs ? "Sin jerarquía · Saturado" : "Flat list · No hierarchy"}
            </span>
          </div>
          <div className="px-3.5 py-2.5 grid grid-cols-2 gap-1.5 font-mono text-[10px] text-[var(--ink-3)] line-through">
            <span>Products</span>
            <span>Solutions</span>
            <span>Partners</span>
            <span>About</span>
            <span>Careers</span>
            <span>Login / Support</span>
          </div>
        </div>
      </div>

      {/* AFTER */}
      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-[var(--ok)] font-semibold">
            {isEs ? "DESPUÉS · 2 NIVELES + 5 PILARES" : "AFTER · 2-TIER + 5 PILLARS"}
          </span>
          <span className="text-[var(--ink-3)] hidden sm:inline">
            98px (23px Utility + 75px Discovery)
          </span>
          <span className="text-[var(--ink-3)] sm:hidden">
            375px · #025450 Drawer
          </span>
        </div>

        {/* Desktop After */}
        <div className="hidden sm:block rounded-[4px] border border-[#E2E0DE] bg-[#F4F2EF] overflow-hidden shadow-xs">
          <div className="px-4 py-1.5 border-b border-[#E2E0DE] flex items-center justify-end gap-4 text-[10px] text-[#025450]">
            <span>EN · US</span>
            <span>Careers</span>
            <span>Contact Us</span>
            <span className="underline font-medium">Login</span>
          </div>
          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <img
              src="/images/work/cj-navigation-redesign/cj-logo-desktop.svg"
              width={28}
              height={28}
              alt="CJ"
            />
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#025450]">
              <span className="border-b-2 border-[#42BFB6] pb-0.5">Platform</span>
              <span>Solutions</span>
              <span>Partnership</span>
              <span>Resources</span>
              <span>About Us</span>
            </div>
            <span className="px-3 py-1 rounded-pill bg-[#42BFB6] text-[#FFFFFF] text-[9px] font-bold tracking-wider">
              SIGN UP
            </span>
          </div>
        </div>

        {/* Mobile After */}
        <div className="sm:hidden rounded-[8px] border border-[#3F7C78] bg-[#025450] text-[#FFFFFF] overflow-hidden shadow-xs divide-y divide-[#3F7C78]">
          <div className="px-3.5 py-2.5 flex items-center justify-between">
            <img
              src="/images/work/cj-navigation-redesign/cj-logo-mobile.svg"
              width={26}
              height={26}
              alt="CJ"
            />
            <span className="text-xs opacity-85">×</span>
          </div>
          <div className="px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs underline">Login</span>
            <span className="px-3 py-1 rounded-pill bg-[#FFFFFF] text-[#025450] text-[9px] font-bold">
              SIGN UP
            </span>
          </div>
          {["Platform", "Solutions", "Partnership"].map((label) => (
            <div key={label} className="px-3.5 py-2.5 flex items-center justify-between text-xs font-medium">
              <span>{label}</span>
              <span className="font-mono text-[10px] opacity-75">⌄</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CjNavSpecsBento() {
  return (
    <div className="space-y-4">
      {/* Row 1: Frame 1 (Crisp React Default/Hover/Grid Module) + Frame 2 (Mobile Platform Card) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
        <div
          style={{ fontFamily: "'Aeonik', sans-serif" }}
          className="w-full rounded-[4px] border border-[var(--line)] bg-[#F4F2EF] p-5 sm:p-6 flex flex-col justify-between gap-5"
        >
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-3 text-center font-mono text-[10px] text-[#5A6065]">
              <span>Default</span>
              <span>Hover State</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[5px] bg-[#F9F7F4] border border-[#E2E0DE] p-3 space-y-1">
                <div className="text-[12px] font-medium text-[#025450]">Case Studies</div>
                <p className="text-[9px] font-light text-[#025450]/80 leading-snug">
                  Achieve sustained growth and reach your target audience.
                </p>
              </div>
              <div className="rounded-[5px] bg-[#E2E0DE]/70 border border-[#D4D1CE] p-3 space-y-1">
                <div className="text-[12px] font-medium text-[#025450]">Case Studies</div>
                <p className="text-[9px] font-light text-[#025450]/85 leading-snug">
                  Achieve sustained growth and reach your target audience.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-center font-mono text-[10px] text-[#5A6065]">Grid Module</div>
            <div className="rounded-[5px] bg-[#F9F7F4] border border-[#E2E0DE] p-3 grid grid-cols-2 gap-2.5 shadow-xs">
              <div className="rounded-[5px] bg-[#E2E0DE]/65 p-2.5 space-y-1">
                <div className="text-[11px] font-medium text-[#025450] leading-tight">
                  Our Approach and Tech Innovations
                </div>
                <p className="text-[8.5px] font-light text-[#025450]/80 leading-snug">
                  CJ&apos;s platform designed to adapt and grow, just like our industry.
                </p>
              </div>
              <div className="rounded-[5px] p-2.5 space-y-1">
                <div className="text-[11px] font-medium text-[#025450] leading-tight">
                  Integration Partners &amp; Tools
                </div>
                <p className="text-[8.5px] font-light text-[#025450]/80 leading-snug">
                  Leading technology &amp; data partners for each lifecycle stage.
                </p>
              </div>
              <div className="rounded-[5px] p-2.5 space-y-1">
                <div className="text-[11px] font-medium text-[#025450] leading-tight">
                  App Marketplace
                </div>
                <p className="text-[8.5px] font-light text-[#025450]/80 leading-snug">
                  Flexible solutions for each stage of the affiliate lifecycle.
                </p>
              </div>
              <div className="rounded-[5px] p-2.5 space-y-1">
                <div className="text-[11px] font-medium text-[#025450] leading-tight">
                  Tracking &amp; Attribution
                </div>
                <p className="text-[8.5px] font-light text-[#025450]/80 leading-snug">
                  Cookieless measurement built for enterprise reliability.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Frame 2: Mobile Platform Accordion Card */}
        <div
          style={{ fontFamily: "'Aeonik', sans-serif" }}
          className="w-full min-h-[320px] rounded-[4px] border border-[var(--line)] bg-[#C6C9C4] p-6 sm:p-8 flex items-center justify-center"
        >
          <div className="w-full max-w-[290px] rounded-[4px] overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.12)] border border-black/10">
            <div className="bg-[#025450] px-5 py-4 flex items-center justify-between text-[#FFFFFF]">
              <span className="text-[15px] font-medium">Platform</span>
              <span className="font-mono text-xs opacity-85">⌃</span>
            </div>
            <div className="bg-[#F9F7F4] divide-y divide-[#E2E0DE]">
              {[
                {
                  title: "Our Approach and Tech Innovations",
                  desc: "CJ's platform designed to adapt and grow, just like our industry.",
                },
                {
                  title: "Integration Partners & Tools",
                  desc: "We've partnered with leading technology & data partners for innovative solutions for each stage.",
                },
                {
                  title: "App Marketplace",
                  desc: "Flexible, plug-and-play technology solutions for each stage of the lifecycle.",
                },
              ].map((item) => (
                <div key={item.title} className="px-5 py-3.5 space-y-1">
                  <div className="text-[13px] font-medium text-[#025450] leading-snug">
                    {item.title}
                  </div>
                  <p className="text-[10px] font-light text-[#025450]/80 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Frame 3 + Frame 4 — Contrast Check AA/AAA & 221x84px Spec */}
      <div className="w-full rounded-[4px] border border-[var(--line)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-7 bg-[#025450] p-5 sm:p-6 grid grid-cols-2 gap-3 items-center">
          {[
            {
              fg: "#025450",
              bg: "#F5F3F0",
              ratio: "7.94 : 1",
              previewBg: "#F5F3F0",
              previewText: "#025450",
            },
            {
              fg: "#FFFFFF",
              bg: "#025450",
              ratio: "8.79 : 1",
              previewBg: "#025450",
              previewText: "#FFFFFF",
            },
          ].map((c) => (
            <div
              key={c.ratio}
              className="rounded-[4px] bg-[#FFFFFF] p-3 text-[#111315] space-y-2.5 shadow-sm"
            >
              <div className="flex items-center justify-between font-mono text-[9px] text-[#5A6065]">
                <span>Contrast</span>
                <span className="text-[#1F9D55]">AA / AAA</span>
              </div>
              <div
                style={{ backgroundColor: c.previewBg, color: c.previewText }}
                className="rounded-[3px] py-2 text-center text-xs font-semibold border border-black/10"
              >
                Handgloves
              </div>
              <div className="flex items-center justify-between font-mono text-[9px] text-[#5A6065]">
                <span>{c.fg}</span>
                <span>{c.bg}</span>
              </div>
              <div className="pt-1 border-t border-black/10 flex items-center justify-between">
                <span className="font-mono text-[9px] text-[#5A6065]">Ratio</span>
                <span className="font-mono text-[10px] font-semibold text-[#111315]">{c.ratio}</span>
              </div>
              <div className="flex gap-1">
                <span className="px-1.5 py-0.5 rounded-[2px] bg-[#6B9F3D] text-[#FFFFFF] font-mono text-[8px]">
                  AA
                </span>
                <span className="px-1.5 py-0.5 rounded-[2px] bg-[#6B9F3D] text-[#FFFFFF] font-mono text-[8px]">
                  AAA
                </span>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{ fontFamily: "'Aeonik', sans-serif" }}
          className="md:col-span-5 bg-[#F4F2EF] p-5 sm:p-6 flex flex-col justify-between gap-4 border-t md:border-t-0 md:border-l border-[#E2E0DE]"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="px-2 py-1 rounded-[3px] bg-[#FFFFFF] border border-[#E2E0DE] font-mono text-[9px] text-[#5A6065] shadow-xs">
              Round Corner 5 px
            </span>
            <div className="px-2.5 py-1.5 rounded-[4px] bg-[#FFFFFF] border border-[#E2E0DE] font-mono text-[9px] text-[#5A6065] shadow-xs space-y-0.5">
              <div className="font-semibold text-[#111315]">Frame 4</div>
              <div>W 221px · H 84px</div>
              <div>#e2e0de · 40%</div>
            </div>
          </div>

          <div className="rounded-[5px] bg-[#E2E0DE]/70 border border-[#D4D1CE] p-3.5 space-y-1">
            <div className="text-[14px] font-medium text-[#025450]">Case Studies</div>
            <p className="text-[10px] font-light text-[#025450]/85 leading-snug">
              Achieve sustained growth and reach your target audience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CjNavMobileShowcase() {
  const { locale } = useLocale();
  const isEs = locale === "es";

  return (
    <div className="space-y-4">
      {/* Natural-aspect Mobile Redlines (841x300, zero cropping) */}
      <div className="w-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)]">
        <Image
          src="/images/work/cj-navigation-redesign/03-mobile-drawer-redlines.png"
          width={841}
          height={300}
          quality={95}
          alt={
            isEs
              ? "Acordeón del drawer móvil y redlines de padding en Figma"
              : "Mobile drawer accordion and Figma padding redlines"
          }
          className="w-full h-auto block"
          sizes="(max-width: 1024px) 100vw, 836px"
        />
      </div>

      {/* 2-Column Mobile Showcase: Team Context (Portrait on Desktop, Landscape on Mobile) + Auto-Playing iPhone Mockup */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
        <div className="w-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)]">
          <Image
            src="/images/work/cj-navigation-redesign/02-team-collab-portrait.jpg"
            width={1008}
            height={2000}
            quality={95}
            alt={
              isEs
                ? "Equipo de CJ colaborando alrededor de un portátil"
                : "CJ team members collaborating around a laptop"
            }
            className="hidden sm:block w-full h-full object-cover"
            sizes="(max-width: 640px) 100vw, 410px"
          />
          <Image
            src="/images/work/cj-navigation-redesign/02-team-collab.jpg"
            width={2400}
            height={1600}
            quality={95}
            alt={
              isEs
                ? "Equipo de CJ colaborando alrededor de un portátil"
                : "CJ team members collaborating around a laptop"
            }
            className="sm:hidden w-full h-auto block"
            sizes="100vw"
          />
        </div>

        <CjNavMobileAutoplay />
      </div>
    </div>
  );
}

export function CjNavResultBento() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
      {/* Left: 2 columns menu max */}
      <div
        style={{ fontFamily: "'Aeonik', sans-serif" }}
        className="w-full rounded-[4px] border border-[#CBE4F0] bg-[#DBF1FA] p-5 flex flex-col justify-between gap-4"
      >
        <div className="rounded-[4px] bg-[#F9F7F4] border border-[#E2E0DE] p-3.5 grid grid-cols-2 gap-3 shadow-xs">
          <div>
            <div className="text-[11px] font-semibold text-[#025450]">App Marketplace</div>
            <div className="text-[8.5px] font-light text-[#025450]/80 leading-tight mt-0.5">
              Flexible solutions for each stage.
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-[#025450]">Integration Partners</div>
            <div className="text-[8.5px] font-light text-[#025450]/80 leading-tight mt-0.5">
              Tech &amp; data partner ecosystem.
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-[#025450]">Our Approach</div>
            <div className="text-[8.5px] font-light text-[#025450]/80 leading-tight mt-0.5">
              Built to adapt and scale.
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-[#025450]">Tracking Core</div>
            <div className="text-[8.5px] font-light text-[#025450]/80 leading-tight mt-0.5">
              Cookieless attribution.
            </div>
          </div>
        </div>
        <div className="text-center text-xs font-medium text-[#025450] leading-tight">
          2 columns menu max · Flexible box
        </div>
      </div>

      {/* Right: Notification Popup 4 states */}
      <div className="w-full rounded-[4px] border border-[var(--line)] bg-[#F4F2EF] p-5 flex flex-col justify-between gap-4">
        <div className="grid grid-cols-2 gap-2.5 my-auto">
          <div className="rounded-[3px] bg-[#FFFFFF] border border-[#E2E0DE] p-2.5 text-[8.5px] text-[#025450] leading-tight flex justify-between gap-1">
            <span>New CJ announcement banner — light variant</span>
            <span className="opacity-60">×</span>
          </div>
          <div className="rounded-[3px] bg-[#025450] p-2.5 text-[8.5px] text-[#FFFFFF] leading-tight flex justify-between gap-1">
            <span>New CJ announcement banner — dark variant</span>
            <span className="opacity-70">×</span>
          </div>
          <div className="rounded-[3px] bg-[#025450] p-2.5 text-[8.5px] text-[#FFFFFF] leading-tight flex justify-between gap-1">
            <span>Compact alert bar — dark contrast state</span>
            <span className="opacity-70">×</span>
          </div>
          <div className="rounded-[3px] bg-[#FFFFFF] border border-[#E2E0DE] p-2.5 text-[8.5px] text-[#025450] leading-tight flex justify-between gap-1">
            <span>Compact alert bar — light contrast state</span>
            <span className="opacity-60">×</span>
          </div>
        </div>
        <div className="text-center font-mono text-[10px] font-medium text-[#025450]">
          Notification Popup · 4 Contrast Variants
        </div>
      </div>
    </div>
  );
}
