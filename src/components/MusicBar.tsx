import { useEffect, useRef, useState, useCallback } from "react";
import { Icon } from "./Icon";
import { audioManager, useAudio } from "../utils/audioManager";

export function MusicBar() {
  const audio = useAudio();
  const barRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(true);
  const [hovered, setHovered] = useState(false);
  const collapseTimer = useRef<number | null>(null);

  const setCollapsedState = useCallback((c: boolean) => {
    setCollapsed(c);
  }, []);

  const expand = useCallback(() => {
    if (collapseTimer.current) {
      clearTimeout(collapseTimer.current);
      collapseTimer.current = null;
    }
    setCollapsedState(false);
  }, [setCollapsedState]);

  const scheduleCollapse = useCallback(
    (ms: number) => {
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
      collapseTimer.current = window.setTimeout(() => {
        if (!hovered) setCollapsedState(true);
      }, ms);
    },
    [hovered, setCollapsedState]
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      expand();
      scheduleCollapse(5000);
    });
    return () => {
      cancelAnimationFrame(raf);
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, [audio.active, audio.isPlaying, expand, scheduleCollapse]);

  return (
    <div
      ref={barRef}
      id="music-bar"
      className={`music-bar ${collapsed ? "is-collapsed" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        setHovered(true);
        expand();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setHovered(false);
        scheduleCollapse(1200);
      }}
    >
      <button
        className="music-bar__chevron"
        type="button"
        aria-label={collapsed ? "Развернуть плеер" : "Свернуть плеер"}
        onClick={() => {
          if (collapsed) expand();
          else setCollapsedState(true);
        }}
      >
        <Icon name={collapsed ? "chevron-up" : "chevron-down"} size={16} strokeWidth={2} />
      </button>
      <button
        className="music-bar__toggle"
        type="button"
        aria-label={audio.isPlaying ? "Пауза" : "Играть"}
        onClick={() => {
          audioManager.toggle();
          scheduleCollapse(5000);
        }}
      >
        <Icon name={audio.isPlaying ? "pause" : "play"} size={16} strokeWidth={2} />
      </button>
      <span className="music-bar__text" aria-live="polite">
        {audio.artist} — {audio.title}
        {audio.active !== "winter" && audioManager.getDevChoice() && <span className="dev-choice-badge">Выбор разраба</span>}
      </span>
      {audio.active !== "winter" && (
        <button
          className="music-bar__next"
          type="button"
          aria-label="Следующий трек"
          onClick={() => {
            audioManager.next();
            scheduleCollapse(5000);
          }}
        >
          <Icon name="skip-forward" size={16} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
