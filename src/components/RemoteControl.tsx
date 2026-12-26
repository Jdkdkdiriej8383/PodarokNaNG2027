import { useEffect, useRef, useState } from "react";
import { FLAG_URL, FIREWORKS_COLORS } from "../data";
import { FX } from "../utils/fx";
import { audioManager } from "../utils/audioManager";

const VISITOR_KEY = "ny2027_vid";

function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = "v_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return "v_anon";
  }
}

function ipKey(ip: string): string {
  return String(ip || "").replace(/[^a-zA-Z0-9]/g, "_") || "unknown";
}

interface FlagData {
  on?: boolean;
  v?: number;
  snow?: boolean;
  banner?: string;
  cmd?: string;
  cmdV?: number;
  bans?: Record<string, unknown>;
  banIps?: Record<string, unknown>;
  visitors?: Record<string, { ip?: string; ua?: string; last?: number }>;
}

export function RemoteControl({ disabled }: { disabled?: boolean }) {
  const [banner, setBanner] = useState("");
  const [isBanned, setIsBanned] = useState(false);
  const [showCeleb, setShowCeleb] = useState(false);

  const primedRef = useRef(false);
  const lastCmdVRef = useRef(0);
  const lastFlagVRef = useRef(0);
  const lastSnowRef = useRef<boolean | null>(null);
  const ipRef = useRef("");
  const lastVisitSentRef = useRef(0);
  const celebAudioRef = useRef<HTMLAudioElement | null>(null);
  const celebCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (disabled) return;
    let cancelled = false;
    const visitorId = getVisitorId();

    const fetchIp = async () => {
      try {
        const res = await fetch("https://api.ipify.org?format=json");
        if (res.ok) {
          const data = (await res.json()) as { ip?: string };
          if (data.ip && !cancelled) ipRef.current = data.ip;
        }
      } catch {
        // ignore IP lookup failure
      }
    };
    void fetchIp();

    const poll = async () => {
      try {
        const res = await fetch(FLAG_URL, { cache: "no-store" });
        if (!res.ok) return;
        const flag = (await res.json()) as FlagData | null;
        if (!flag || typeof flag !== "object" || cancelled) return;

        // Check bans
        const bans = flag.bans && typeof flag.bans === "object" ? flag.bans : {};
        const banIps = flag.banIps && typeof flag.banIps === "object" ? flag.banIps : {};
        const blocked =
          Boolean(visitorId && bans[visitorId]) ||
          Boolean(ipRef.current && banIps[ipKey(ipRef.current)]);
        setIsBanned(blocked);

        // Snow sync
        if (typeof flag.snow === "boolean" && flag.snow !== lastSnowRef.current) {
          lastSnowRef.current = flag.snow;
          FX.setSnow(flag.snow);
        }

        // Banner sync
        const nextBanner = typeof flag.banner === "string" ? flag.banner.trim() : "";
        setBanner(nextBanner);

        // Command sync (only execute new commands after first poll, or if recent)
        const cmdV = Number(flag.cmdV || 0);
        if (!primedRef.current) {
          lastCmdVRef.current = cmdV;
          lastFlagVRef.current = Number(flag.v || 0);
          primedRef.current = true;
        } else {
          if (flag.cmd && cmdV > lastCmdVRef.current) {
            lastCmdVRef.current = cmdV;
            if (flag.cmd === "fireworks") {
              FX.burst(window.innerWidth / 2, window.innerHeight * 0.45, 140);
              window.setTimeout(() => FX.burst(window.innerWidth * 0.3, window.innerHeight * 0.4, 100), 350);
              window.setTimeout(() => FX.burst(window.innerWidth * 0.7, window.innerHeight * 0.4, 100), 700);
            } else if (flag.cmd === "stopMusic") {
              audioManager.stopAll();
            }
          }

          const flagV = Number(flag.v || 0);
          if (flag.on === true && flagV > lastFlagVRef.current && !flag.cmd) {
            lastFlagVRef.current = flagV;
            setShowCeleb(true);
            FX.burst(window.innerWidth / 2, window.innerHeight * 0.35, 180);
          } else if (flagV > lastFlagVRef.current) {
            lastFlagVRef.current = flagV;
          }
        }

        // Report visitor heartbeat at most once per 60s
        const now = Date.now();
        if (now - lastVisitSentRef.current > 60000) {
          lastVisitSentRef.current = now;
          const visitors = flag.visitors && typeof flag.visitors === "object" ? { ...flag.visitors } : {};
          visitors[visitorId] = {
            ip: ipRef.current || "?",
            ua: String(navigator.userAgent || "").slice(0, 120),
            last: now,
          };
          await fetch(FLAG_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...flag, visitors }),
          });
        }
      } catch {
        // ignore transient network errors
      }
    };

    void poll();
    const timer = window.setInterval(() => {
      void poll();
    }, 5000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [disabled]);

  // Fireworks loop inside Celeb overlay when open
  useEffect(() => {
    if (!showCeleb) return;
    audioManager.stopAll();
    const audio = new Audio("./audio/kuranty.mp3");
    audio.volume = 0.65;
    celebAudioRef.current = audio;
    audio.play().catch(() => {});

    const canvas = celebCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    window.addEventListener("resize", syncSize);

    type Spark = { x: number; y: number; vx: number; vy: number; life: number; decay: number; size: number; color: string };
    const sparks: Spark[] = [];
    const launch = () => {
      const x = window.innerWidth * (0.15 + Math.random() * 0.7);
      const y = window.innerHeight * (0.15 + Math.random() * 0.45);
      const color = FIREWORKS_COLORS[Math.floor(Math.random() * FIREWORKS_COLORS.length)];
      for (let i = 0; i < 65; i += 1) {
        const a = (Math.PI * 2 * i) / 65 + Math.random() * 0.1;
        const sp = 2 + Math.random() * 4.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: 0.008 + Math.random() * 0.008,
          size: 2 + Math.random() * 2.5,
          color,
        });
      }
    };
    launch();
    const spawner = window.setInterval(launch, 1600);

    let raf = 0;
    const step = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= p.decay;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      window.removeEventListener("resize", syncSize);
      clearInterval(spawner);
      cancelAnimationFrame(raf);
      audio.pause();
      celebAudioRef.current = null;
    };
  }, [showCeleb]);

  return (
    <>
      {banner && (
        <div id="admin-banner" className="admin-banner" role="status" aria-live="polite">
          {banner}
        </div>
      )}

      {isBanned && (
        <div className="ban-overlay" role="alertdialog" aria-modal="true">
          <div className="ban-overlay__box">
            <h2>Доступ ограничен</h2>
            <p>Владелец сайта временно закрыл вам доступ.</p>
          </div>
        </div>
      )}

      {showCeleb && (
        <div className="celeb" data-phase="struck" role="dialog" aria-modal="true" aria-label="С Новым 2027 годом">
          <canvas ref={celebCanvasRef} className="celeb__canvas" aria-hidden="true" />
          <div className="celeb__content">
            <p className="celeb__kicker">Праздник начался</p>
            <div className="celeb__year">
              <span className="celeb__digit">2</span>
              <span className="celeb__digit">0</span>
              <span className="celeb__digit">2</span>
              <span className="celeb__digit">7</span>
            </div>
            <h2 className="celeb__title">С Новым 2027 годом!</h2>
            <p className="celeb__text">Пусть этот год будет добрым, ярким и счастливым для каждой из вас.</p>
            <div className="celeb__actions">
              <button
                className="btn btn--primary"
                type="button"
                onClick={() => setShowCeleb(false)}
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
