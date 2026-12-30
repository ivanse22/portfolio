"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type AccordionKey = "platform" | "solutions" | "partnership" | "resources";

interface DrawerCard {
  title: string;
  desc: string;
}

const DRAWER_DATA: Record<AccordionKey, { label: string; cards: DrawerCard[] }> = {
  platform: {
    label: "Platform",
    cards: [
      {
        title: "Our Approach and Tech Innovations",
        desc: "CJ's platform designed to adapt and grow, just like our industry.",
      },
      {
        title: "Integration Partners & Tools",
        desc: "We've partnered with leading technology & data partners for each stage.",
      },
      {
        title: "App Marketplace",
        desc: "Flexible, plug-and-play technology solutions for each stage of the lifecycle.",
      },
    ],
  },
  solutions: {
    label: "Solutions",
    cards: [
      { title: "CJ Affiliate", desc: "Grow one connection at a time, at scale." },
      { title: "CJ Influence", desc: "Make your message count for more." },
      { title: "CJ Leads", desc: "Find and reach your missing markets." },
      { title: "CJ Marketplaces", desc: "Amplify your Amazon success, your way." },
    ],
  },
  partnership: {
    label: "Partnership",
    cards: [
      { title: "Advertiser", desc: "Achieve sustained growth and reach your target audience." },
      { title: "Publisher", desc: "Connect with the brands you know and love all in one place." },
      { title: "Agency", desc: "Working hand in hand to drive client growth and retention." },
      { title: "Influencer", desc: "Earn seamlessly while promoting products you enjoy." },
    ],
  },
  resources: {
    label: "Resources",
    cards: [
      { title: "Case Studies", desc: "Brand success with our powerful solutions." },
      { title: "What is Affiliate?", desc: "Industry insights from decades of leadership." },
      { title: "Blog & Events", desc: "Trends, best practices, and CJU gatherings." },
    ],
  },
};

type ChoreoStep = {
  open: boolean;
  active: AccordionKey | null;
  cursor: { x: string; y: number; visible: boolean };
};

const SEQUENCE: ChoreoStep[] = [
  { open: true, active: "platform", cursor: { x: "82%", y: 174, visible: true } },
  { open: true, active: "solutions", cursor: { x: "82%", y: 228, visible: true } },
  { open: true, active: "partnership", cursor: { x: "82%", y: 282, visible: true } },
  { open: true, active: "resources", cursor: { x: "82%", y: 336, visible: true } },
  { open: false, active: null, cursor: { x: "90%", y: 34, visible: true } },
  { open: true, active: null, cursor: { x: "90%", y: 34, visible: false } },
];

