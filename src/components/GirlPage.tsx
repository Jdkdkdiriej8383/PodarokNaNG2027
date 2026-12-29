import { useState, useCallback, useEffect } from "react";
import { GIFT_CONFIG, DASHA_PHOTOS } from "../data";
import { GirlPlayer } from "./GirlPlayer";
import { Icon } from "./Icon";
import { unlockAchievement, triggerEasterEgg } from "../utils/achievements";

export function GirlPage({ slug, onBack }: { slug: string; onBack: () => void }) {
  const girl = GIFT_CONFIG.girls.find((g) => g.slug === slug);
  const [secretCode, setSecretCode] = useState("");
  const [secretResult, setSecretResult] = useState("");
  const [resultError, setResultError] = useState(false);

  // Photo archive lightbox state (Dasha only)
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const photos = slug === "dasha" ? DASHA_PHOTOS : [];

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const goTo = useCallback((offset: number) => {
    setLightboxIndex((i) => {
      const next = i + offset;
      if (next < 0) return photos.length - 1;
      if (next >= photos.length) return 0;
      return next;
    });
  }, [photos.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goTo(-1);
      if (e.key === "ArrowRight") goTo(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, closeLightbox, goTo]);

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

  const hasPhotos = photos.length > 0;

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
          {hasPhotos && (
            <div className="girl-page__block">
              <span className="girl-page__label">Фотоархив</span>
              <div className="photo-grid">
                {photos.map((src, i) => (
                  <button
                    key={i}
                    className="photo-item"
                    type="button"
                    aria-label={`Фото ${i + 1}`}
                    onClick={() => openLightbox(i)}
                  >
                    <img src={src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </div>
          )}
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

        {lightboxOpen && photos.length > 0 && (
          <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="Фотоархив" onClick={closeLightbox}>
            <button type="button" className="lightbox__close" aria-label="Закрыть" onClick={closeLightbox}>
              <Icon name="chevron-down" size={24} strokeWidth={2} />
            </button>
            <button type="button" className="lightbox__nav lightbox__prev" aria-label="Предыдущее фото" onClick={(e) => { e.stopPropagation(); goTo(-1); }}>
              <Icon name="skip-back" size={32} strokeWidth={2} />
            </button>
            <img className="lightbox__img" src={photos[lightboxIndex]} alt="" />
            <button type="button" className="lightbox__nav lightbox__next" aria-label="Следующее фото" onClick={(e) => { e.stopPropagation(); goTo(1); }}>
              <Icon name="skip-forward" size={32} strokeWidth={2} />
            </button>
            <span className="lightbox__counter">{lightboxIndex + 1} из {photos.length}</span>
          </div>
        )}
      </div>
    </section>
  );
}
