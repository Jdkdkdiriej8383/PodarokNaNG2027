import { useState, useEffect } from "react";
import { FX, toggleSnow } from "../utils/fx";

export function Header() {
  const [snowOn, setSnowOn] = useState(false);

  useEffect(() => {
    setSnowOn(FX.isSnowOn());
  }, []);

  const handleSnowClick = () => {
    const on = toggleSnow();
    setSnowOn(on);
  };

  return (
    <header className="topbar">
      <div className="container">
        <a href="#/" className="brand">
          <span className="brand__dot" aria-hidden="true"></span>
          <span>Новый год · 2027</span>
        </a>
        <div className="topbar__actions">
          <button
            id="snow-toggle"
            className="icon-btn"
            type="button"
            aria-pressed={snowOn}
            aria-label="Включить или выключить снег"
            onClick={handleSnowClick}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="2" x2="12" y2="22"></line>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
              <line x1="19.07" y1="4.93" x2="4.93" y2="19.07"></line>
            </svg>
            <span className="icon-btn__label">
              {snowOn ? "Снег" : "Снег выкл"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
