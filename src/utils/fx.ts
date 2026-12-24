const canvas = document.getElementById("fx-canvas") as HTMLCanvasElement | null;
const ctx = canvas?.getContext("2d");
const confetti: any[] = [];
const flakes: any[] = [];
const colors = ["#f2c76e", "#7fe3cb", "#ff9f8f", "#9fd0ff", "#fff6ec", "#ffb3d9"];
let width = 0;
let height = 0;
let rafId: number | null = null;
let snowOn = false;

export const FX = {
  isSnowOn: () => snowOn,
  toggleSnow: () => {
    snowOn = !snowOn;
    if (snowOn) ensureLoop();
    else ctx?.clearRect(0, 0, width, height);
    return snowOn;
  },
  setSnow: (on: boolean) => {
    snowOn = Boolean(on);
    if (snowOn) ensureLoop();
    else ctx?.clearRect(0, 0, width, height);
    return snowOn;
  },
  burst: (originX: number, originY: number, count: number = 90) => {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;
      confetti.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        life: 1,
        decay: 0.008 + Math.random() * 0.008,
        shape: Math.random() > 0.35 ? "rect" : "circle",
      });
    }
    ensureLoop();
  },
  burstFrom: (el: HTMLElement, count: number = 60) => {
    const rect = el.getBoundingClientRect();
    FX.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
  },
};

function resize() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  buildFlakes();
}

function buildFlakes() {
  flakes.length = 0;
  const count = Math.min(110, Math.round(width / 14));
  for (let i = 0; i < count; i += 1) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.2,
      speed: 0.25 + Math.random() * 0.85,
      drift: (Math.random() - 0.5) * 0.5,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    });
  }
}

function ensureLoop() {
  if (!rafId) rafId = requestAnimationFrame(loop);
}

function drawSnow() {
  if (!ctx) return;
  ctx.fillStyle = "#ffffff";
  flakes.forEach((f) => {
    f.y += f.speed;
    f.phase += 0.01;
    f.x += Math.sin(f.phase) * f.drift;
    if (f.y > height + 6) {
      f.y = -6;
      f.x = Math.random() * width;
    }
    if (f.x < -6) f.x = width + 6;
    if (f.x > width + 6) f.x = -6;
    ctx.globalAlpha = f.alpha;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

function drawConfetti() {
  if (!ctx) return;
  for (let i = confetti.length - 1; i >= 0; i -= 1) {
    const p = confetti[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.16;
    p.vx *= 0.99;
    p.rotation += p.vRot;
    p.life -= p.decay;
    if (p.life <= 0 || p.y > height + 40) {
      confetti.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    if (p.shape === "rect") {
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function loop() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, width, height);
  if (snowOn) drawSnow();
  drawConfetti();
  if (snowOn || confetti.length > 0) {
    rafId = requestAnimationFrame(loop);
  } else {
    rafId = null;
  }
}

export function toggleSnow() {
  return FX.toggleSnow();
}

if (canvas && ctx) {
  window.addEventListener("resize", resize);
  resize();
  ensureLoop();
}
