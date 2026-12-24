import { useEffect, useRef } from "react";

export function Footer() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current!;
    const source = track.querySelector(".marquee__group")!;
    const base = source.innerHTML;

    function build() {
      track.style.animation = "none";
      track.innerHTML = `<span class="marquee__group">${base}</span>`;
      const unit = (track.firstElementChild as HTMLElement).getBoundingClientRect().width;
      if (!unit) return;

      const copies = Math.max(1, Math.ceil((window.innerWidth * 1.1) / unit));
      const half = `<span class="marquee__group">${base.repeat(copies)}</span>`;
      track.innerHTML = half + `<span class="marquee__group" aria-hidden="true">${base.repeat(copies)}</span>`;
      const halfWidth = track.getBoundingClientRect().width / 2;
      const calculatedSeconds = Math.max(16, Math.round(halfWidth / 55));

      track.style.animation = "none";
      void track.offsetWidth;
      track.style.animation = "";
      track.style.animationDuration = `${calculatedSeconds}s`;
    }

    build();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => build()).catch(() => {});
    }

    let resizeTimer: number;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 240);
    });

    return () => {
      clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <footer className="footer footer--marquee" aria-label="Подпись разработчика">
      <div className="container">
        <div className="marquee">
          <div className="marquee__track" id="marquee-track" ref={trackRef}>
            <span className="marquee__group">
              <span className="marquee__item">С любовью LastCode. Разработчик Jdkdkdiriej8383.</span>
              <span className="marquee__sep" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </span>
              <span className="marquee__item">Новый год, девочки. Пусть всё получится.</span>
              <span className="marquee__sep" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </span>
              <span className="marquee__item">Один общий раздел и четыре личных.</span>
              <span className="marquee__sep" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.91 8.26 12 2"></polygon>
                </svg>
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