export function CjNavMobileAutoplay() {
  const shouldReduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);
  const [manualOpen, setManualOpen] = useState(true);
  const [manualActive, setManualActive] = useState<AccordionKey | null>("platform");

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % SEQUENCE.length);
    }, 2100);
    return () => clearInterval(timer);
  }, [isPlaying, shouldReduceMotion]);

  const current = SEQUENCE[stepIdx];
  const drawerOpen = isPlaying && !shouldReduceMotion ? current.open : manualOpen;
  const activeKey = isPlaying && !shouldReduceMotion ? current.active : manualActive;
  const cursor = isPlaying && !shouldReduceMotion ? current.cursor : { x: "82%", y: 174, visible: false };

  const handleToggleDrawer = () => {
    setIsPlaying(false);
    setManualOpen((o) => !o);
  };

  const handleSelectAccordion = (key: AccordionKey) => {
    setIsPlaying(false);
    setManualOpen(true);
    setManualActive((prev) => (prev === key ? null : key));
  };

  return (
    <div
      style={{ fontFamily: "'Aeonik', sans-serif" }}
      className="w-full h-full rounded-[4px] border border-[var(--line)] bg-[#025450] p-6 sm:p-8 flex flex-col items-center justify-between gap-5 relative overflow-hidden"
    >
      {/* Subtle Auto/Pause Control (right-aligned, no top-left label) */}
      <div className="w-full flex items-center justify-end font-mono text-[10px]">
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className="px-2.5 py-0.5 rounded-pill border border-[#FFFFFF]/25 text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer"
        >
          {isPlaying && !shouldReduceMotion ? "AUTO · PAUSE" : "PAUSED · PLAY"}
        </button>
      </div>

      {/* iPhone Hardware Mockup Frame (locked 390:844 iPhone proportions with tall cj.com row spacing) */}
      <div className="w-full max-w-[292px] rounded-[40px] bg-[#141716] p-[10px] ring-1 ring-[#FFFFFF]/20 shadow-[0_24px_54px_rgba(0,0,0,0.45)]">
        <div className="w-full aspect-[390/844] rounded-[31px] overflow-hidden bg-[#025450] text-[#FFFFFF] relative flex flex-col justify-between">
          <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {/* iOS Status Bar + Dynamic Island */}
            <div className="px-5 pt-2.5 pb-1 flex items-center justify-between bg-[#025450]">
              <span className="text-[10px] font-semibold tracking-tight text-[#FFFFFF]/90">9:41</span>
              <div className="w-[72px] h-[17px] rounded-full bg-[#090B0A]" aria-hidden="true" />
              <div className="flex items-center gap-1 text-[9px] text-[#FFFFFF]/85 font-mono">
                <span>5G</span>
                <span className="inline-block w-3.5 h-2 rounded-[2px] border border-[#FFFFFF]/60 relative">
                  <span className="absolute inset-[1.5px] right-[3px] bg-[#FFFFFF]/90 rounded-[1px]" />
                </span>
              </div>
            </div>

          {/* Touch Cursor Indicator */}
          {cursor.visible && !shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ left: cursor.x, top: cursor.y, scale: [1, 0.85, 1] }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 border-[#FFFFFF]/80 bg-[#025450]/45 shadow-md"
            />
          )}

        {/* Top Bar (generous 58px) */}
        <div className="px-4 h-[58px] flex items-center justify-between border-b border-[#3F7C78]">
          <img
            src="/images/work/cj-navigation-redesign/cj-logo-mobile.svg"
            width={32}
            height={32}
            alt="CJ Logo"
            className="shrink-0"
          />
          <button
            type="button"
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? "Close drawer" : "Open drawer"}
            onClick={handleToggleDrawer}
            className="relative w-8 h-8 flex items-center justify-center rounded-[4px] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer"
          >
            <span className="relative block w-5 h-4">
              <motion.span
                animate={drawerOpen ? { top: "7px", rotate: 45 } : { top: "1px", rotate: 0 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: "easeInOut" }}
                className="absolute left-0 right-0 h-[2px] bg-[#FFFFFF] rounded-full block origin-center"
              />
              <motion.span
                animate={drawerOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.15 }}
                className="absolute left-0 right-0 top-[7px] h-[2px] bg-[#FFFFFF] rounded-full block"
              />
              <motion.span
                animate={drawerOpen ? { top: "7px", rotate: -45 } : { top: "13px", rotate: 0 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: "easeInOut" }}
                className="absolute left-0 right-0 h-[2px] bg-[#FFFFFF] rounded-full block origin-center"
              />
            </span>
          </button>
        </div>

        {/* Collapsing Drawer (350ms ease) */}
        <AnimatePresence initial={false}>
          {drawerOpen ? (
            <motion.div
              key="drawer-open"
              initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              {/* Login + SIGN UP (generous py-5 matching Figma 84px) */}
              <div className="px-4 py-[18px] flex items-center justify-between border-b border-[#3F7C78]">
                <span className="text-[14px] font-medium text-[#FFFFFF] underline">Login</span>
                <span className="px-4 py-1.5 rounded-pill bg-[#FFFFFF] text-[#025450] text-[11px] font-bold tracking-[0.08em] uppercase">
                  SIGN UP
                </span>
              </div>

              {/* Accordions + About Us + Blog (generous py-[18px] matching Figma 84px/90px rows) */}
              <div className="divide-y divide-[#3F7C78]">
                {(["platform", "solutions", "partnership", "resources"] as AccordionKey[]).map(
                  (key) => {
                    const item = DRAWER_DATA[key];
                    const isOpen = activeKey === key;
                    return (
                      <div key={key}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => handleSelectAccordion(key)}
                          className="w-full px-4 py-[18px] flex items-center justify-between text-[14px] font-medium text-[#FFFFFF] cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <motion.span
                            animate={{ rotate: isOpen ? -45 : 135 }}
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { duration: 0.1, ease: "easeInOut" }
                            }
                            className="inline-block w-2 h-2 border-t-2 border-r-2 border-[#FFFFFF] mr-1"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                              transition={{ duration: 0.18, ease: "easeInOut" }}
                              className="overflow-hidden bg-[#F9F7F4]/95 divide-y divide-black/10"
                            >
                              {item.cards.slice(0, 3).map((c, idx) => (
                                <motion.div
                                  key={c.title}
                                  initial={shouldReduceMotion ? false : { opacity: 0, y: 3 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.14,
                                    delay: shouldReduceMotion ? 0 : idx * 0.03,
                                  }}
                                  className={`px-5 py-3 ${idx === 0 ? "bg-[#E2E0DE]/60" : ""}`}
                                >
                                  <div className="text-[12.5px] font-medium text-[#025450] leading-snug">
                                    {c.title}
                                  </div>
                                  <div className="text-[9.5px] font-light text-[#025450]/85 leading-snug mt-0.5">
                                    {c.desc}
                                  </div>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }
                )}
                <div className="px-4 py-[18px] text-[14px] font-medium text-[#FFFFFF]">About Us</div>
                <div className="px-4 py-[18px] text-[14px] font-medium text-[#FFFFFF]">Blog</div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="drawer-closed"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="py-12 px-4 text-center text-xs text-[#FFFFFF]/75"
            >
              Tap ☰ to expand drawer
            </motion.div>
          )}
        </AnimatePresence>
          </div>

          {/* iOS Home Indicator pinned to bottom of 390:844 screen */}
          <div className="py-2.5 flex justify-center bg-[#025450] shrink-0">
            <div className="w-[88px] h-[3.5px] rounded-full bg-[#FFFFFF]/35" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="w-full text-center font-mono text-[10px] text-[#FFFFFF]/70">
        {activeKey ? `Active → ${DRAWER_DATA[activeKey].label}` : drawerOpen ? "Drawer Open" : "Drawer Collapsed"}
      </div>
    </div>
  );
}
