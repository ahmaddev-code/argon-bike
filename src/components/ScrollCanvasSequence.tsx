import React, { useEffect, useRef } from 'react';

interface ScrollCanvasSequenceProps {
  folder: string;
  frameCount: number;
  progress: number;
  className?: string;
  fit?: 'cover' | 'contain';
}

/**
 * 60fps Zero-Buffering WebP Canvas Sequence Renderer
 * Eagerly paints frame_0001.webp immediately, preloads remaining frames in background,
 * and scrubs smoothly across `progress` (0..1) on a DPR-aware HTML5 canvas.
 */
export const ScrollCanvasSequence: React.FC<ScrollCanvasSequenceProps> = ({
  folder,
  frameCount,
  progress,
  className = '',
  fit = 'cover',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const lastDrawnIdxRef = useRef(-1);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const drawFrame = (idx: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const imgs = imagesRef.current;

    // Pick exact loaded frame or nearest previously loaded frame (zero flicker)
    let img = imgs[idx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let d = 1; d < frameCount; d++) {
        const back = imgs[idx - d];
        if (back && back.complete && back.naturalWidth > 0) {
          img = back;
          break;
        }
        const fwd = imgs[idx + d];
        if (fwd && fwd.complete && fwd.naturalWidth > 0) {
          img = fwd;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;
    if (!force && lastDrawnIdxRef.current === idx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width * dpr));
    const ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale =
      fit === 'cover' ? Math.max(cw / iw, ch / ih) : Math.min(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawnIdxRef.current = idx;
  };

  // Preload all frames cleanly
  useEffect(() => {
    const arr: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
    imagesRef.current = arr;
    lastDrawnIdxRef.current = -1;
    let cancelled = false;

    const loadIndex = (i: number) => {
      if (cancelled) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = `${folder}/frame_${String(i + 1).padStart(4, '0')}.webp`;
      img.onload = () => {
        if (cancelled) return;
        const curIdx = Math.min(
          frameCount - 1,
          Math.max(0, Math.round(progressRef.current * (frameCount - 1)))
        );
        if (i === 0 || i === curIdx) {
          drawFrame(curIdx, true);
        }
      };
      arr[i] = img;
    };

    // Load frame 1 immediately, then every 4th keyframe, then fill in the rest
    loadIndex(0);
    for (let i = 4; i < frameCount; i += 4) loadIndex(i);
    const timer = window.setTimeout(() => {
      for (let i = 1; i < frameCount; i++) {
        if (!arr[i]) loadIndex(i);
      }
    }, 120);

    const onResize = () => {
      const curIdx = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(progressRef.current * (frameCount - 1)))
      );
      drawFrame(curIdx, true);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [folder, frameCount, fit]);

  // Redraw whenever scroll progress updates
  useEffect(() => {
    const idx = Math.min(
      frameCount - 1,
      Math.max(0, Math.round(progress * (frameCount - 1)))
    );
    drawFrame(idx);
  }, [progress, frameCount]);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
};
