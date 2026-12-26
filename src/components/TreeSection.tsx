import { useState, useEffect, useRef } from "react";
import { FX } from "../utils/fx";
import { unlockAchievement } from "../utils/achievements";

const BULBS = [
  { id: 0, cx: 180, cy: 100, color: "#c9a44c" },
  { id: 1, cx: 152, cy: 134, color: "#7fe3cb" },
  { id: 2, cx: 208, cy: 134, color: "#ff9f8f" },
  { id: 3, cx: 162, cy: 182, color: "#9fd0ff" },
  { id: 4, cx: 198, cy: 182, color: "#c9a44c" },
  { id: 5, cx: 132, cy: 212, color: "#ffb3d9" },
  { id: 6, cx: 180, cy: 212, color: "#7fe3cb" },
  { id: 7, cx: 228, cy: 212, color: "#ff9f8f" },
  { id: 8, cx: 150, cy: 262, color: "#9fd0ff" },
  { id: 9, cx: 180, cy: 250, color: "#c9a44c" },
  { id: 10, cx: 210, cy: 262, color: "#ffb3d9" },
  { id: 11, cx: 116, cy: 292, color: "#7fe3cb" },
  { id: 12, cx: 246, cy: 292, color: "#ff9f8f" },
];

export function TreeSection() {
  const [lit, setLit] = useState<boolean[]>(() => BULBS.map(() => false));
  const timersRef = useRef<number[]>([]);
  const celebratedRef = useRef(false);

  const litCount = lit.filter(Boolean).length;
  const isComplete = litCount === BULBS.length;

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (litCount > 0) {
      unlockAchievement("first_light");
    }
    if (isComplete && !celebratedRef.current) {
      celebratedRef.current = true;
      unlockAchievement("full_tree");
      FX.burst(window.innerWidth / 2, window.innerHeight * 0.35, 200);
    } else if (!isComplete) {
      celebratedRef.current = false;
    }
  }, [litCount, isComplete]);

  const lightBulb = (index: number) => {
    setLit((prev) => {
      if (prev[index]) return prev;
      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  const lightAll = () => {
    clearTimers();
    BULBS.forEach((_, index) => {
      const id = window.setTimeout(() => {
        setLit((prev) => {
          if (prev[index]) return prev;
          const next = [...prev];
          next[index] = true;
          return next;
        });
      }, index * 120);
      timersRef.current.push(id);
    });
  };

  const lightsOff = () => {
    clearTimers();
    setLit(BULBS.map(() => false));
  };

  return (
    <section className="section section--tinted" id="tree-section">
      <div className="container tree-layout">
        <div className="tree-stage" data-testid="tree-stage">
          <div
            id="tree-glow"
            className="tree-glow"
            style={{ opacity: 0.18 + (litCount / BULBS.length) * 0.82 }}
            aria-hidden="true"
          ></div>
          <svg
            id="newyear-tree"
            className="tree-svg"
            viewBox="0 0 360 390"
            role="img"
            aria-label="Ёлка с гирляндой из тринадцати лампочек"
          >
            <path className="tree-star" d="M180 24 L188 46 L212 48 L193 63 L200 86 L180 73 L160 86 L167 63 L148 48 L172 46 Z" fill="#c9a44c" />
            <path d="M180 62 L118 152 H242 Z" fill="#14524a" />
            <path d="M180 112 L98 226 H262 Z" fill="#0f443e" />
            <path d="M180 168 L78 300 H282 Z" fill="#0b3833" />
            <path d="M118 152 C138 146 158 144 180 144 C202 144 222 146 242 152 L236 160 H124 Z" fill="#dff2ee" opacity="0.14" />
            <path d="M98 226 C124 218 150 214 180 214 C210 214 236 218 262 226 L254 236 H106 Z" fill="#dff2ee" opacity="0.12" />
            <path d="M78 300 C112 289 146 284 180 284 C214 284 248 289 282 300 L272 312 H88 Z" fill="#dff2ee" opacity="0.1" />
            <rect x="165" y="300" width="30" height="34" rx="6" fill="#5b3b2a" />
            <ellipse cx="180" cy="336" rx="76" ry="12" fill="#0a2a26" opacity="0.55" />
            {BULBS.map((b) => (
              <g
                key={b.id}
                className={`bulb ${lit[b.id] ? "is-lit" : ""}`}
                data-bulb={b.id}
                style={{ "--c": b.color } as React.CSSProperties}
                tabIndex={0}
                role="button"
                aria-pressed={lit[b.id]}
                aria-label={`Лампочка ${b.id + 1} — нажмите, чтобы включить`}
                onClick={() => lightBulb(b.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    lightBulb(b.id);
                  }
                }}
              >
                <circle className="bulb__glow" cx={b.cx} cy={b.cy} r="13" />
                <circle className="bulb__core" cx={b.cx} cy={b.cy} r="4.6" />
              </g>
            ))}
          </svg>
        </div>
        <div className="tree-copy reveal">
          <span className="section-eyebrow">Традиция, которую нельзя пропускать</span>
          <h2 className="section-title">Зажгите ёлку вместе</h2>
          <p className="section-subtitle">
            Нажимайте на лампочки по одной — или зажгите все сразу. Когда загорится последняя, запустится салют и общее пожелание.
          </p>
          <div className="tree-status" id="tree-status">
            Горит огней: <strong id="lit-count">{litCount}</strong> из <strong id="lit-total">{BULBS.length}</strong>
          </div>
          <div className="tree-actions">
            <button id="light-all-btn" className="btn btn--primary" type="button" onClick={lightAll} disabled={isComplete}>
              <span>Зажечь все огни</span>
            </button>
            <button id="lights-off-btn" className={`btn btn--ghost ${isComplete ? "" : "is-hidden"}`} type="button" onClick={lightsOff} disabled={!isComplete}>
              <span>Погасить и зажечь снова</span>
            </button>
          </div>
          {isComplete && (
            <div id="tree-message" className="tree-message is-visible" aria-live="polite">
              <div className="tree-message__badge">Ёлка горит</div>
              <p className="tree-message__text">
                Желание загадано за всех сразу: пусть новый год будет добрым, спокойным и полным хороших новостей. И пусть всё, что вы загадали, сбудется.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
