import { useState, useEffect } from "react";
import { PREDICTIONS } from "../data";
import { Icon } from "./Icon";
import { unlockAchievement } from "../utils/achievements";

interface FortuneCardProps {
  item: (typeof PREDICTIONS)[number];
}

function FortuneCard({ item }: FortuneCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      className={`fortune-card reveal is-visible ${flipped ? "is-flipped" : ""}`}
      type="button"
      aria-pressed={flipped}
      aria-label={`${item.label} — нажми, чтобы открыть`}
      onClick={() => {
        setFlipped((f) => !f);
        if (!flipped) unlockAchievement("predictor");
      }}
    >
      <div className="fortune-card__inner">
        <div className="fortune-card__face fortune-card__front">
          <span className="fortune-card__suit" aria-hidden="true"><Icon name={item.suit} size={22} /></span>
          <span className="fortune-card__label">{item.label}</span>
          <span className="fortune-card__tap">Нажмите, чтобы открыть</span>
        </div>
        <div className="fortune-card__face fortune-card__back">
          <div>
            <span className="fortune-card__back-tag">{item.tag}</span>
            <h3 className="fortune-card__back-title">{item.title}</h3>
          </div>
          <p className="fortune-card__back-text">{item.text}</p>
        </div>
      </div>
    </button>
  );
}

export function Predictions() {
  const [cards, setCards] = useState<typeof PREDICTIONS>([]);

  useEffect(() => {
    setCards(PREDICTIONS);
  }, []);

  const handleRandom = () => {
    const closed = document.querySelectorAll(".fortune-card:not(.is-flipped)");
    const pool = closed.length > 0 ? Array.from(closed) : Array.from(document.querySelectorAll(".fortune-card"));
    if (pool.length === 0) return;
    const chosen = pool[Math.floor(Math.random() * pool.length)] as HTMLElement;
    chosen.classList.add("is-flipped");
    chosen.setAttribute("aria-pressed", "true");
    chosen.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section className="section section--tinted" id="predictions-section">
      <div className="container">
        <div className="section-head section-head--row reveal">
          <div>
            <span className="section-eyebrow">Немного волшебства</span>
            <h2 className="section-title">Предсказания на 2027</h2>
            <p className="section-subtitle">
              Откройте любую карту или вытяните случайную — кому какая выпадет.
            </p>
          </div>
          <button id="random-prediction-btn" className="btn btn--ghost" type="button" onClick={handleRandom}>
            <span>Вытянуть случайную</span>
          </button>
        </div>
        <div id="prediction-grid" className="fortune-grid reveal">
          {cards.map((item) => (
            <FortuneCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
