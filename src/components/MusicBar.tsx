import { useEffect, useRef, useState, useCallback } from "react";
import { Icon } from "./Icon";

const sharedAudio = () => document.getElementById("player-audio") as HTMLAudioElement | null;
const dashaAudio = () => document.getElementById("girl-audio") as HTMLAudioElement | null;

type Active = "winter" | "dasha";

interface MusicBarProps {
  active: Active;
}

export function MusicBar({ active }: MusicBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [collapsed, setCollapsed] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [swallowClick, setSwallowClick] = useState(false);
  const collapseTimer = useRef<number | null>(null);

  const ctrl = useCallback(() => {
    if (active === "dasha") {
      const a = dashaAudio();
      if (!a) return null;
      return {
        isPlaying: () => !a.paused,
        toggle: () => { if (a.paused) a.play().catch(() => {}); else a.pause(); },
        next: () => { /* next handled by dasha player; here just toggle */ if (a.paused) a.play().catch(() => {}); else a.pause(); },
        current: () => ({ artist: "Даша", title: "Личный плейлист" }),
      };
    }
    const a = sharedAudio();
    if (!a) return null;
    return {
      isPlaying: () => !a.paused,
      toggle: () => { if (a.paused) { a.loop = true; a.play().catch(() => {}); } else a.pause(); },
      next: () => { /* single track, just toggle */ if (a.paused) { a.loop = true; a.play().catch(() => {}); } else a.pause(); },
      current: () => ({ artist: "Kevin MacLeod", title: "Jingle Bells" }),
    };
  }, [active]);

  const refresh = useCallback(() => {
    const bar = barRef.current;
    const c = ctrl();
    if (!bar || !c) { if (bar) bar.hidden = true; return; }
    const cur = c.current();
    if (textRef.current) textRef.current.textContent = cur.artist + " — " + cur.title;
    if (toggleRef.current) toggleRef.current.textContent = c.isPlaying() ? "||" : ">";
    bar.hidden = false;
  }, [active, ctrl]);

  const setCollapsedState = useCallback((c: boolean) => {
    const bar = barRef.current;
    if (!bar) return;
    bar.classList.toggle("is-collapsed", c);
    setCollapsed(c);
  }, []);

  const expand = useCallback(() => {
    if (collapseTimer.current) { clearTimeout(collapseTimer.current); collapseTimer.current = null; }
    setCollapsedState(false);
  }, [setCollapsedState]);

  const scheduleCollapse = useCallback((ms: number) => {
    if (collapseTimer.current) clearTimeout(collapseTimer.current);
    const bar = barRef.current;
    if (!bar || bar.hidden) return;
    collapseTimer.current = window.setTimeout(() => { if (!hovered) setCollapsedState(true); }, ms);
  }, [hovered, setCollapsedState]);

  useEffect(() => {
    refresh();
    expand();
    scheduleCollapse(5000);
  }, [active, refresh, expand, scheduleCollapse]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || !toggleRef.current || !nextRef.current) return;
    bar.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") setHovered(false);
      if (bar.classList.contains("is-collapsed")) {
        setSwallowClick(true);
        expand();
        scheduleCollapse(5000);
      } else {
        scheduleCollapse(5000);
      }
    }, true);
    toggleRef.current.addEventListener("click", () => {
      if (swallowClick) { setSwallowClick(false); return; }
      const c = ctrl();
      if (c) c.toggle();
      scheduleCollapse(5000);
    });
    nextRef.current.addEventListener("click", () => {
      if (swallowClick) { setSwallowClick(false); return; }
      const c = ctrl();
      if (c) c.next();
      scheduleCollapse(5000);
    });
    bar.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || bar.hidden) return;
      setHovered(true);
      expand();
    });
    bar.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      setHovered(false);
      scheduleCollapse(1200);
    });
    bar.addEventListener("focusin", () => { expand(); scheduleCollapse(5000); });
    bar.addEventListener("focusout", () => scheduleCollapse(1200));
    window.addEventListener("blur", () => { setHovered(false); scheduleCollapse(1200); });
    setCollapsedState(true);
    return () => {
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, [ctrl, scheduleCollapse, expand, setCollapsedState, swallowClick, setSwallowClick]);

  return (
    <div
      ref={barRef}
      id="music-bar"
      className={`music-bar ${collapsed ? "is-collapsed" : ""}`}
    >
      <button ref={toggleRef} id="music-bar-toggle" className="music-bar__toggle" type="button" aria-label="Пауза или играть">
        <Icon name="pause" size={16} />
      </button>
      <span ref={textRef} id="music-bar-text" className="music-bar__text" aria-live="polite"></span>
      <button ref={nextRef} id="music-bar-next" className="music-bar__next" type="button" aria-label="Следующий трек">
        <Icon name="skip-forward" size={16} />
      </button>
    </div>
  );
}
