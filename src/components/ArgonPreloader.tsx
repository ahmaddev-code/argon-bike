import React, { useEffect, useState } from 'react';

/**
 * Sleek 0.9s Carbon Studio Opening Curtain Preloader
 * Gives ARGON 18 a flagship Awwwards launch feel while WebP hero frames warm up.
 */
export const ArgonPreloader: React.FC = () => {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 850;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => setLeaving(true), 120);
        window.setTimeout(() => setGone(true), 780);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0E0F11] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      aria-hidden="true"
    >
      <span className="font-mono-tech text-[11px] tracking-[0.28em] text-zinc-400 uppercase">
        MONTREAL WIND TUNNEL · 2026
      </span>
      <div className="font-display mt-3 text-6xl font-extrabold tracking-[0.1em] text-[#D4B895] sm:text-8xl">
        ARGON 18
      </div>
      <div className="mt-6 h-[3px] w-56 overflow-hidden bg-white/10">
        <div
          className="h-full bg-[#E84C2B] transition-[width] duration-75"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="font-mono-tech mt-3 text-xs tracking-[0.22em] text-[#E84C2B]">
        CALIBRATING AERO · {String(pct).padStart(2, '0')}%
      </span>
    </div>
  );
};
