"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/lib/i18n";

type ScrollState = "top" | "scrolled";
type MegaMenuKey = "platform" | "solutions" | "partnership" | "resources";

interface NavItemCard {
  title: string;
  desc: string;
}

const MEGA_MENU_DATA: Record<
  MegaMenuKey,
  {
    label: string;
    offsetLeft: string;
    cards: NavItemCard[];
  }
> = {
  platform: {
    label: "Platform",
    offsetLeft: "18%",
    cards: [
      {
        title: "Our Approach and Tech Innovations",
        desc: "Our futureproof platform adapts to leverage new opportunities in the industry.",
      },
      {
        title: "Integration Partners & Tools",
        desc: "We unlock continuing innovation by partnering with leaders in tech and data.",
      },
      {
        title: "App Marketplace",
        desc: "Flexible, plug-and-play technology solutions for each stage of the lifecycle.",
      },
      {
        title: "Tracking & Attribution",
        desc: "Cookieless, server-side measurement built for enterprise reliability.",
      },
    ],
  },
  solutions: {
    label: "Solutions",
    offsetLeft: "27%",
    cards: [
      {
        title: "CJ Affiliate",
        desc: "Grow one connection at a time, at scale.",
      },
      {
        title: "CJ Influence",
        desc: "Make your message count for more.",
      },
      {
        title: "CJ Leads",
        desc: "Find and reach your missing markets.",
      },
      {
        title: "CJ Marketplaces",
        desc: "Amplify your Amazon success, your way.",
      },
    ],
  },
  partnership: {
    label: "Partnership",
    offsetLeft: "35%",
    cards: [
      {
        title: "Advertiser",
        desc: "Achieve sustained growth and reach your target audience.",
      },
      {
        title: "Publisher",
        desc: "Connect with the brands you know and love all in one place.",
      },
      {
        title: "Agency",
        desc: "Working hand in hand to help drive client growth, advocacy, and retention.",
      },
      {
        title: "Influencer",
        desc: "Earn seamlessly while promoting the products and services you enjoy.",
      },
    ],
  },
  resources: {
    label: "Resources",
    offsetLeft: "43%",
    cards: [
      {
        title: "Case Studies",
        desc: "Brand success with our powerful solutions.",
      },
      {
        title: "What is Affiliate?",
        desc: "Industry insights from decades of leadership.",
      },
      {
        title: "Blog",
        desc: "Trends and best practices in affiliate and performance marketing.",
      },
      {
        title: "Events & CJU",
        desc: "Our annual client conference and industry gatherings.",
      },
    ],
  },
};

