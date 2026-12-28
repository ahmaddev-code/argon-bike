import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollCanvasSequence } from './ScrollCanvasSequence';

interface ScrollFilmSectionProps {
  id: string;
  folder: string;
  frameCount: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  stats: { label: string; value: string }[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  heightClass?: string;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Reusable Pinned Full-Bleed 60fps WebP Canvas Film Section
 * Used for both Wind-Tunnel Macro Engineering (/frames/aero) and Road Speed Performance (/frames/road).
 */
export const ScrollFilmSection: React.FC<ScrollFilmSectionProps> = ({
  id,
  folder,
  frameCount,
  eyebrow,
  title,
  subtitle,
  stats,
  ctaLabel,
  onCtaClick,
  heightClass = 'h-[260vh]',
}) => {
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

  const headingVis = smoothstep(0.05, 0.22, p);
  const statsVis = smoothstep(0.32, 0.56, p);

  return (
    <section ref={trackRef} id={id} className={`relative ${heightClass} bg-[#0B0C0E]`}>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <ScrollCanvasSequence
            folder={folder}
            frameCount={frameCount}
            progress={p}
            fit="cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/65" />
        </div>

        <div className="relative z-20 mx-auto flex h-full w-full max-w-[1320px] flex-col justify-between px-5 pt-24 pb-10 sm:px-10">
          {/* Top Heading */}
          <div
            className="max-w-2xl"
            style={{
              opacity: 0.25 + headingVis * 0.75,
              transform: `translateY(${(1 - headingVis) * 24}px)`,
            }}
          >
            <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#E84C2B] uppercase">
              {eyebrow}
            </span>
            <h2 className="font-display mt-2 text-5xl font-extrabold leading-[0.95] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
              {title}
            </h2>
            <p className="mt-3 max-w-lg text-sm text-zinc-200 drop-shadow">
              {subtitle}
            </p>
          </div>

          {/* Bottom Stats + Optional CTA */}
          <div
            className="flex flex-wrap items-end justify-between gap-6"
            style={{
              opacity: statsVis,
              transform: `translateY(${(1 - statsVis) * 26}px)`,
            }}
          >
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {stats.map((st) => (
                <div
                  key={st.label}
                  className="border-l-2 border-[#E84C2B] bg-black/60 px-4 py-3 backdrop-blur-md"
                >
                  <div className="font-display text-2xl font-extrabold text-white sm:text-4xl">
                    {st.value}
                  </div>
                  <div className="font-mono-tech mt-0.5 text-[10px] tracking-[0.16em] text-[#D4B895] uppercase">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            {ctaLabel && onCtaClick && (
              <button
                type="button"
                onClick={onCtaClick}
                className="flex items-center gap-2 bg-[#E84C2B] px-7 py-4 text-xs font-bold tracking-[0.18em] text-white shadow-xl hover:bg-[#F25C3B] transition"
              >
                {ctaLabel} <ArrowUpRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
