import { useState, useRef } from "react";
import { PREDICTIONS } from "../data";
import { Icon } from "./Icon";
import { unlockAchievement } from "../utils/achievements";

export function Predictions() {
  const [flipped, setFlipped] = useState<boolean[]>(() => PREDICTIONS.map(() => false));
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggleCard = (index: number) => {
    setFlipped((prev) => {
      const next = [...prev];
      const willFlip = !next[index];
      next[index] = willFlip;
      if (willFlip) unlockAchievement("predictor");
      return next;
    });
  };

  const handleRandom = () => {
    const closedIndices = flipped
      .map((isOpen, idx) => (isOpen ? -1 : idx))
      .filter((idx) => idx !== -1);
    const pool =
      closedIndices.length > 0
        ? closedIndices
        : PREDICTIONS.map((_, idx) => idx);
    if (pool.length === 0) return;

    const chosenIdx = pool[Math.floor(Math.random() * pool.length)];
    setFlipped((prev) => {
      const next = [...prev];
      next[chosenIdx] = true;
      return next;
    });
    unlockAchievement("predictor");
    cardRefs.current[chosenIdx]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
          {PREDICTIONS.map((item, idx) => {
            const isFlipped = flipped[idx];
            return (
              <button
                key={item.label}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`fortune-card reveal is-visible ${isFlipped ? "is-flipped" : ""}`}
                type="button"
                aria-pressed={isFlipped}
                aria-label={`${item.label} — нажмите, чтобы открыть`}
                onClick={() => toggleCard(idx)}
              >
                <div className="fortune-card__inner">
                  <div className="fortune-card__face fortune-card__front">
                    <span className="fortune-card__suit" aria-hidden="true">
                      <Icon name={item.suit} size={22} />
                    </span>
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
          })}
        </div>
      </div>
    </section>
  );
}
