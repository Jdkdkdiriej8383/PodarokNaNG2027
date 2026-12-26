import { useEffect, useRef, useCallback } from "react";
import { FIREWORKS_COLORS, GIFT_CONFIG } from "../data";
import { unlockAchievement } from "../utils/achievements";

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
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const fireworksRef = useRef<Particle[]>([]);
  const timersRef = useRef<number[]>([]);
  const enteredRef = useRef(false);

  const drawFrame = useCallback(function step() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = fireworksRef.current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "lighter";
    let alive = false;
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.vx *= 0.97;
      p.life -= p.decay;
      p.rotation += p.vRot;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      alive = true;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      if (p.shape === "rect") {
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 3, p.size, p.size * 0.7);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if (alive) {
      rafIdRef.current = requestAnimationFrame(step);
    } else {
      rafIdRef.current = null;
    }
  }, []);

  const burst = useCallback(
    (x: number, y: number, count: number = 120) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const speed = 4 + Math.random() * 8;
        fireworksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3,
          life: 1,
          decay: 0.006 + Math.random() * 0.006,
          size: 3 + Math.random() * 5,
          color,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.4,
          shape: Math.random() > 0.3 ? "rect" : "circle",
        });
      }
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(drawFrame);
      }
    },
    [drawFrame]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const syncSize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * d;
      canvas.height = window.innerHeight * d;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    syncSize();
    window.addEventListener("resize", syncSize);

    const section = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (section && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting && !enteredRef.current) {
            enteredRef.current = true;
            const t = window.setTimeout(() => {
              burst(window.innerWidth / 2, window.innerHeight * 0.35, 180);
            }, 300);
            timersRef.current.push(t);
          }
        },
        { threshold: 0.35 }
      );
      observer.observe(section);
    }

    return () => {
      window.removeEventListener("resize", syncSize);
      observer?.disconnect();
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
      fireworksRef.current = [];
    };
  }, [burst]);

  const handleCelebrateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    unlockAchievement("fireworks");
    burst(window.innerWidth / 2, window.innerHeight * 0.5, 240);
    timersRef.current.push(
      window.setTimeout(() => burst(window.innerWidth * 0.35, window.innerHeight * 0.45, 160), 150),
      window.setTimeout(() => burst(window.innerWidth * 0.65, window.innerHeight * 0.45, 160), 300)
    );
  };

  return (
    <section ref={sectionRef} className="section closing" id="closing-section">
      <canvas id="closing-fireworks" className="closing__fireworks" ref={canvasRef} aria-hidden="true"></canvas>
      <div className="container">
        <div className="closing-card reveal">
          <svg className="closing-card__spark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <h2 className="closing-card__title">Пусть 2027 будет вашим годом</h2>
          <p id="closing-message" className="closing-card__message">
            {GIFT_CONFIG.closingMessage}
          </p>
          <div className="closing-card__footer">
            <span className="closing-card__from-label">С Новым годом,</span>
            <span id="sender-name-display" className="closing-card__from">{GIFT_CONFIG.senderName}</span>
          </div>
          <button id="celebrate-again-btn" className="btn btn--ghost" type="button" onClick={handleCelebrateClick}>
            <span>Запустить салют ещё раз</span>
          </button>
        </div>
      </div>
    </section>
  );
}
