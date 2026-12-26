import { useEffect, useState, useRef } from "react";
import { FX } from "../utils/fx";

export function IntroOverlay({ onOpen }: { onOpen?: () => void }) {
  const [dismissed, setDismissed] = useState(false);
  const [closing, setClosing] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (dismissed) {
      document.body.classList.remove("is-locked");
      return;
    }
    document.body.classList.add("is-locked");
    return () => {
      document.body.classList.remove("is-locked");
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [dismissed]);

  if (dismissed) return null;

  const handleOpen = () => {
    if (closing) return;
    setClosing(true);
    FX.burst(window.innerWidth / 2, window.innerHeight * 0.45, 110);
    document.body.classList.remove("is-locked");
    onOpen?.();
    timerRef.current = window.setTimeout(() => {
      setDismissed(true);
      document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("is-visible");
      });
    }, 550);
  };

  return (
    <div
      id="intro-overlay"
      className={`intro-overlay ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      style={closing ? { opacity: 0, transition: "opacity 0.55s ease", pointerEvents: "none" } : undefined}
    >
      <div className="gift-card">
        <div className="gift-card__seal" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#06100c" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="3" x2="12" y2="21"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <circle cx="12" cy="12" r="1.5"></circle>
          </svg>
        </div>
        <span className="gift-card__badge">Новогодний подарок</span>
        <h1 id="intro-title" className="gift-card__title">Для вас, девочки</h1>
        <p className="gift-card__subtitle">
          Не открытка из интернета. Здесь ёлка, которую можно зажечь, отсчёт до Нового года и отдельный раздел для каждой.
        </p>
        <button id="open-gift-btn" className="btn btn--primary" type="button" onClick={handleOpen}>
          <span>Открыть подарок</span>
        </button>
        <p className="gift-card__hint">Нажмите, чтобы распаковать. После этого заиграет музыка, а телефон разрешит звук курантов в анимации.</p>
      </div>
    </div>
  );
}
