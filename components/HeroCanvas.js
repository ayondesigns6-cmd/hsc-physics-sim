"use client";

import { useEffect, useRef } from "react";

// Subtle, high-DPI animated canvas for the homepage hero:
// an orbiting particle tracing a tilted ellipse coupled with a flowing
// harmonic wave in Physimul's navy (#0F2A56) and teal/emerald (#0B4F54 / #10B981) palette.
export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle blueprint dot grid
      ctx.fillStyle = "rgba(15, 42, 86, 0.08)";
      const gap = 28;
      for (let x = gap * 0.5; x < width; x += gap) {
        for (let y = gap * 0.5; y < height; y += gap) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const cx = width * 0.5;
      const cy = height * 0.5;

      // Secondary phase-shifted harmonic wave (navy)
      ctx.beginPath();
      for (let x = 0; x <= width; x += 3) {
        const y =
          cy +
          Math.sin(x * 0.011 - t * 0.9 + 1.2) * (height * 0.16) +
          Math.cos(x * 0.005 + t * 0.35) * (height * 0.05);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(15, 42, 86, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Primary harmonic wave (teal -> emerald)
      const waveGrad = ctx.createLinearGradient(0, cy, width, cy);
      waveGrad.addColorStop(0, "rgba(11, 79, 84, 0.08)");
      waveGrad.addColorStop(0.5, "rgba(11, 79, 84, 0.32)");
      waveGrad.addColorStop(1, "rgba(16, 185, 129, 0.14)");
      ctx.beginPath();
      for (let x = 0; x <= width; x += 3) {
        const y = cy + Math.sin(x * 0.013 - t * 1.15) * (height * 0.22);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = waveGrad;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Tilted orbital ellipse centered slightly right of middle on wide screens
      const ox = width > 720 ? width * 0.78 : cx;
      const oy = height * 0.5;
      const rx = Math.min(width * 0.2, 130);
      const ry = rx * 0.42;
      const rot = -0.45;

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(rot);

      // Orbit ring
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(11, 79, 84, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Second subtle orbit ring (navy)
      ctx.rotate(0.85);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.78, ry * 0.78, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(15, 42, 86, 0.16)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting particle 2 (navy)
      const a2 = -t * 0.75 + 0.9;
      const p2x = Math.cos(a2) * rx * 0.78;
      const p2y = Math.sin(a2) * ry * 0.78;
      ctx.beginPath();
      ctx.arc(p2x, p2y, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(15, 42, 86, 0.58)";
      ctx.fill();

      // Primary orbiting particle (emerald)
      ctx.rotate(-0.85);
      const a1 = t * 0.9;
      const p1x = Math.cos(a1) * rx;
      const p1y = Math.sin(a1) * ry;

      // Subtle trailing arc
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, a1 - 0.55, a1);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.55)";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Focus node
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(11, 79, 84, 0.45)";
      ctx.fill();

      // Particle dot
      ctx.beginPath();
      ctx.arc(p1x, p1y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#10B981";
      ctx.fill();

      ctx.restore();

      if (!reducedMotion) {
        t += 0.016;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
