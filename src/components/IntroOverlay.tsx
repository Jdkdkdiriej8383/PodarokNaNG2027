import { useEffect } from "react";
import { FX } from "../utils/fx";

export function IntroOverlay({ onOpen }: { onOpen?: () => void }) {
  useEffect(() => {
    document.body.classList.add("is-locked");

    const handleClick = async () => {
      try {
        const wa = document.getElementById("player-audio") as HTMLAudioElement | null;
        if (wa) {
          wa.volume = 0.5;
          wa.loop = true;
          if (wa.paused) {
            await wa.play();
          }
        }
      } catch (_) {}
      try {
        (window as any).Celeb?.unlockAudio?.();
      } catch (_) {}
      FX.burst(window.innerWidth / 2, window.innerHeight * 0.45, 110);
      document.body.classList.remove("is-locked");
      setTimeout(() => {
        const overlay = document.getElementById("intro-overlay");
        if (overlay) overlay.style.display = "none";
        document.querySelectorAll(".reveal").forEach((el) => {
          el.classList.add("is-visible");
        });
      }, 750);
      onOpen?.();
    };

    const btn = document.getElementById("open-gift-btn");
    btn?.addEventListener("click", handleClick);

    return () => {
      btn?.removeEventListener("click", handleClick);
      document.body.classList.remove("is-locked");
    };
  }, [onOpen]);

  return (
    <div id="intro-overlay" className="intro-overlay" role="dialog" aria-modal="true" aria-labelledby="intro-title">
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
        <button id="open-gift-btn" className="btn btn--primary" type="button">
          <span>Открыть подарок</span>
        </button>
        <p className="gift-card__hint">Нажмите, чтобы распаковать. После этого заиграет музыка, а телефон разрешит звук курантов в анимации.</p>
      </div>
    </div>
  );
}
