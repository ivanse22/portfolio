"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import "./quadra-bento.css";

const COLOR_TOKENS = [
  {
    id: "volt",
    title: "Quadra Volt",
    name: "--volt",
    hex: "#B8F200",
    rgb: [184, 242, 0] as const,
    hsb: [74, 100, 95] as const,
    fg: "#0B0F14",
    border: "transparent",
  },
  {
    id: "white",
    title: "Pure White",
    name: "--surface",
    hex: "#FFFFFF",
    rgb: [255, 255, 255] as const,
    hsb: [0, 0, 100] as const,
    fg: "#0B0F14",
    border: "rgba(11, 15, 20, 0.1)",
  },
  {
    id: "pila",
    title: "PILA Amber",
    name: "--fin-reserve",
    hex: "#D97706",
    rgb: [217, 119, 6] as const,
    hsb: [32, 97, 85] as const,
    fg: "#FFFFFF",
    border: "transparent",
  },
  {
    id: "mist",
    title: "Canvas Mist",
    name: "--surf-1",
    hex: "#F2F4F7",
    rgb: [242, 244, 247] as const,
    hsb: [216, 2, 97] as const,
    fg: "#0B0F14",
    border: "rgba(11, 15, 20, 0.08)",
  },
  {
    id: "obsidian",
    title: "Obsidian",
    name: "--obsidian",
    hex: "#0B0F14",
    rgb: [11, 15, 20] as const,
    hsb: [213, 45, 8] as const,
    fg: "#FFFFFF",
    border: "transparent",
  },
] as const;

const HERO_STATES = [
  {
    balance: 3869560,
    date: "Vie 25 Dic",
    dispPct: 87,
    pilaPct: 13,
    pilaShort: "$580K",
    uvtPct: 42,
    uvtLabel: "$58M / $138M",
  },
  {
    balance: 7598582,
    date: "Mar 24 Nov",
    dispPct: 83,
    pilaPct: 17,
    pilaShort: "$1,5M",
    uvtPct: 68,
    uvtLabel: "$94M / $138M",
  },
] as const;

const CHART_SERIES = {
  gross: {
    label: "Bruto",
    delta: "+14% vs Nov",
    values: [2800000, 3200000, 3900000, 3100000, 4400000, 3600000, 4800000, 4100000, 5200000, 4600000, 4900000, 5000000],
  },
  net: {
    label: "Disp.",
    delta: "+11% libre",
    values: [2240000, 2560000, 3120000, 2480000, 3520000, 2880000, 3840000, 3280000, 4050000, 3620000, 3820000, 3869560],
  },
  obligations: {
    label: "Oblig.",
    delta: "13% PILA",
    values: [560000, 640000, 780000, 620000, 880000, 720000, 960000, 820000, 1150000, 980000, 1080000, 1130440],
  },
} as const;

const SIM_STEPS = [3, 5, 8, 12] as const;
const PILA_MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"] as const;
const AXIS_6 = ["Ene", "Mar", "May", "Jul", "Sep", "Dic"] as const;
const NAV_ITEMS = ["Inicio", "Ingresos", "Mi Año", "Cuenta"] as const;

function formatCOP(value: number) {
  return "$" + Math.round(value).toLocaleString("es-CO");
}

function useSmoothNumber(target: number, disabled: boolean, duration = 520) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    if (disabled) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }
    const from = currentRef.current;
    if (from === target) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (target - from) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, disabled, duration]);

  return display;
}

function QuadraLogo({ size = 20, color = "#0B0F14" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="68 67 164 196" fill="none" aria-hidden>
      <path d="M78 161C78 157.686 80.686 155 84 155H139C142.314 155 145 157.686 145 161V217C145 220.314 142.314 223 139 223H120C96.804 223 78 204.196 78 181V161Z" fill={color} />
      <path d="M155 83C155 79.686 157.686 77 161 77H180C203.196 77 222 95.804 222 119V139C222 142.314 219.314 145 216 145H161C157.686 145 155 142.314 155 139V83Z" fill={color} />
      <path d="M155 197C155 173.804 173.804 155 197 155L216 155C219.314 155 222 157.686 222 161L222 247C222 250.314 219.314 253 216 253L161 253C157.686 253 155 250.314 155 247L155 197Z" fill="#BDF300" />
      <path d="M78 119C78 95.804 96.804 77 120 77H139C142.314 77 145 79.686 145 83V139C145 142.314 142.314 145 139 145H84C80.686 145 78 142.314 78 139V119Z" fill={color} />
    </svg>
  );
}

