import { useState } from "react";
import { GIFT_CONFIG } from "../data";
import { GirlPlayer } from "./GirlPlayer";
import { Icon } from "./Icon";
import { unlockAchievement, triggerEasterEgg } from "../utils/achievements";

export function GirlPage({ slug, onBack }: { slug: string; onBack: () => void }) {
  const girl = GIFT_CONFIG.girls.find((g) => g.slug === slug);
  const [secretCode, setSecretCode] = useState("");
  const [secretResult, setSecretResult] = useState("");
  const [resultError, setResultError] = useState(false);

  if (!girl) {
    return (
      <section className="girl-page section">
        <div className="container">
          <a className="back-link" href="#/" onClick={(e) => { e.preventDefault(); onBack(); }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Общий раздел
          </a>
          <article className="girl-page__card">
            <h1 className="girl-page__title">Раздел не найден</h1>
            <p className="girl-page__lead">Такой страницы нет. Вернитесь в общий раздел и выберите карточку.</p>
          </article>
        </div>
      </section>
    );
  }

  const ready = Boolean(girl.gift && girl.gift.ready && girl.gift.url);

  const checkSecret = () => {
    if (!secretCode.trim()) return;
    if (secretCode.trim().toLowerCase() === String(girl.secret.code).toLowerCase()) {
      setSecretResult(girl.secret.text);
      setResultError(false);
      if (girl.secret.code === "67") {
        unlockAchievement("solidarity_1000");
        triggerEasterEgg();
      }
    } else {
      setSecretResult("Не тот код. Подсказка рядом.");
      setResultError(true);
    }
  };

  return (
    <section className="girl-page section">
      <div className="container">
        <a className="back-link" href="#/" onClick={(e) => { e.preventDefault(); onBack(); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Общий раздел
        </a>
        <article className="girl-page__card">
          <span className="girl-page__emoji" aria-hidden="true"><Icon name={girl.icon} size={20} /></span>
          {girl.tag ? <span className="girl-page__tag">{girl.tag}</span> : null}
          <h1 id="girl-name" className="girl-page__title">{girl.name}</h1>
          {girl.wish ? <p id="girl-lead" className="girl-page__lead">{girl.wish}</p> : null}
          <div id="girl-letter" className="girl-page__letter">
            {(girl.letter || []).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <GirlPlayer slug={slug} />
          <div className="girl-page__block">
            <span className="girl-page__label">Эксклюзив раздела</span>
            <div className="perk-grid">
              {(girl.perks || []).map((perk, i) => (
                <div key={i} className="perk">
                  <span className="perk__icon" aria-hidden="true"><Icon name={perk.icon} size={18} /></span>
                  <div>
                    <p className="perk__title">{perk.title}</p>
                    <p className="perk__text">{perk.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="girl-page__block">
            <span className="girl-page__label">Секретный код</span>
            <div id="girl-secret" className="secret-box">
              <p className="secret-box__hint">{girl.secret.hint}</p>
              <div className="secret-box__row">
                <input
                  id="secret-input"
                  className="secret-box__input"
                  type="text"
                  maxLength={12}
                  autoComplete="off"
                  placeholder="Код"
                  aria-label="Секретный код"
                  value={secretCode}
                  onChange={(e) => setSecretCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      checkSecret();
                    }
                  }}
                />
                <button id="secret-btn" className="btn btn--primary btn--small" type="button" onClick={checkSecret}>
                  Проверить
                </button>
              </div>
              <p id="secret-result" className={`secret-box__result${resultError ? " is-error" : ""}`} aria-live="polite">
                {secretResult}
              </p>
            </div>
          </div>
          <div id="girl-gift" className="girl-page__gift">
            <span className="girl-page__gift-title">{girl.gift.title || "Подарок"}</span>
            <p className="girl-page__gift-note">
              {ready ? "Сайт откроется в новой вкладке." : "Сайт с вашим подарком пока закрыт: подарок ещё не готов."}
            </p>
            {ready ? (
              <a className="btn btn--primary" href={girl.gift.url} target="_blank" rel="noopener">
                Открыть подарок
              </a>
            ) : (
              <a className="btn btn--age" href={`#/age/${girl.slug}`}>
                Сайт закрыт — узнать когда
              </a>
            )}
          </div>
          <nav id="girl-nav" className="girl-page__nav" aria-label="Другие разделы">
            {GIFT_CONFIG.girls
              .filter((item) => item.slug !== girl.slug)
              .map((item) => (
                  <a key={item.slug} className="btn btn--ghost btn--small" href={`#/girl/${item.slug}`}>
                    <Icon name={item.icon} size={14} /> {item.name}
                  </a>
              ))}
            <a className="btn btn--ghost btn--small" href="#/" onClick={(e) => { e.preventDefault(); onBack(); }}>
              ← Общий раздел
            </a>
          </nav>
        </article>
      </div>
    </section>
  );
}