export function CjNavPrototype() {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const shouldReduceMotion = useReducedMotion();

  const [scrollState, setScrollState] = useState<ScrollState>("top");
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey | null>("platform");
  const [selectedRoute, setSelectedRoute] = useState<string>("Platform → Our Approach and Tech Innovations");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentMenu = activeMenu ? MEGA_MENU_DATA[activeMenu] : null;

  return (
    <div className="w-full rounded-[4px] border border-[var(--line)] bg-[var(--bg-2)] p-4 sm:p-8 space-y-5 overflow-hidden">
      {/* Portfolio Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--ink-2)]">
          <img
            src="/images/work/cj-navigation-redesign/cj-logo-desktop.svg"
            width={20}
            height={20}
            alt="CJ"
            className="shrink-0"
          />
          <span>
            {isEs
              ? "CJ.COM · PROTOTIPO DESKTOP INTERACTIVO"
              : "CJ.COM · DESKTOP INTERACTIVE PROTOTYPE"}
          </span>
        </div>

        <div
          role="group"
          aria-label={isEs ? "Estado de scroll" : "Scroll state"}
          className="inline-flex rounded-pill border border-[var(--line)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
        >
          <button
            type="button"
            aria-pressed={scrollState === "top"}
            onClick={() => setScrollState("top")}
            className={`px-3 py-1 rounded-pill transition-colors cursor-pointer ${
              scrollState === "top"
                ? "bg-[var(--ink)] text-[var(--bg)]"
                : "text-[var(--ink-2)] hover:text-[var(--ink)]"
            }`}
          >
            Top (#DBF1FA)
          </button>
          <button
            type="button"
            aria-pressed={scrollState === "scrolled"}
            onClick={() => setScrollState("scrolled")}
            className={`px-3 py-1 rounded-pill transition-colors cursor-pointer ${
              scrollState === "scrolled"
                ? "bg-[var(--ink)] text-[var(--bg)]"
                : "text-[var(--ink-2)] hover:text-[var(--ink)]"
            }`}
          >
            Sticky (#F4F2EF)
          </button>
        </div>
      </div>

      {/* Desktop Stage (hidden on <640px where 720px bar clips) */}
      <div
        style={{ fontFamily: "'Aeonik', sans-serif" }}
        className="hidden sm:block rounded-[4px] border border-[#E2E0DE] bg-[#FFFFFF] overflow-x-auto shadow-sm"
      >
          <div className="min-w-[720px] min-h-[380px] flex flex-col justify-between relative">
            {/* Single hover wrapper covering header + dropdown with zero hover-gap */}
            <div onMouseLeave={() => setActiveMenu(null)}>
              <header
                className={`transition-all duration-200 ${
                  scrollState === "scrolled"
                    ? "bg-[#F4F2EF]/95 backdrop-blur-md border-b border-[#EDEDEC] shadow-sm"
                    : "bg-[#DBF1FA] border-b border-[#025450]/10"
                }`}
              >
                {/* Tier 1 Utility Bar (23px, collapses on scroll) */}
                <div
                  className={`overflow-hidden transition-all duration-200 px-8 flex items-center justify-end gap-6 text-[12px] font-light text-[#025450] ${
                    scrollState === "scrolled"
                      ? "max-h-0 opacity-0 py-0"
                      : "max-h-8 pt-2 pb-0.5 opacity-100"
                  }`}
                >
                  <span className="opacity-70 font-mono text-[10px]">EN · US</span>
                  <button
                    type="button"
                    onClick={() => setSelectedRoute("Utility → Careers")}
                    className="hover:text-[#6D9593] cursor-pointer"
                  >
                    Careers
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRoute("Utility → Contact Us")}
                    className="hover:text-[#6D9593] cursor-pointer"
                  >
                    Contact Us
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRoute("Utility → Login")}
                    className="text-[#025450] font-medium underline cursor-pointer"
                  >
                    Login
                  </button>
                </div>

                {/* Tier 2 Main Nav (75px) */}
                <div
                  className={`px-8 flex items-center justify-between gap-4 transition-all duration-200 ${
                    scrollState === "scrolled" ? "h-14" : "h-[75px]"
                  }`}
                >
                  <img
                    src="/images/work/cj-navigation-redesign/cj-logo-desktop.svg"
                    width={46}
                    height={46}
                    alt="CJ Logo"
                    className="shrink-0"
                  />

                  <nav className="flex items-center gap-8" aria-label="CJ Navigation Prototype">
                    {(["platform", "solutions", "partnership", "resources"] as MegaMenuKey[]).map(
                      (key) => {
                        const isActive = activeMenu === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            aria-expanded={isActive}
                            aria-haspopup="true"
                            aria-controls="cj-megamenu-panel"
                            onMouseEnter={() => setActiveMenu(key)}
                            onFocus={() => setActiveMenu(key)}
                            onClick={() => {
                              setActiveMenu(key);
                              setSelectedRoute(`Pillar → ${MEGA_MENU_DATA[key].label}`);
                            }}
                            className="relative py-2 text-[15px] font-medium text-[#025450] hover:text-[#6D9593] transition-colors cursor-pointer"
                          >
                            {MEGA_MENU_DATA[key].label}
                            {isActive && (
                              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#42BFB6]" />
                            )}
                          </button>
                        );
                      }
                    )}
                    <button
                      type="button"
                      onMouseEnter={() => setActiveMenu(null)}
                      onClick={() => {
                        setActiveMenu(null);
                        setSelectedRoute("Direct Route → About Us");
                      }}
                      className="py-2 text-[15px] font-medium text-[#025450] hover:text-[#6D9593] transition-colors cursor-pointer"
                    >
                      About Us
                    </button>
                  </nav>

                  <button
                    type="button"
                    onClick={() => setSelectedRoute("Primary CTA → SIGN UP")}
                    className="bg-[#42BFB6] hover:bg-[#37A39C] text-[#FFFFFF] rounded-pill w-[120px] h-[34px] text-[10px] font-bold tracking-[0.08em] uppercase transition-colors cursor-pointer shrink-0"
                  >
                    SIGN UP
                  </button>
                </div>
              </header>

              {/* Floating 2-Column Modular Mega-Menu (150ms ease-in-out slide-up + fade like cj.com) */}
              <div className="relative px-8 pt-0 pb-12">
                <AnimatePresence mode="wait">
                  {currentMenu && (
                    <motion.div
                      id="cj-megamenu-panel"
                      key={activeMenu}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                      transition={{ duration: 0.15, ease: "easeInOut" }}
                      style={{ marginLeft: currentMenu.offsetLeft }}
                      className="max-w-[498px] rounded-b-[5px] bg-[#F9F7F4]/95 border border-t-0 border-[#E2E0DE] shadow-[-5px_5px_10px_rgba(0,0,0,0.1)] p-4"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        {currentMenu.cards.map((card, idx) => (
                          <button
                            key={card.title}
                            type="button"
                            onClick={() => setSelectedRoute(`${currentMenu.label} → ${card.title}`)}
                            className={`text-left rounded-[5px] p-2.5 space-y-1 transition-colors cursor-pointer ${
                              selectedRoute.endsWith(card.title) ||
                              (idx === 0 && !selectedRoute.includes("→"))
                                ? "bg-[#E2E0DE]/75 hover:bg-[#E2E0DE]"
                                : "hover:bg-[#E2E0DE]/50"
                            }`}
                          >
                            <div className="text-[15px] font-medium text-[#025450] leading-snug">
                              {card.title}
                            </div>
                            <div className="text-[10.5px] font-light text-[#025450]/85 leading-snug">
                              {card.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="px-8 py-3 border-t border-[#F4F2EF] flex items-center justify-between text-[11px] font-mono text-[#025450]/75">
              <span>
                {isEs
                  ? "Pasa el cursor sobre los títulos para desplegar cada menú."
                  : "Hover over nav titles above to deploy each 2-column dropdown."}
              </span>
              <span className="px-2.5 py-0.5 rounded-pill bg-[#025450] text-[#FFFFFF]">
                {selectedRoute}
              </span>
            </div>
          </div>
        </div>

      {/* Mobile-Adapted Tap-Friendly Prototype Stage (<640px, zero horizontal clipping) */}
      <div
        style={{ fontFamily: "'Aeonik', sans-serif" }}
        className="sm:hidden space-y-3"
      >
        {/* Tap Pillar Selector */}
        <div className="flex flex-wrap gap-1.5">
          {(["platform", "solutions", "partnership", "resources"] as MegaMenuKey[]).map((key) => {
            const isActive = activeMenu === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveMenu(key);
                  setSelectedRoute(`Pillar → ${MEGA_MENU_DATA[key].label}`);
                }}
                className={`px-3 py-1.5 rounded-pill text-xs font-medium border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#025450] text-[#FFFFFF] border-[#025450]"
                    : "bg-[#FFFFFF] text-[#025450] border-[#E2E0DE]"
                }`}
              >
                {MEGA_MENU_DATA[key].label}
              </button>
            );
          })}
        </div>

        {/* Adapted Header + Readable Cards */}
        <div className="rounded-[4px] border border-[#E2E0DE] bg-[#FFFFFF] overflow-hidden shadow-sm">
          <div
            className={`transition-colors duration-200 ${
              scrollState === "scrolled"
                ? "bg-[#F4F2EF]/95 border-b border-[#EDEDEC]"
                : "bg-[#DBF1FA] border-b border-[#025450]/10"
            }`}
          >
            {scrollState === "top" && (
              <div className="px-3.5 py-1 border-b border-[#025450]/10 flex items-center justify-end gap-3 text-[10px] text-[#025450]">
                <span>Careers</span>
                <span>Contact</span>
                <span className="underline font-medium">Login</span>
              </div>
            )}
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
              <img
                src="/images/work/cj-navigation-redesign/cj-logo-desktop.svg"
                width={30}
                height={30}
                alt="CJ Logo"
              />
              <span className="text-xs font-medium text-[#025450] border-b-2 border-[#42BFB6] pb-0.5">
                {currentMenu ? currentMenu.label : "Platform"}
              </span>
              <button
                type="button"
                onClick={() => setSelectedRoute("Primary CTA → SIGN UP")}
                className="bg-[#42BFB6] text-[#FFFFFF] rounded-pill px-3.5 py-1.5 text-[9px] font-bold tracking-[0.08em] uppercase cursor-pointer"
              >
                SIGN UP
              </button>
            </div>
          </div>

          {currentMenu && (
            <div className="p-3 bg-[#F9F7F4] space-y-2">
              {currentMenu.cards.map((card, idx) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setSelectedRoute(`${currentMenu.label} → ${card.title}`)}
                  className={`w-full text-left rounded-[5px] p-2.5 transition-colors cursor-pointer ${
                    selectedRoute.endsWith(card.title) ||
                    (idx === 0 && !selectedRoute.includes("→"))
                      ? "bg-[#E2E0DE]/75"
                      : "bg-[#FFFFFF]/70 hover:bg-[#E2E0DE]/50"
                  }`}
                >
                  <div className="text-[13px] font-medium text-[#025450] leading-snug">
                    {card.title}
                  </div>
                  <div className="text-[10.5px] font-light text-[#025450]/85 leading-snug mt-0.5">
                    {card.desc}
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="px-3.5 py-2.5 border-t border-[#F4F2EF] flex justify-center">
            <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-pill bg-[#025450] text-[#FFFFFF] text-center">
              {selectedRoute}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
