import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ScrollCanvasSequence } from './ScrollCanvasSequence';

interface HeroScrollStageProps {
  onExploreClick: () => void;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * 320vh Pinned Sticky Full-Bleed 60fps WebP Canvas Hero
 * Scrubs smoothly through all 72 studio rotation frames of the carbon triathlon bicycle.
 */
export const HeroScrollStage: React.FC<HeroScrollStageProps> = ({ onExploreClick }) => {
  const trackRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    let target = 0;
    let current = 0;

    const readScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      target = clamp(-rect.top / scrollable, 0, 1);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0005) current = target;
      setP(current);
    };

    readScroll();
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
    };
  }, []);

  const act1 = 1 - smoothstep(0.22, 0.36, p);
  const act2 = smoothstep(0.32, 0.44, p) * (1 - smoothstep(0.68, 0.78, p));
  const act3 = smoothstep(0.72, 0.84, p);
  const rotDeg = Math.round(p * 360);

  return (
    <section ref={trackRef} id="hero" className="relative h-[320vh] bg-[#0B0C0E]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* FULL-BLEED 60FPS WEBP STUDIO CANVAS */}
        <div className="absolute inset-0">
          <ScrollCanvasSequence
            folder="/frames/hero"
            frameCount={72}
            progress={p}
            fit="cover"
          />
          {/* Subtle top & bottom gradient scrims for razor-sharp typography */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80" />
        </div>

        {/* Vertical Outlined Year Markers (2025 / 2026) */}
        <div className="pointer-events-none absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
          <span className="year-stroke text-5xl">2025</span>
        </div>
        <div className="pointer-events-none absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:flex lg:flex-col lg:items-center lg:gap-8">
          <div className="h-14 w-px bg-white/25" />
          <span className="year-stroke text-5xl">2026</span>
          <div className="h-14 w-px bg-white/25" />
        </div>

        {/* Foreground Content Layer */}
        <div className="relative z-20 mx-auto flex h-full w-full max-w-[1320px] flex-col justify-between px-5 pt-20 pb-8 sm:px-10">
          {/* Top Eyebrow + Live 360° Progress Rail */}
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-zinc-300 uppercase">
              MONTREAL WIND TUNNEL · E-119 TRI+
            </span>
            <div className="flex items-center gap-3">
              <div className="h-1 w-24 overflow-hidden rounded-full bg-white/15 sm:w-40">
                <div
                  className="h-full bg-[#E84C2B]"
                  style={{ width: `${Math.round(p * 100)}%` }}
                />
              </div>
              <span className="font-mono-tech text-[11px] text-[#D4B895]">{rotDeg}°</span>
            </div>
          </div>

          {/* ACT 1 — Giant Champagne ARGON 18 Headline at Upper Third */}
          <div
            className="pointer-events-none flex flex-col items-center text-center"
            style={{
              opacity: act1,
              transform: `translateY(${(1 - act1) * -36}px)`,
            }}
          >
            <h1 className="font-display select-none text-[19vw] leading-[0.84] font-extrabold tracking-[0.05em] text-[#D4B895] drop-shadow-[0_12px_32px_rgba(0,0,0,0.6)] sm:text-[14vw] lg:text-[156px]">
              ARGON 18
            </h1>
            <p className="font-mono-tech mt-2 text-xs tracking-[0.26em] text-zinc-200 uppercase">
              BUILT FOR SPEED · STYLE · ADVENTURE
            </p>
          </div>

          {/* ACT 2 & ACT 3 — Bottom Choreographed Overlays */}
          <div className="relative flex min-h-[110px] items-end justify-between gap-4">
            {/* Act 1 Centered Explore CTA */}
            <div
              className="absolute inset-x-0 bottom-2 flex justify-center"
              style={{
                opacity: act1,
                pointerEvents: act1 > 0.35 ? 'auto' : 'none',
              }}
            >
              <button
                type="button"
                onClick={onExploreClick}
                className="group flex items-center gap-3.5 rounded-full border border-white/20 bg-black/45 py-1.5 pl-5 pr-1.5 backdrop-blur-md hover:border-[#E84C2B] transition"
              >
                <span className="font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
                  EXPLORE BIKE
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#E84C2B] text-white shadow-[0_0_24px_rgba(232,76,43,0.6)] group-hover:scale-105 transition">
                  <ChevronRight className="h-5 w-5" />
                </span>
              </button>
            </div>

            {/* Act 2 Clean Bottom-Left Spec Callout */}
            <div
              className="pointer-events-none max-w-md border-l-2 border-[#E84C2B] bg-black/55 px-5 py-3.5 backdrop-blur-md"
              style={{
                opacity: act2,
                transform: `translateY(${(1 - act2) * 20}px)`,
              }}
            >
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E84C2B]">
                02 / 360° CARBON ARCHITECTURE
              </span>
              <h2 className="font-display mt-1 text-3xl font-extrabold tracking-wide text-white sm:text-4xl">
                MONOCOQUE AERO CHASSIS
              </h2>
              <p className="mt-1 text-xs text-zinc-300">
                80mm deep carbon wheels · Dura-Ace Di2 12-speed · Internal aero routing
              </p>
            </div>

            {/* Act 3 Clean Bottom-Right Finale Callout */}
            <div
              className="pointer-events-none ml-auto max-w-md border-r-2 border-[#D4B895] bg-black/55 px-5 py-3.5 text-right backdrop-blur-md"
              style={{
                opacity: act3,
                transform: `translateY(${(1 - act3) * 20}px)`,
              }}
            >
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D4B895]">
                03 / PURE VELOCITY
              </span>
              <h2 className="font-display mt-1 text-3xl font-extrabold tracking-wide text-white sm:text-4xl">
                -18.4 WATTS SAVED
              </h2>
              <p className="mt-1 text-xs text-zinc-300">
                Scroll down to inspect specs &amp; configure your build ↓
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
