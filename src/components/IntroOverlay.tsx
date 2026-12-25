import { useEffect } from "react";
import { FX } from "../utils/fx";

export function IntroOverlay({ onOpen }: { onOpen?: () => void }) {
  useEffect(() => {
    document.body.classList.add("is-locked");

    const handleClick = async () => {
      try {
        const wa = document.getElementById("player-audio") as HTMLAudioElement | null;
        if (wa && wa.paused) {
          wa.loop = true;
          await wa.play();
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
            <path d="M3 12h18v10H3z"></path>
            <path d="M2 12h20"></path>
            <path d="M12 8v14"></path>
            <path d="M9 6l3-3 3 3"></path>
            <path d="M12 6l0-3"></path>
            <path d="M10 10l2 4 2-4"></path>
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
