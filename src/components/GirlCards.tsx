import { useEffect, useState } from "react";
import { GIFT_CONFIG } from "../data";

export function GirlCards() {
  const [girls, setGirls] = useState<typeof GIFT_CONFIG.girls>([]);

  useEffect(() => {
    setGirls(GIFT_CONFIG.girls);
  }, []);

  function agePageUrl(slug: string) {
    return `age.html?g=${encodeURIComponent(slug)}&v=2`;
  }

  return (
    <section className="section" id="girls-section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-eyebrow">Каждой — своя</span>
          <h2 className="section-title">Комната каждой</h2>
          <p className="section-subtitle">
            У каждой девочки свой раздел: письмо, эксклюзив и подарок. Где подарок готов — сразу ссылка. Где сайт с подарком ещё не готов, он закрыт.
          </p>
        </div>
        <div id="girls-grid" className="girls-grid reveal">
          {girls.map((girl) => {
            const ready = Boolean(girl.gift && girl.gift.ready && girl.gift.url);
            return (
              <article key={girl.slug} className="hub-card reveal is-visible">
                <div className="hub-card__top">
                  <span className="hub-card__emoji" aria-hidden="true">{girl.emoji}</span>
                  <span className="hub-card__tag">{girl.tag}</span>
                </div>
                <h3 className="hub-card__name">{girl.name}</h3>
                <p className="hub-card__text">{girl.wish}</p>
                {!ready && (
                  <p className="hub-card__lock">
                    Сайт с подарком для вас пока закрыт. Нажмите кнопку — там написано, когда он откроется.
                  </p>
                )}
                <div className="hub-card__actions">
                  <a className="btn btn--primary btn--small" href={`#/girl/${girl.slug}`}>
                    Её раздел
                  </a>
                  {ready ? (
                    <a className="btn btn--ghost btn--small" href={girl.gift!.url} target="_blank" rel="noopener">
                      Открыть подарок
                    </a>
                  ) : (
                    <a className="btn btn--small btn--age" href={agePageUrl(girl.slug)}>
                      Сайт закрыт — узнать когда
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
