import { useEffect, useState } from "react";

const TARGET = new Date(2027, 0, 1, 0, 0, 0);

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function Hero() {
  const [days, setDays] = useState("00");
  const [hours, setHours] = useState("00");
  const [minutes, setMinutes] = useState("00");
  const [seconds, setSeconds] = useState("00");
  const [showNewYear, setShowNewYear] = useState(false);

  useEffect(() => {
    function tick() {
      const diff = TARGET.getTime() - Date.now();
      if (diff <= 0) {
        setShowNewYear(true);
        return;
      }
      const totalSeconds = Math.floor(diff / 1000);
      setDays(pad(Math.floor(totalSeconds / 86400)));
      setHours(pad(Math.floor((totalSeconds % 86400) / 3600)));
      setMinutes(pad(Math.floor((totalSeconds % 3600) / 60)));
      setSeconds(pad(totalSeconds % 60));
    }
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  if (showNewYear) {
    return (
      <section className="hero section">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__copy">
              <div className="pill reveal is-visible">
                <svg className="pill__spark" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span>С НОВЫМ 2027 ГОДОМ!</span>
              </div>
              <h1 className="hero__title reveal is-visible">
                Новый год <span className="accent-italic">для девочек</span>
              </h1>
            </div>
            <div className="hero__visual reveal is-visible">
              <div className="monogram-card">
                <div className="monogram-card__inner">
                  <span className="monogram-card__kicker">НОВЫЙ ГОД</span>
                  <span className="monogram-card__letter">2027</span>
                  <span className="monogram-card__caption is-newyear" style={{ color: "#c9a44c", fontSize: "clamp(16px, 3vw, 22px)", fontWeight: "600", letterSpacing: "0.04em", marginTop: "10px" }}>
                    С НОВЫМ 2027 ГОДОМ!
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero section">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy">
            <div className="pill reveal">
              <svg className="pill__spark" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span>Новый год · 2027</span>
            </div>
            <h1 className="hero__title reveal">
              Новый год <span className="accent-italic">для девочек</span>
            </h1>
            <p className="hero__lead reveal">
              Один сайт вместо одинаковых открыток: тут ёлку можно зажечь, у каждой свой раздел с письмом и подарком, а также предсказания на следующий год. Листайте вниз и открывайте всё.
            </p>
            <div className="hero__cta reveal">
              <button className="btn btn--primary" type="button" onClick={() => document.getElementById("tree-section")?.scrollIntoView({ behavior: "smooth" })}>
                <span>Зажечь ёлку</span>
              </button>
              <button className="btn btn--ghost" type="button" onClick={() => document.getElementById("girls-section")?.scrollIntoView({ behavior: "smooth" })}>
                <span>Разделы для каждой</span>
              </button>
            </div>
          </div>
          <div className="hero__visual reveal">
            <div className="monogram-card">
              <div className="monogram-card__inner">
                <span className="monogram-card__kicker">НОВЫЙ ГОД</span>
                <span className="monogram-card__letter">2027</span>
                <div id="countdown" className="countdown" aria-live="off">
                  <div className="countdown__cell">
                    <span id="cd-days" className="countdown__num">{days}</span>
                    <span className="countdown__label">дней</span>
                  </div>
                  <div className="countdown__cell">
                    <span id="cd-hours" className="countdown__num">{hours}</span>
                    <span className="countdown__label">часов</span>
                  </div>
                  <div className="countdown__cell">
                    <span id="cd-minutes" className="countdown__num">{minutes}</span>
                    <span className="countdown__label">минут</span>
                  </div>
                  <div className="countdown__cell">
                    <span id="cd-seconds" className="countdown__num">{seconds}</span>
                    <span className="countdown__label">секунд</span>
                  </div>
                </div>
                <span id="countdown-caption" className="monogram-card__caption">
                  до Нового года
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
