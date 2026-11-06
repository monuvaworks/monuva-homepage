"use client";

import { useEffect, useRef } from "react";

const PALETTE = ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#CFC4FF", "#9BE9FF", "#FFB3D6", "#FFD9A8"];

export default function StarField({ density = 0.00018 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let mx = 0;
    let my = 0;
    type Star = { x: number; y: number; r: number; d: number; c: string; p: number; s: number };
    let stars: Star[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(w * h * density);
      stars = Array.from({ length: n }, () => {
        const d = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.3 + d * d * 1.5,
          d,
          c: PALETTE[(Math.random() * PALETTE.length) | 0],
          p: Math.random() * Math.PI * 2,
          s: 0.4 + Math.random() * 1.6,
        };
      });
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        const px = st.x + mx * st.d * 18;
        const py = (st.y - (reduce ? 0 : t * 0.004 * (0.2 + st.d))) % h;
        const y = py < 0 ? py + h : py;
        const tw = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(t * 0.001 * st.s + st.p);
        ctx.globalAlpha = (0.25 + st.d * 0.75) * tw;
        ctx.fillStyle = st.c;
        ctx.beginPath();
        ctx.arc(px, y + my * st.d * 12, st.r, 0, Math.PI * 2);
        ctx.fill();
        if (st.r > 1.4) {
          ctx.globalAlpha *= 0.18;
          ctx.beginPath();
          ctx.arc(px, y + my * st.d * 12, st.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    if (!reduce) window.addEventListener("pointermove", onMove);
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
