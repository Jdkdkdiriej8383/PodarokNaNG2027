import { useEffect, useRef, useCallback } from "react";
import { FIREWORKS_COLORS } from "../data";

const COLORS = FIREWORKS_COLORS;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  shape: "rect" | "circle";
}

export function ClosingSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  let rafId: number | null = null;
  let fireworks: Particle[] = [];
  const drawRef = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "lighter";
    let alive = false;
    for (let i = fireworks.length - 1; i >= 0; i -= 1) {
      const p = fireworks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.vx *= 0.98;
      p.life -= p.decay;
      p.rotation += p.vRot;
      if (p.life <= 0) {
        fireworks.splice(i, 1);
        continue;
      }
      alive = true;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 3, p.size, p.size * 0.65);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if (alive) {
      rafId = requestAnimationFrame(drawRef);
    } else {
      rafId = null;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const burst = (x: number, y: number, count: number = 60) => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 2.5 + Math.random() * 5;
        fireworks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          life: 1,
          decay: 0.008 + Math.random() * 0.008,
          size: 2 + Math.random() * 3,
          color,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.3,
          shape: Math.random() > 0.4 ? "rect" : "circle",
        });
      }
      if (!rafId) drawRef();
    };

    window.addEventListener("resize", () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * d;
      canvas.height = window.innerHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    });

    setTimeout(() => burst(window.innerWidth / 2, window.innerHeight * 0.4, 120), 800);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      fireworks = [];
    };
  }, [drawRef]);

  return (
    <section className="section closing" id="closing-section">
      <canvas id="closing-fireworks" className="closing__fireworks" ref={canvasRef} aria-hidden="true"></canvas>
      <div className="container">
        <div className="closing-card reveal">
          <svg className="closing-card__spark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <h2 className="closing-card__title">Пусть 2027 будет вашим годом</h2>
          <p id="closing-message" className="closing-card__message">
            Новый год, девочки! Пусть следующий год будет добрым к вам: меньше лишних переживаний, больше классных моментов и людей, с которыми легко.
          </p>
          <div className="closing-card__footer">
            <span className="closing-card__from-label">С Новым годом,</span>
            <span id="sender-name-display" className="closing-card__from">Jdkdkdiriej8383</span>
          </div>
          <button id="celebrate-again-btn" className="btn btn--ghost" type="button" onClick={() => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const color = COLORS[Math.floor(Math.random() * COLORS.length)];
            for (let i = 0; i < 140; i += 1) {
              const angle = (Math.PI * 2 * i) / 140 + Math.random() * 0.2;
              const speed = 2.5 + Math.random() * 5;
              fireworks.push({
                x: window.innerWidth / 2,
                y: window.innerHeight * 0.5,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2,
                life: 1,
                decay: 0.008 + Math.random() * 0.008,
                size: 2 + Math.random() * 3,
                color,
                rotation: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.3,
                shape: Math.random() > 0.4 ? "rect" : "circle",
              });
            }
            if (!rafId) drawRef();
          }}>
            <span>Запустить салют ещё раз</span>
          </button>
        </div>
      </div>
    </section>
  );
}