function buildSmoothPath(pts: { x: number; y: number }[]) {
  if (!pts.length) return "";
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

function DockIcon({ idx, active }: { idx: number; active: boolean }) {
  if (idx === 0) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={active ? "1.8" : "1.9"} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z" />
      </svg>
    );
  }
  if (idx === 1) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <line x1="12" y1="2" x2="12" y2="22" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }
  if (idx === 2) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <line x1="6" y1="20" x2="6" y2="14" />
        <line x1="12" y1="20" x2="12" y2="8" />
        <line x1="18" y1="20" x2="18" y2="4" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5" />
    </svg>
  );
}

export function QuadraComponentBento() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedUntilRef = useRef(0);
  const prefersReduced = useReducedMotion() ?? false;
  const [inView, setInView] = useState(true);

  const [quadraTheme, setQuadraTheme] = useState<"light" | "dark">("light");
  const [heroIdx, setHeroIdx] = useState(0);
  const [hideBalances, setHideBalances] = useState(false);
  const [tokenIdx, setTokenIdx] = useState(0);
  const [chartKey, setChartKey] = useState<"gross" | "net" | "obligations">("gross");
  const [selectedMonth, setSelectedMonth] = useState(11);
  const [pilaYear, setPilaYear] = useState<2026 | 2025>(2026);
  const [simMillions, setSimMillions] = useState<number>(5);
  const [activeNavIdx, setActiveNavIdx] = useState(2);
  const [fabOpen, setFabOpen] = useState(false);

  const shouldAnimate = inView && !prefersReduced;

  const pauseAutoplay = () => {
    pausedUntilRef.current = Date.now() + 12000;
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldAnimate) return;

    let simIdx = 1;
    const tTokens = setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      setTokenIdx((i) => (i + 1) % COLOR_TOKENS.length);
    }, 2600);

    const tSimAndChart = setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      simIdx = (simIdx + 1) % SIM_STEPS.length;
      setSimMillions(SIM_STEPS[simIdx]);
      setChartKey((k) => (k === "gross" ? "net" : k === "net" ? "obligations" : "gross"));
      setSelectedMonth((m) => (m === 11 ? 8 : 11));
    }, 3800);

    const tDock = setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      setActiveNavIdx((i) => (i + 1) % NAV_ITEMS.length);
    }, 4500);

    const tMacro = setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      setHeroIdx((h) => (h === 0 ? 1 : 0));
      setPilaYear((y) => (y === 2026 ? 2025 : 2026));
    }, 5800);

    return () => {
      clearInterval(tTokens);
      clearInterval(tSimAndChart);
      clearInterval(tDock);
      clearInterval(tMacro);
    };
  }, [shouldAnimate]);

  const hero = HERO_STATES[heroIdx];
  const displayBalance = useSmoothNumber(hero.balance, prefersReduced, 600);

  const activeSeries = CHART_SERIES[chartKey];
  const activeChartVal = activeSeries.values[selectedMonth];
  const displayChartVal = useSmoothNumber(activeChartVal, prefersReduced, 460);

  const pilaTotal = pilaYear === 2026 ? 580440 : 6240000;
  const displayPila = useSmoothNumber(pilaTotal, prefersReduced, 520);

  const simDisponible = Math.round(simMillions * 1000000 * 0.7739);
  const displaySimDisp = useSmoothNumber(simDisponible, prefersReduced, 360);
  const simPct = Math.max(8, Math.min(96, Math.round(((simMillions - 2) / 13) * 100)));

  const { points, linePath, areaPath } = useMemo(() => {
    const vals = activeSeries.values;
    const max = Math.max(...vals);
    const W = 360;
    const H = 82;
    const padTop = 8;
    const padBottom = 8;
    const usableH = H - padTop - padBottom;

    const pts = vals.map((v, idx) => ({
      idx,
      x: ((idx + 0.5) / 12) * W,
      xPct: ((idx + 0.5) / 12) * 100,
      y: padTop + usableH - (v / max) * usableH,
      yPct: ((padTop + usableH - (v / max) * usableH) / H) * 100,
    }));

    const line = buildSmoothPath(pts);
    const area = `${line} L ${pts[pts.length - 1].x.toFixed(2)} ${(H - 2).toFixed(2)} L ${pts[0].x.toFixed(2)} ${(H - 2).toFixed(2)} Z`;
    return { points: pts, linePath: line, areaPath: area };
  }, [activeSeries.values]);

  const activeToken = COLOR_TOKENS[tokenIdx];
  const segIndex = chartKey === "gross" ? 0 : chartKey === "net" ? 1 : 2;

  return (
    <div
      ref={containerRef}
      className="qd-scope"
      data-quadra-theme={quadraTheme}
      data-animating={shouldAnimate ? "true" : "false"}
      aria-label="Quadra Design System v2 — Atomic Component & Token Library"
    >
      <div className="qd-board">
        {/* Editorial Spec Header + Interactive Light/Dark Mode Toggle */}
        <div className="qd-spec-bar">
          <span>QUADRA DESIGN SYSTEM · ATOMIC LIBRARY</span>
          <div className="qd-spec-right">
            <span className="qd-spec-meta">TOKENS · ATOMS · ORGANISMS</span>
            <div className="qd-theme-switch" role="group" aria-label="Tema del sistema de diseño">
              <button
                type="button"
                className={`qd-theme-btn ${quadraTheme === "light" ? "is-active" : ""}`}
                onClick={() => {
                  pauseAutoplay();
                  setQuadraTheme("light");
                }}
                aria-pressed={quadraTheme === "light"}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
                <span>Light</span>
              </button>
              <button
                type="button"
                className={`qd-theme-btn ${quadraTheme === "dark" ? "is-active" : ""}`}
                onClick={() => {
                  pauseAutoplay();
                  setQuadraTheme("dark");
                }}
                aria-pressed={quadraTheme === "dark"}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Independent Masonry Columns — Zero Stretched Interiors */}
        <div className="qd-masonry">
          {/* COLUMN 1: Typography Specimen + Trend Chart + Recent Tx + Segmented Atom */}
          <div className="qd-col">
            <article className="qd-card qd-type-card">
              <div className="qd-type-brand">
                <div className="qd-brand-lockup">
                  <QuadraLogo size={20} color={quadraTheme === "dark" ? "#FFFFFF" : "#0B0F14"} />
                  <span>quadra</span>
                </div>
                <span className="qd-eyebrow">TYPE SCALE</span>
              </div>

              <div className="qd-type-hero">
                <span className="qd-type-aa">Aa</span>
                <div className="qd-type-meta-list">
                  <strong>Inter / Display</strong>
                  <span style={{ whiteSpace: "nowrap" }}>Display 36px · -4%</span>
                  <span>Tabular figures</span>
                </div>
              </div>

              <div className="qd-type-specimen-row">
                <span>COP Tabular</span>
                <strong style={{ color: "var(--qd-ink)" }}>
                  {hideBalances ? "$••••••••" : "$3.869.560"}
                </strong>
              </div>
            </article>

            <article className="qd-card qd-trend-card">
              <div className="qd-trend-top">
                <div>
                  <span className="qd-eyebrow">MI AÑO · 2026</span>
                  <div className={`qd-trend-val ${hideBalances ? "qd-is-blurred" : ""}`}>
                    {formatCOP(displayChartVal)}
                  </div>
                </div>
                <span className="qd-delta-pill">{activeSeries.delta}</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 10.5, fontWeight: 600, color: "var(--qd-ink-3)" }}>
                  {selectedMonth === 11 ? "Dic 2026" : "Sep 2026"}
                </span>
                <div className="qd-mini-seg" role="tablist">
                  {(["gross", "net"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      role="tab"
                      aria-selected={chartKey === k}
                      className={`qd-mini-seg-btn ${chartKey === k ? "is-active" : ""}`}
                      onClick={() => {
                        pauseAutoplay();
                        setChartKey(k);
                      }}
                    >
                      {CHART_SERIES[k].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="qd-plot-wrap">
                  <svg viewBox="0 0 360 82" preserveAspectRatio="none" className="qd-svg" aria-hidden>
                    <defs>
                      <linearGradient id="qdMasonryTrendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#B8F200" stopOpacity="0.46" />
                        <stop offset="100%" stopColor="#B8F200" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="url(#qdMasonryTrendFill)" />
                    <path d={linePath} className="qd-line-path" />
                  </svg>
                  <div className="qd-dots-layer" aria-hidden>
                    {points.map((pt) => (
                      <span
                        key={pt.idx}
                        className={`qd-curve-dot ${pt.idx === selectedMonth ? "is-selected" : ""}`}
                        style={{ left: `${pt.xPct}%`, top: `${pt.yPct}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="qd-axis-6">
                  {AXIS_6.map((lbl) => (
                    <span key={lbl}>{lbl}</span>
                  ))}
                </div>
              </div>
            </article>

            {/* 1:1 TxRow Molecule */}
            <article className="qd-card qd-tx-card" aria-label="Movimiento reciente">
              <div className="qd-tx-icon" aria-hidden>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="17" y1="7" x2="7" y2="17" />
                  <polyline points="17 17 7 17 7 7" />
                </svg>
              </div>
              <div className="qd-tx-info">
                <div className="qd-tx-name">Cliente Demo</div>
                <div className="qd-tx-sub">Transferencia</div>
              </div>
              <div className="qd-tx-amt-col">
                <div className={`qd-tx-amt ${hideBalances ? "qd-is-blurred" : ""}`}>+$3.000.000</div>
                <div className={`qd-tx-disp ${hideBalances ? "qd-is-blurred" : ""}`}>Disp. $2,3M</div>
              </div>
            </article>
          </div>

          {/* COLUMN 2: Obsidian Hero + Obsidian 4x3 PILA Matrix + Simulator Slider */}
          <div className="qd-col">
            <section className="qd-obsidian qd-hero-card" aria-label="Tarjeta saldo disponible">
              <div className="qd-hero-top">
                <span className="qd-eyebrow" style={{ whiteSpace: "nowrap" }}>Lo que es tuyo hoy</span>
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    type="button"
                    className="qd-icon-circle"
                    onClick={() => {
                      pauseAutoplay();
                      setHideBalances((b) => !b);
                    }}
                    aria-label="Alternar privacidad de saldo"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                      {hideBalances && <line x1="2" y1="2" x2="22" y2="22" />}
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="qd-icon-circle"
                    onClick={() => {
                      pauseAutoplay();
                      setHeroIdx((h) => (h === 0 ? 1 : 0));
                    }}
                    aria-label="2 notificaciones"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="qd-bell-dot">2</span>
                  </button>
                </div>
              </div>

              <div className={`qd-balance ${hideBalances ? "qd-is-blurred" : ""}`}>
                {formatCOP(displayBalance)}
              </div>

              <span className="qd-status-pill">
                <span className="qd-status-dot" />
                Todo quadra · Al día
              </span>

              <div className="qd-split-bar">
                <div className="qd-split-track" aria-hidden>
                  <div style={{ flex: `${hero.dispPct} 1 0%`, background: "#B8F200", borderRadius: 9999 }} />
                  <div style={{ flex: `${hero.pilaPct} 1 0%`, background: "#FBBF24", borderRadius: 9999 }} />
                </div>
                <div className="qd-split-legend">
                  <span>
                    Disp. <strong>{hero.dispPct}%</strong>
                  </span>
                  <span>
                    PILA <strong>{hero.pilaPct}%</strong>
                  </span>
                </div>
              </div>
            </section>

            <article className="qd-obsidian qd-pila-tile" aria-label="Matriz de pagos PILA">
              <div className="qd-pila-head">
                <div style={{ minWidth: 0 }}>
                  <div className="qd-eyebrow">PILA · {pilaYear}</div>
                  <div className={`qd-pila-total ${hideBalances ? "qd-is-blurred" : ""}`}>
                    {formatCOP(displayPila)}
                  </div>
                </div>
                <div className="qd-year-mini" role="tablist">
                  {([2026, 2025] as const).map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      role="tab"
                      aria-selected={pilaYear === yr}
                      className={`qd-year-mini-btn ${pilaYear === yr ? "is-active" : ""}`}
                      onClick={() => {
                        pauseAutoplay();
                        setPilaYear(yr);
                      }}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="qd-pila-grid">
                {PILA_MONTHS.map((m, idx) => {
                  const status =
                    pilaYear === 2025 ? "paid" : idx === 11 ? "pending" : "future";
                  return (
                    <div key={m} className="qd-m-cell">
                      <div className={`qd-m-box qd-m-box--${status}`}>
                        {status === "paid" && (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                        {status === "pending" && (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="7" cy="12" r="1.8" />
                            <circle cx="12" cy="12" r="1.8" />
                            <circle cx="17" cy="12" r="1.8" />
                          </svg>
                        )}
                      </div>
                      <span className={`qd-m-lbl ${status !== "future" ? `qd-m-lbl--${status}` : ""}`}>
                        {m}
                      </span>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* 1:1 Proyectar Ingreso Slider (.d2-sim-slider) */}
            <article className="qd-card qd-sim-card" aria-label="Simulador de ingreso mensual">
              <div className="qd-sim-top">
                <span className="qd-eyebrow" style={{ whiteSpace: "nowrap" }}>PROYECTAR INGRESO</span>
                <span className="qd-sim-val">${simMillions}M / mes</span>
              </div>

              <div className="qd-sim-track">
                <div className="qd-sim-fill" style={{ width: `${simPct}%` }} />
                <div className="qd-sim-thumb" style={{ left: `${simPct}%` }} />
                <input
                  type="range"
                  min={2}
                  max={15}
                  step={1}
                  value={simMillions}
                  onChange={(e) => {
                    pauseAutoplay();
                    setSimMillions(Number(e.target.value));
                  }}
                  className="qd-sim-input"
                  aria-label="Ingreso mensual simulado en millones"
                />
              </div>

              <div className="qd-sim-foot">
                <span>Disponible estimado</span>
                <strong className={hideBalances ? "qd-is-blurred" : ""}>
                  {formatCOP(displaySimDisp)}
                </strong>
              </div>
            </article>
          </div>

          {/* COLUMN 3: LaborX Color Tokens + Privacy Toggle + CTAs + DIAN + Planilla */}
          <div className="qd-col-right">
            <div className="qd-col-right-sub">
              <article className="qd-card qd-tokens-card" aria-label="Paleta de color tokens Quadra">
                <div
                  className="qd-swatch-hero"
                  style={{
                    backgroundColor: activeToken.hex,
                    color: activeToken.fg,
                    border: `1px solid ${activeToken.border}`,
                  }}
                >
                  <div className="qd-swatch-hero-top">
                    <span className="qd-swatch-name">{activeToken.title}</span>
                    <span className="qd-swatch-var">{activeToken.name}</span>
                  </div>

                  <div className="qd-swatch-specs">
                    <div className="qd-swatch-cols">
                      <div className="qd-swatch-col">
                        <span>R &nbsp;{activeToken.rgb[0]}</span>
                        <span>G &nbsp;{activeToken.rgb[1]}</span>
                        <span>B &nbsp;{activeToken.rgb[2]}</span>
                      </div>
                      <div className="qd-swatch-col">
                        <span>H &nbsp;{activeToken.hsb[0]}</span>
                        <span>S &nbsp;{activeToken.hsb[1]}</span>
                        <span>B &nbsp;{activeToken.hsb[2]}</span>
                      </div>
                    </div>
                    <span className="qd-swatch-hex">{activeToken.hex}</span>
                  </div>
                </div>

                <div className="qd-swatch-strip" role="radiogroup" aria-label="Seleccionar token de color">
                  {COLOR_TOKENS.map((tk, idx) => (
                    <button
                      key={tk.id}
                      type="button"
                      className={`qd-swatch-chip ${idx === tokenIdx ? "is-active" : ""}`}
                      style={{
                        backgroundColor: tk.hex,
                        border: tk.border !== "transparent" ? `1px solid ${tk.border}` : "1px solid transparent",
                      }}
                      onClick={() => {
                        pauseAutoplay();
                        setTokenIdx(idx);
                      }}
                      aria-label={`${tk.title} ${tk.hex}`}
                    />
                  ))}
                </div>
              </article>

              <button
                type="button"
                className="qd-card qd-toggle-card"
                onClick={() => {
                  pauseAutoplay();
                  setHideBalances((b) => !b);
                }}
                aria-pressed={hideBalances}
              >
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--qd-ink)", textAlign: "left" }}>
                    Modo privacidad
                  </div>
                  <div style={{ fontSize: 10.5, color: "var(--qd-ink-3)", textAlign: "left" }}>
                    Ocultar saldos
                  </div>
                </div>
                <div className={`qd-switch ${hideBalances ? "on" : ""}`} aria-hidden>
                  <div className="qd-switch-thumb" />
                </div>
              </button>
            </div>

            <div className="qd-col-right-sub">
              <div className="qd-cta-atoms">
                <button
                  type="button"
                  className="qd-cta-pill is-volt"
                  onClick={() => {
                    pauseAutoplay();
                    setHeroIdx((h) => (h === 0 ? 1 : 0));
                  }}
                >
                  <span>+ Registrar pago</span>
                </button>
                <button
                  type="button"
                  className="qd-cta-pill"
                  onClick={() => {
                    pauseAutoplay();
                    setPilaYear((y) => (y === 2026 ? 2025 : 2026));
                  }}
                >
                  <span>Pagar PILA</span>
                </button>
              </div>

              <article className="qd-card qd-dian-card">
                <div className="qd-dian-head">
                  <div>
                    <span className="qd-eyebrow">TERMÓMETRO DIAN</span>
                    <div className="qd-dian-title">Tope 1.400 UVT</div>
                  </div>
                  <span className="qd-dian-pct">{hero.uvtPct}%</span>
                </div>

                <div className="qd-dian-track" aria-hidden>
                  <div
                    className="qd-dian-fill"
                    style={{ transform: `scaleX(${hero.uvtPct / 100})` }}
                  />
                </div>

                <div className="qd-dian-foot">
                  <span>Acumulado anual</span>
                  <strong style={{ color: "var(--qd-ink)" }}>{hero.uvtLabel}</strong>
                </div>
              </article>

              <div className="qd-status-banner">
                <div>
                  <div className="qd-status-banner-title">Planilla PILA al día</div>
                  <div className="qd-status-banner-sub">Salud, Pensión y ARL · Sin mora</div>
                </div>
                <span className="qd-status-banner-check" aria-hidden>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
              </div>

              {/* 1:1 3-Tab Segmented Control Atom */}
              <div className="qd-card qd-seg-atom-card">
                <div className="qd-seg-3" role="tablist" aria-label="Métrica anual">
                  <div
                    className="qd-seg-3-pill"
                    style={{ transform: `translate3d(calc(${segIndex} * (100% + 3px)), 0, 0)` }}
                    aria-hidden
                  />
                  {(["gross", "net", "obligations"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      role="tab"
                      aria-selected={chartKey === k}
                      className={`qd-seg-3-btn ${chartKey === k ? "is-active" : ""}`}
                      onClick={() => {
                        pauseAutoplay();
                        setChartKey(k);
                      }}
                    >
                      {CHART_SERIES[k].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Pocket Molecules + Floating Glass Pill Dock */}
        <div className="qd-row-bottom">
          <div className="qd-pockets-pair">
            <div className="qd-mini-pocket">
              <span
                className="qd-mini-icon"
                style={{ background: "rgba(217, 119, 6, 0.12)", color: "#d97706" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <div>
                <div className="qd-mini-lbl">PILA ({hero.pilaPct}%)</div>
                <div className={`qd-mini-val ${hideBalances ? "qd-is-blurred" : ""}`}>{hero.pilaShort}</div>
              </div>
            </div>

            <div className="qd-mini-pocket is-lime">
              <span className="qd-mini-icon qd-mini-icon-lime">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </span>
              <div>
                <div className="qd-mini-lbl is-lime">Racha activa</div>
                <div className="qd-mini-val">3 meses</div>
              </div>
            </div>
          </div>

          <div className="qd-dock-row" aria-label="Navegación inferior Quadra">
            <div className="qd-dock" role="tablist">
              <div
                className="qd-dock-pill-bg"
                style={{ transform: `translate3d(${activeNavIdx * 100}%, 0, 0)` }}
                aria-hidden
              />
              {NAV_ITEMS.map((label, idx) => {
                const isActive = idx === activeNavIdx;
                return (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`qd-dock-btn ${isActive ? "is-active" : ""}`}
                    onClick={() => {
                      pauseAutoplay();
                      setActiveNavIdx(idx);
                    }}
                  >
                    <span className="qd-dock-icon">
                      <DockIcon idx={idx} active={isActive} />
                      {idx === 1 && <span className="qd-dock-badge">1</span>}
                    </span>
                    <span className="qd-dock-label">{label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`qd-dock-fab ${fabOpen ? "is-open" : ""}`}
              onClick={() => {
                pauseAutoplay();
                setFabOpen((o) => !o);
              }}
              aria-label="Registrar nuevo movimiento"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
