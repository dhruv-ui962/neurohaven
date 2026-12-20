"use client";

import { useEffect, useRef } from "react";

// Silky, flowing waves drawn on a <canvas>. Every frame each band's shape is recomputed from
// a few sine waves moving at different speeds, so the waves roll and breathe rather than slide.
// The animation pauses when off screen or in a background tab, and is static for reduced motion.

type Band = {
  y: number; // base height, 0–1 of canvas height
  amp: number; // px
  k: [number, number, number]; // wave cycles across ~1600px
  speed: [number, number, number]; // radians per second for each component
  phase: number;
  from: string;
  to: string;
  parallax: number; // how much the band moves with page scroll
  threads: number;
};

const HERO: Band[] = [
  { y: 0.14, amp: 44, k: [1, 2.3, 0.6], speed: [0.35, -0.5, 0.22], phase: 0.4, from: "#2d1d63", to: "#0f0a24", parallax: 0.04, threads: 8 },
  { y: 0.28, amp: 58, k: [1.6, 0.8, 2.7], speed: [-0.42, 0.3, 0.6], phase: 2.1, from: "#4f2ca6", to: "#1a1140", parallax: 0.08, threads: 10 },
  { y: 0.42, amp: 66, k: [1.1, 2.2, 0.5], speed: [0.5, -0.36, 0.25], phase: 4.0, from: "#8f6ff3", to: "#36207a", parallax: 0.13, threads: 12 },
  { y: 0.55, amp: 62, k: [1.9, 0.9, 3.1], speed: [-0.55, 0.42, -0.3], phase: 1.2, from: "#cdbffe", to: "#6a4ad6", parallax: 0.18, threads: 14 },
  { y: 0.67, amp: 56, k: [1.3, 2.6, 0.7], speed: [0.6, -0.48, 0.33], phase: 3.3, from: "#86e8d8", to: "#2c6a8c", parallax: 0.24, threads: 12 },
  { y: 0.79, amp: 50, k: [2.1, 1.0, 2.9], speed: [-0.5, 0.38, 0.28], phase: 5.1, from: "#4a2c96", to: "#120d28", parallax: 0.3, threads: 10 },
  { y: 0.9, amp: 40, k: [1.2, 2.4, 0.8], speed: [0.45, -0.3, 0.2], phase: 0.9, from: "#1c1438", to: "#07070b", parallax: 0.36, threads: 6 },
];

const RIBBON: Band[] = [
  { y: 0.32, amp: 30, k: [1.2, 2.5, 0.6], speed: [0.45, -0.35, 0.25], phase: 1.0, from: "#7a5ae6", to: "#140d30", parallax: 0, threads: 10 },
  { y: 0.5, amp: 26, k: [1.8, 0.9, 2.8], speed: [-0.5, 0.4, 0.3], phase: 3.0, from: "#86e8d8", to: "#1d2a4c", parallax: 0, threads: 10 },
  { y: 0.68, amp: 22, k: [1.4, 2.2, 0.7], speed: [0.4, -0.3, 0.2], phase: 4.6, from: "#3b2380", to: "#07070b", parallax: 0, threads: 6 },
];

export function WaveField({ variant = "hero", className = "" }: { variant?: "hero" | "ribbon" | "outro"; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const bands = variant === "ribbon" ? RIBBON : HERO;
    const useParallax = variant === "hero";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    const start = performance.now() - 8000; // start mid-motion, not at a flat frame

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const step = 14;
    const ys = new Float32Array(Math.ceil(4000 / step) + 2);

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const scroll = useParallax ? window.scrollY : 0;
      ctx.clearRect(0, 0, w, h);
      const scale = 1600;
      const n = Math.ceil(w / step) + 1;

      bands.forEach((b, i) => {
        const breathe = 1 + 0.28 * Math.sin(t * 0.5 + i * 0.9); // amplitude swells and settles
        const bob = Math.sin(t * 0.6 + i * 1.3) * (h * 0.012); // gentle rise and fall
        const base = b.y * h + bob - scroll * b.parallax;
        const amp = b.amp * (h / 900 + 0.3) * breathe;
        let minY = Infinity;
        for (let j = 0; j < n; j++) {
          const x = j * step;
          const u = (x / scale) * Math.PI * 2;
          const y =
            base +
            amp * Math.sin(u * b.k[0] + b.phase + t * b.speed[0]) +
            amp * 0.5 * Math.sin(u * b.k[1] + b.phase * 1.7 + t * b.speed[1]) +
            amp * 0.25 * Math.sin(u * b.k[2] - b.phase + t * b.speed[2]);
          ys[j] = y;
          if (y < minY) minY = y;
        }

        const trace = (offset: number) => {
          ctx.beginPath();
          ctx.moveTo(0, ys[0] + offset);
          for (let j = 1; j < n; j++) {
            const x0 = (j - 1) * step;
            const x1 = j * step;
            ctx.quadraticCurveTo(x0, ys[j - 1] + offset, (x0 + x1) / 2, (ys[j - 1] + ys[j]) / 2 + offset);
          }
          ctx.lineTo(n * step, ys[n - 1] + offset);
        };

        // Soft shadow above the crest so each fold has depth.
        for (const [off, a] of [[-22, 0.05], [-17, 0.06], [-13, 0.07], [-9, 0.08], [-6, 0.09], [-3, 0.1]] as const) {
          trace(off);
          ctx.lineTo(w, h + 40);
          ctx.lineTo(0, h + 40);
          ctx.closePath();
          ctx.fillStyle = `rgba(0,0,0,${a})`;
          ctx.fill();
        }

        // Band body.
        const g = ctx.createLinearGradient(0, minY, 0, minY + h * 0.45);
        g.addColorStop(0, b.from);
        g.addColorStop(1, b.to);
        trace(0);
        ctx.lineTo(w, h + 40);
        ctx.lineTo(0, h + 40);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();

        // Fine silky threads following the surface.
        ctx.strokeStyle = "#fff";
        for (let k = 0; k < b.threads; k++) {
          ctx.globalAlpha = k === 0 ? 0.32 : Math.max(0.02, 0.12 - k * 0.008);
          ctx.lineWidth = k === 0 ? 1.1 : 0.6;
          trace(k * 3.4 + 0.5);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      });
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const play = () => {
      if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now());
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    io.observe(canvas);
    const onVis = () => play();
    document.addEventListener("visibilitychange", onVis);
    play();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

/** A flowing ribbon between sections so they melt into each other. */
export function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`relative h-56 w-full overflow-hidden md:h-72 ${flip ? "-scale-x-100" : ""}`}>
      <WaveField variant="ribbon" />
      <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
