import { useEffect, useRef, useState } from "react";
import { API_URL, FIREWORKS_COLORS } from "../data";
import { FX } from "../utils/fx";
import { audioManager } from "../utils/audioManager";

const VISITOR_KEY = "ny2027_vid";
const STRIKE_START = 21.1;
const STRIKE_TIMES = [21.1, 24.9, 28.3, 31.7, 35.1, 38.5, 41.9, 45.2, 48.5, 51.8, 55.1, 58.5];

const CLOCK_TICKS = Array.from({ length: 60 }, (_, i) => {
  const angle = (i * 6 * Math.PI) / 180;
  const isHour = i % 5 === 0;
  const rInner = isHour ? 168 : 175;
  const rOuter = 186;
  return {
    x1: (200 + Math.sin(angle) * rInner).toFixed(1),
    y1: (200 - Math.cos(angle) * rInner).toFixed(1),
    x2: (200 + Math.sin(angle) * rOuter).toFixed(1),
    y2: (200 - Math.cos(angle) * rOuter).toFixed(1),
  };
});

const CLOCK_NUMS = [
  { label: "XII", x: 200, y: 62 },
  { label: "I", x: 269, y: 78 },
  { label: "II", x: 321, y: 117 },
  { label: "III", x: 338, y: 206 },
  { label: "IIII", x: 321, y: 296 },
  { label: "V", x: 269, y: 335 },
  { label: "VI", x: 200, y: 351 },
  { label: "VII", x: 131, y: 335 },
  { label: "VIII", x: 79, y: 296 },
  { label: "IX", x: 62, y: 206 },
  { label: "X", x: 79, y: 117 },
  { label: "XI", x: 131, y: 78 },
];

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
  animV?: number;
  snow?: boolean;
  banner?: string;
  cmd?: string;
  cmdV?: number;
  bans?: Record<string, unknown>;
  banIps?: Record<string, unknown>;
  visitors?: Record<string, { ip?: string; ua?: string; last?: number }>;
}

