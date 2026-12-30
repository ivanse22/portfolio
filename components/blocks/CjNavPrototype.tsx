"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/lib/i18n";

type ViewportMode = "desktop" | "mobile";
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

  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [scrollState, setScrollState] = useState<ScrollState>("top");
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey | null>("platform");
  const [mobileOpen, setMobileOpen] = useState<boolean>(true);
  const [selectedRoute, setSelectedRoute] = useState<string>("Platform → Our Approach and Tech Innovations");

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setViewport("mobile");
    }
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
              ? "CJ.COM · PROTOTIPO INTERACTIVO"
              : "CJ.COM · INTERACTIVE PROTOTYPE"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={isEs ? "Selector de dispositivo" : "Viewport switcher"}
            className="inline-flex rounded-pill border border-[var(--line)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              aria-pressed={viewport === "desktop"}
              onClick={() => setViewport("desktop")}
              className={`px-3 py-1 rounded-pill transition-colors cursor-pointer ${
                viewport === "desktop"
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--ink-2)] hover:text-[var(--ink)]"
              }`}
            >
              Desktop
            </button>
            <button
              type="button"
              aria-pressed={viewport === "mobile"}
              onClick={() => setViewport("mobile")}
              className={`px-3 py-1 rounded-pill transition-colors cursor-pointer ${
                viewport === "mobile"
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--ink-2)] hover:text-[var(--ink)]"
              }`}
            >
              Mobile 375px
            </button>
          </div>

          {viewport === "desktop" && (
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
          )}
        </div>
      </div>

      {/* Stage (using real Aeonik typography) */}
      {viewport === "desktop" ? (
        <div
          style={{ fontFamily: "'Aeonik', sans-serif" }}
          className="rounded-[4px] border border-[#E2E0DE] bg-[#FFFFFF] overflow-x-auto shadow-sm"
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
      ) : (
        /* Mobile 375px Stage matching cj.com 3-bar hamburger -> X + 350ms drawer + 150ms accordion + 100ms chevron */
        <div
          style={{ fontFamily: "'Aeonik', sans-serif" }}
          className="rounded-[4px] border border-[#E2E0DE] bg-[#FFFFFF] py-6 px-4 flex flex-col items-center gap-4"
        >
          <div className="max-w-[375px] w-full rounded-[12px] overflow-hidden border border-[#3F7C78] bg-[#025450] text-[#FFFFFF] shadow-xl">
            {/* Top Bar with animated 3-bar Hamburger -> X (.cmn-toggle-switch__htx) */}
            <div className="px-4 py-3.5 flex items-center justify-between border-b border-[#3F7C78]">
              <img
                src="/images/work/cj-navigation-redesign/cj-logo-mobile.svg"
                width={38}
                height={38}
                alt="CJ Logo"
                className="shrink-0"
              />
              <button
                type="button"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close navigation drawer" : "Open navigation drawer"}
                onClick={() => setMobileOpen((o) => !o)}
                className="relative w-10 h-10 flex items-center justify-center rounded-[4px] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer"
              >
                <span className="relative block w-6 h-5">
                  <motion.span
                    animate={
                      mobileOpen
                        ? { top: "9px", rotate: 45 }
                        : { top: "2px", rotate: 0 }
                    }
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: "easeInOut" }}
                    className="absolute left-0 right-0 h-[2.5px] bg-[#FFFFFF] rounded-full block origin-center"
                  />
                  <motion.span
                    animate={mobileOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.15 }}
                    className="absolute left-0 right-0 top-[9px] h-[2.5px] bg-[#FFFFFF] rounded-full block"
                  />
                  <motion.span
                    animate={
                      mobileOpen
                        ? { top: "9px", rotate: -45 }
                        : { top: "16px", rotate: 0 }
                    }
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: "easeInOut" }}
                    className="absolute left-0 right-0 h-[2.5px] bg-[#FFFFFF] rounded-full block origin-center"
                  />
                </span>
              </button>
            </div>

            {/* Collapsing / Expanding Mobile Drawer (350ms ease) */}
            <AnimatePresence initial={false}>
              {mobileOpen ? (
                <motion.div
                  key="mobile-drawer"
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden text-[#FFFFFF]"
                >
                  <div className="px-4 py-5 flex items-center justify-between border-b border-[#3F7C78]">
                    <button
                      type="button"
                      onClick={() => setSelectedRoute("Mobile → Login")}
                      className="text-[17px] font-medium text-[#FFFFFF] underline cursor-pointer"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRoute("Mobile → SIGN UP")}
                      className="w-[110px] h-[34px] rounded-pill bg-[#FFFFFF] text-[#025450] text-[13px] font-bold tracking-[0.08em] uppercase hover:bg-[#F4F2EF] cursor-pointer"
                    >
                      SIGN UP
                    </button>
                  </div>

                  <div className="divide-y divide-[#3F7C78]">
                    {(["platform", "solutions", "partnership", "resources"] as MegaMenuKey[]).map(
                      (key) => {
                        const item = MEGA_MENU_DATA[key];
                        const isOpen = activeMenu === key;
                        return (
                          <div key={key}>
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={`cj-mobile-panel-${key}`}
                              onClick={() => setActiveMenu(isOpen ? null : key)}
                              className="w-full px-4 py-4 flex items-center justify-between text-[17px] font-medium text-[#FFFFFF] cursor-pointer"
                            >
                              <span>{item.label}</span>
                              {/* Rotating CSS Chevron (100ms ease-in-out like cj.com) */}
                              <motion.span
                                animate={{ rotate: isOpen ? -45 : 135 }}
                                transition={
                                  shouldReduceMotion
                                    ? { duration: 0 }
                                    : { duration: 0.1, ease: "easeInOut" }
                                }
                                className="inline-block w-2.5 h-2.5 border-t-2 border-r-2 border-[#FFFFFF] mr-1"
                              />
                            </button>

                            {/* Smooth Accordion Sub-items (150ms ease-in-out) */}
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  id={`cj-mobile-panel-${key}`}
                                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                                  transition={{ duration: 0.18, ease: "easeInOut" }}
                                  className="overflow-hidden bg-[#F9F7F4]/95 divide-y divide-black/10"
                                >
                                  {item.cards.map((c, idx) => (
                                    <motion.button
                                      key={c.title}
                                      type="button"
                                      initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{
                                        duration: 0.15,
                                        delay: shouldReduceMotion ? 0 : idx * 0.03,
                                      }}
                                      onClick={() => setSelectedRoute(`Mobile → ${c.title}`)}
                                      className={`w-full text-left px-[26px] py-[14px] transition-colors cursor-pointer ${
                                        selectedRoute.endsWith(c.title)
                                          ? "bg-[#E2E0DE]/75 hover:bg-[#E2E0DE]"
                                          : "hover:bg-black/5"
                                      }`}
                                    >
                                      <div className="text-[15px] font-medium text-[#025450]">
                                        {c.title}
                                      </div>
                                      <div className="text-[11px] font-light text-[#025450]/85 leading-snug mt-0.5">
                                        {c.desc}
                                      </div>
                                    </motion.button>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      }
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedRoute("Mobile → About Us")}
                      className="w-full px-4 py-4 text-left text-[17px] font-medium text-[#FFFFFF] cursor-pointer"
                    >
                      About Us
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="mobile-collapsed"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 text-center text-xs text-[#FFFFFF]/80"
                >
                  {isEs
                    ? "Menú cerrado. Pulsa ☰ arriba para expandir con animación."
                    : "Drawer collapsed. Tap ☰ above to expand."}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="font-mono text-[11px] px-3 py-1 rounded-pill bg-[#025450] text-[#FFFFFF]">
            {selectedRoute}
          </span>
        </div>
      )}
    </div>
  );
}
