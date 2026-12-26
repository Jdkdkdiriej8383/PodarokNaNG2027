import { useState } from "react";
import { GIFT_CONFIG } from "../data";

export function AgePage({
  slug,
  onBackToGirl,
  onBackToHub,
}: {
  slug: string;
  onBackToGirl: () => void;
  onBackToHub: () => void;
}) {
  const girl = GIFT_CONFIG.girls.find((g) => g.slug === slug);
  const [confirmed, setConfirmed] = useState(false);

  const birthday = girl && "birthday" in girl ? girl.birthday : undefined;
  const whenText = birthday
    ? `сайт с подарком откроется в твой день рождения — ${birthday}.`
    : "1 января.";
  const resultText = confirmed
    ? girl
      ? `Возраст записан. Но подарок для ${girl.name} ещё доделывается. ${
          birthday ? `Сайт с подарком откроется в твой день рождения — ${birthday}.` : "Сайт откроется 1 января."
        }`
      : "Возраст записан. Но подарок ещё доделывается."
    : "";

  return (
    <section className="section" style={{ paddingTop: 48, paddingBottom: 64 }}>
      <div className="container" style={{ display: "flex", justifyContent: "center" }}>
        <article className="age-card">
          <div className="age-card__stamp" aria-hidden="true">16+</div>
          <span className="age-card__eyebrow">Доступ закрыт</span>
          <h1 className="age-card__title">Сайт с подарком закрыт</h1>
          <p className="age-card__lead">
            Это не ошибка и не сломанная ссылка. Сайт-подарок для тебя пока{" "}
            <strong>закрыт для входа</strong>.
          </p>
          <ul className="age-card__list">
            <li>
              <strong>Почему:</strong> подарок ещё не готов. Я его доделываю.
            </li>
            <li>
              <strong>Когда откроется:</strong> {whenText}
            </li>
            <li>
              <strong>Кто может войти:</strong> только с 16 лет.
            </li>
          </ul>
          <p className="age-card__note">
            {girl
              ? `${girl.name}, твой личный раздел на сайте открыт: там письмо, эксклюзив и секретный код. Закрыт только сам сайт с твоим подарком.`
              : "Твой личный раздел на сайте открыт — там письмо, эксклюзив и секретный код. Закрыт только сам сайт с подарком."}
          </p>
          <div className="age-card__actions">
            <button
              id="age-confirm"
              className="btn btn--ghost"
              type="button"
              onClick={() => setConfirmed(true)}
            >
              Мне уже есть 16 — пусти
            </button>
            {girl ? (
              <a
                className="btn btn--primary"
                href={`#/girl/${girl.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onBackToGirl();
                }}
              >
                ← Назад к разделу
              </a>
            ) : (
              <a
                className="btn btn--primary"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToHub();
                }}
              >
                ← Назад на сайт
              </a>
            )}
          </div>
          <p id="age-result" className="age-card__result" aria-live="polite">
            {resultText}
          </p>
        </article>
      </div>
    </section>
  );
}