export function RemoteControl({ disabled, autoLaunch }: { disabled?: boolean; autoLaunch?: boolean }) {
  const [banner, setBanner] = useState("");
  const [isBanned, setIsBanned] = useState(false);
  const [showCeleb, setShowCeleb] = useState(false);
  const [phase, setPhase] = useState<"clock" | "struck">("clock");
  const [soundPlaying, setSoundPlaying] = useState(false);

  const primedRef = useRef(false);
  const lastCmdVRef = useRef(0);
  const lastAnimVRef = useRef(0);
  const lastSnowRef = useRef<boolean | null>(null);
  const autoLaunchedRef = useRef(false);
  const ipRef = useRef("");
  const lastVisitSentRef = useRef(0);
  const celebAudioRef = useRef<HTMLAudioElement | null>(null);
  const celebCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const hourHandRef = useRef<SVGGElement | null>(null);
  const minuteHandRef = useRef<SVGGElement | null>(null);
  const wasPlayingRef = useRef(false);

  function isNewYearDay(): boolean {
    const now = new Date();
    const isNY = now.getFullYear() === 2027 && now.getMonth() === 0 && now.getDate() === 1;
    console.log('[NY2027] isNewYearDay()=', isNY, 'localDate=', now.toISOString(), 'autoLaunch=', autoLaunch);
    return isNY;
  }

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
        const res = await fetch(`${API_URL}?action=state`, { cache: "no-store" });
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

        const cmdV = Number(flag.cmdV || 0);
        const animV = Number(flag.animV || 0);

        if (!primedRef.current) {
          lastCmdVRef.current = cmdV;
          lastAnimVRef.current = animV;
          primedRef.current = true;
        }

        // Автозапуск анимации курантов 1 января 2027 года после разблокировки аудио (IntroOverlay)
        if (
          autoLaunch &&
          !autoLaunchedRef.current &&
          isNewYearDay() &&
          !showCeleb &&
          !blocked
        ) {
          console.log('[NY2027] auto-launch celebration triggered (autoLaunch=', autoLaunch, ', isNewYearDay=', isNewYearDay(), ')');
          autoLaunchedRef.current = true;
          setPhase("clock");
          setShowCeleb(true);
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

          if (flag.on === true && animV > lastAnimVRef.current) {
            lastAnimVRef.current = animV;
            setPhase("clock");
            setShowCeleb(true);
          }
        }

        // Report visitor heartbeat at most once per 60s
        const now = Date.now();
        if (now - lastVisitSentRef.current > 60000) {
          lastVisitSentRef.current = now;
          try {
            await fetch(`${API_URL}?action=visit`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: visitorId, ip: ipRef.current || "?", ua: String(navigator.userAgent || "").slice(0, 120) }),
            });
          } catch {
            // ignore visit heartbeat failure
          }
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
  }, [disabled, autoLaunch]); // eslint-disable-line react-hooks/exhaustive-deps — showCeleb/isNewYearDay intentionally read stale; autoLaunch in deps so poll sees updated autoLaunch after IntroOverlay unlock

  // Clock + Kuranty + Fireworks sequence inside Celeb overlay
  useEffect(() => {
    if (!showCeleb) return;
    wasPlayingRef.current = audioManager.getSnapshot().isPlaying;
    audioManager.stopAll();

    const startMs = Date.now();
    let currentPhase: "clock" | "struck" = "clock";
    let lastStrikeIdx = 0;

    const audio = new Audio("./audio/kuranty.mp3");
    audio.volume = 0.65;
    celebAudioRef.current = audio;
    audio.addEventListener("play", () => setSoundPlaying(true));
    audio.addEventListener("pause", () => setSoundPlaying(false));
    audio.play().catch(() => setSoundPlaying(false));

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

    const spawner = window.setInterval(() => {
      if (currentPhase === "struck") launch();
    }, 1800);

    let raf = 0;
    const step = () => {
      const pos = !audio.paused && audio.currentTime > 0 ? audio.currentTime : (Date.now() - startMs) / 1000;

      if (currentPhase === "clock") {
        const progress = Math.min(1, Math.max(0, pos / STRIKE_START));
        const minuteAngle = 330 + progress * 30;
        const hourAngle = 357.5 + progress * 2.5;
        minuteHandRef.current?.setAttribute("transform", `rotate(${minuteAngle.toFixed(2)} 200 200)`);
        hourHandRef.current?.setAttribute("transform", `rotate(${hourAngle.toFixed(2)} 200 200)`);

        if (pos >= STRIKE_START) {
          currentPhase = "struck";
          setPhase("struck");
          launch();
          launch();
          launch();
        }
      } else {
        let idx = 0;
        for (const t of STRIKE_TIMES) {
          if (pos >= t) idx += 1;
        }
        if (idx > lastStrikeIdx) {
          if (lastStrikeIdx > 0) launch();
          lastStrikeIdx = idx;
        }
      }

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
      setSoundPlaying(false);
      if (wasPlayingRef.current) {
        wasPlayingRef.current = false;
        audioManager.resume();
      }
    };
  }, [showCeleb]);

  const handleEnableSound = () => {
    const audio = celebAudioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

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
        <div className="celeb" data-phase={phase} role="dialog" aria-modal="true" aria-label="С Новым 2027 годом">
          <canvas ref={celebCanvasRef} className="celeb__canvas" aria-hidden="true" />
          <div className="celeb__content">
            <div className="celeb__clock" aria-hidden="true">
              <svg viewBox="0 0 400 400" role="img" aria-label="Куранты">
                <circle className="celeb-clock-rim-outer" cx="200" cy="200" r="196" />
                <circle className="celeb-clock-rim" cx="200" cy="200" r="188" />
                <circle className="celeb-clock-face" cx="200" cy="200" r="182" />
                <circle className="celeb-clock-rim-inner" cx="200" cy="200" r="150" />
                <g className="celeb-clock-ticks">
                  {CLOCK_TICKS.map((t, idx) => (
                    <line key={idx} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
                  ))}
                </g>
                {CLOCK_NUMS.map((n) => (
                  <text key={n.label} className="celeb-clock-num" x={n.x} y={n.y} textAnchor="middle">
                    {n.label}
                  </text>
                ))}
                <g ref={hourHandRef} id="celeb-hour-hand">
                  <line className="celeb-clock-hand celeb-clock-hand--hour" x1="200" y1="200" x2="200" y2="102" />
                </g>
                <g ref={minuteHandRef} id="celeb-minute-hand">
                  <line className="celeb-clock-hand celeb-clock-hand--minute" x1="200" y1="200" x2="200" y2="58" />
                </g>
                <circle className="celeb-clock-pin" cx="200" cy="200" r="10" />
              </svg>
              <p className="celeb__clock-text">Куранты играют мелодию… скоро полночь!</p>
            </div>

            <p className="celeb__kicker">Новый год наступил</p>
            <div className="celeb__year">
              <span className="celeb__digit">2</span>
              <span className="celeb__digit">0</span>
              <span className="celeb__digit">2</span>
              <span className="celeb__digit">7</span>
            </div>
            <h2 className="celeb__title">С Новым 2027 годом!</h2>
            <p className="celeb__text">Салюты, гирлянды и куранты — всё для вас, девочки. Пусть год будет крутым!</p>
            <div className="celeb__actions">
              <button className="btn btn--primary" type="button" onClick={handleEnableSound}>
                {soundPlaying ? "Пауза курантов" : "Включить куранты"}
              </button>
              <button className="btn btn--ghost" type="button" onClick={() => setShowCeleb(false)}>
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
