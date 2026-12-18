"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseVideo } from "@/lib/projects";

function PhoneVideoCard({ video }: { video: CaseVideo }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: "320px 0px" },
    );

    loadObserver.observe(el);
    return () => loadObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid || typeof IntersectionObserver === "undefined") return;

    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!pausedByUser) {
              vid.play().catch(() => {});
            }
          } else {
            vid.pause();
          }
        }
      },
      { threshold: 0.2 },
    );

    playObserver.observe(el);
    return () => playObserver.disconnect();
  }, [shouldLoad, pausedByUser]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setPausedByUser(false);
      vid.play().catch(() => {});
    } else {
      setPausedByUser(true);
      vid.pause();
    }
  };

  return (
    <figure ref={containerRef} className="flex flex-col gap-2.5">
      <div className="w-full rounded-[16px] border border-[var(--line)] bg-[var(--bg-2)] px-7 py-6 flex items-center justify-center">
        {/* Minimalist iPhone Frame (9:19.5 — 780x1688) */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`${pausedByUser ? "Play" : "Pause"} ${video.caption}`}
          className="group relative w-full max-w-[212px] aspect-[780/1688] rounded-[30px] bg-[#111315] p-[6px] border-2 border-[#2C3137] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--signal)]"
        >
          <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-[#16191D]">
            {shouldLoad && (
              <video
                ref={videoRef}
                src={video.src}
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover block"
              />
            )}

            {pausedByUser && (
              <span className="absolute right-2.5 bottom-2.5 inline-grid place-items-center w-7 h-7 rounded-full bg-[#111315]/85 border border-white/15 font-mono text-[10px] text-white">
                ▶
              </span>
            )}
          </div>
        </button>
      </div>

      <figcaption className="font-mono text-[11px] text-[var(--ink-3)] leading-snug">
        {video.caption}
      </figcaption>
    </figure>
  );
}

export function PhoneVideoGrid({ videos }: { videos: CaseVideo[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {videos.map((v) => (
        <PhoneVideoCard key={v.src} video={v} />
      ))}
    </div>
  );
}
