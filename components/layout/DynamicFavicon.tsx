"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export type FaviconSpec = {
  label: string;
  accent: string;
};

const ROUTE_SPECS: Record<string, FaviconSpec> = {
  "/work/cj-design-system": { label: "01", accent: "#2563EB" },
  "/work/mnac-information-architecture": { label: "02", accent: "#D97706" },
  "/work/quadra-fintech-research": { label: "03", accent: "#1F9D55" },
  "/work/cj-navigation-redesign": { label: "04", accent: "#0F766E" },
  "/work/torre-remote-hiring": { label: "05", accent: "#4F1CE8" },
};

const DEFAULT_SPEC: FaviconSpec = {
  label: "IS",
  accent: "#FF4D1A",
};

export function getFaviconSpec(pathname: string | null | undefined): FaviconSpec {
  const normalized = pathname?.replace(/\/+$/, "") || "/";
  return ROUTE_SPECS[normalized] ?? DEFAULT_SPEC;
}

function renderFaviconDataUrl({ label, accent }: FaviconSpec): string | null {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Dark squircle (#111315) with subtle border (#2B2E33)
  const pad = 2;
  const w = size - pad * 2;
  const r = 16;

  ctx.beginPath();
  ctx.roundRect(pad, pad, w, w, r);
  ctx.fillStyle = "#111315";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#2B2E33";
  ctx.stroke();

  // Centered label ("IS" or "01"–"05") in Chalk (#F4F5F2)
  ctx.fillStyle = "#F4F5F2";
  ctx.font =
    label === "IS"
      ? '700 24px ui-sans-serif, system-ui, -apple-system, "Geist", sans-serif'
      : '700 23px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, size / 2 - 1, size / 2 + 2);

  // Top-right contextual status dot with #111315 cutout ring
  const cx = 48;
  const cy = 16;

  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fillStyle = "#111315";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  return canvas.toDataURL("image/png");
}

/**
 * Updates the browser tab favicon dynamically based on the active route.
 */
export function DynamicFavicon() {
  const pathname = usePathname();

  useEffect(() => {
    const spec = getFaviconSpec(pathname);
    const dataUrl = renderFaviconDataUrl(spec);
    if (!dataUrl) return;

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/png";
    link.href = dataUrl;
  }, [pathname]);

  return null;
}
